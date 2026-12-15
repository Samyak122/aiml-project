"""Run: pip install -r requirements.txt  ->  python app.py  ->  open http://127.0.0.1:5000"""
import os, re, secrets, sqlite3, tempfile, requests
from contextlib import contextmanager
from datetime import date, datetime, timedelta, timezone
from urllib.parse import quote
from flask import Flask, request, jsonify, redirect, send_from_directory, session
from werkzeug.security import check_password_hash, generate_password_hash

from predict_crop import predict_crop          # your file: returns crop name or "Unknown"

SUPPORTED = ["Soybean", "Corn_(maize)", "Grape", "Tomato", "Potato", "Pepper,_bell", "Strawberry"]

BASE = os.path.dirname(os.path.abspath(__file__))
_MODEL = None

def _load_model():
    """Loads the ResNet18 checkpoint once (needs: pip install torch torchvision pillow)."""
    global _MODEL
    if _MODEL is not None: return _MODEL
    import torch, torch.nn as nn
    from torchvision import models, transforms
    path = os.getenv("DISEASE_MODEL_PATH", os.path.join(BASE, "models", "best_resnet18_disease.pth"))
    if not os.path.exists(path):
        raise FileNotFoundError(f"Disease model file not found: {path}")
    ck = torch.load(path, map_location="cpu", weights_only=True)
    classes = ck["classes"]
    m = models.resnet18(weights=None)
    m.fc = nn.Linear(m.fc.in_features, len(classes))
    m.load_state_dict(ck["model_state_dict"]); m.eval()
    cfg = ck.get("config", {}); size = cfg.get("image_size", 224)
    tf = transforms.Compose([transforms.Resize((size, size)), transforms.ToTensor(),
                             transforms.Normalize(cfg.get("mean", [0.485, 0.456, 0.406]), cfg.get("std", [0.229, 0.224, 0.225]))])
    _MODEL = (m, classes, tf)
    return _MODEL

def _pretty(label):
    name = label.split("___", 1)[1] if "___" in label else label
    name = name.replace("_", " ").strip()
    return "Healthy" if name.lower() == "healthy" else name

def predict_disease(image_path, crop):
    """Runs ResNet18 but only compares the disease classes of the crop found in stage 1."""
    import torch
    from PIL import Image
    m, classes, tf = _load_model()
    idx = [i for i, c in enumerate(classes) if c.startswith(crop + "___")]
    if not idx: raise RuntimeError(f"No disease classes for crop {crop}")
    img = Image.open(image_path).convert("RGB")
    with torch.no_grad():
        probs = torch.softmax(m(tf(img).unsqueeze(0))[0][idx], 0)
    order = probs.argsort(descending=True)[:3].tolist()
    top = [{"disease": _pretty(classes[idx[i]]), "confidence": float(probs[i])} for i in order]
    return {"disease": top[0]["disease"], "confidence": top[0]["confidence"], "healthy": top[0]["disease"] == "Healthy", "top": top}

app = Flask(__name__, static_folder="static", static_url_path="/static")
app.config["MAX_CONTENT_LENGTH"] = 10 * 1024 * 1024
app.secret_key = os.getenv("SESSION_SECRET") or secrets.token_urlsafe(32)
app.config.update(
    SESSION_COOKIE_HTTPONLY=True,
    SESSION_COOKIE_SAMESITE="Lax",
    SESSION_COOKIE_SECURE=os.getenv("SESSION_COOKIE_SECURE", "").lower() == "true",
    PERMANENT_SESSION_LIFETIME=timedelta(days=7),
)

DB_PATH = os.getenv("CROPGUARD_DB_PATH", os.path.join(BASE, "instance", "cropguard.sqlite3"))
PROTECTED_PAGES = {"/detect.html", "/dashboard.html", "/model.html", "/about.html"}
PUBLIC_AUTH_APIS = {
    "/api/auth/me",
    "/api/auth/login",
    "/api/auth/logout",
    "/api/auth/register",
}

@contextmanager
def _connect_db():
    folder = os.path.dirname(DB_PATH)
    if folder:
        os.makedirs(folder, exist_ok=True)
    connection = sqlite3.connect(DB_PATH, timeout=10)
    connection.row_factory = sqlite3.Row
    try:
        yield connection
        connection.commit()
    except Exception:
        connection.rollback()
        raise
    finally:
        connection.close()

def _init_auth_db():
    with _connect_db() as connection:
        connection.executescript("""
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                birth_date TEXT NOT NULL,
                mobile TEXT NOT NULL UNIQUE,
                password_hash TEXT NOT NULL,
                created_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS auth_login_attempts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                mobile TEXT NOT NULL,
                ip TEXT NOT NULL,
                attempted_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS auth_registration_attempts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                ip TEXT NOT NULL,
                attempted_at TEXT NOT NULL
            );
        """)

_init_auth_db()

@app.before_request
def require_login():
    if request.method == "OPTIONS":
        return None
    if request.path in PROTECTED_PAGES and not session.get("user_id"):
        return redirect("/login.html?next=" + quote(request.path, safe=""))
    if request.path.startswith("/api/") and request.path not in PUBLIC_AUTH_APIS and not session.get("user_id"):
        return jsonify(error="Sign in to use this feature"), 401
    return None

@app.after_request
def cors(r):
    allowed = {
        "http://127.0.0.1:5000",
        "http://localhost:5000",
        "http://127.0.0.1:5500",
        "http://localhost:5500",
    }
    allowed.update(origin.strip() for origin in os.getenv("CROPGUARD_ALLOWED_ORIGINS", "").split(",") if origin.strip())
    origin = request.headers.get("Origin")
    if origin in allowed:
        r.headers["Access-Control-Allow-Origin"] = origin
        r.headers["Access-Control-Allow-Credentials"] = "true"
        r.headers["Vary"] = "Origin"
        r.headers["Access-Control-Allow-Headers"] = "Content-Type"
        r.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    return r

def _normalize_mobile(value):
    if not isinstance(value, str):
        return None
    digits = re.sub(r"\D", "", value)
    if len(digits) == 10 and digits[0] in "6789":
        digits = "91" + digits
    if len(digits) != 12 or not digits.startswith("91") or digits[2] not in "6789":
        return None
    return "+" + digits

def _user_payload(row):
    return {"id": row["id"], "name": row["name"], "mobile": row["mobile"]}

def _json_payload():
    data = request.get_json(silent=True)
    return data if isinstance(data, dict) else {}

@app.route("/api/auth/register", methods=["POST"])
def register():
    data = _json_payload()
    name = data.get("name")
    birth_date = data.get("birth_date")
    mobile = _normalize_mobile(data.get("mobile"))
    password = data.get("password")
    if not isinstance(name, str) or not 2 <= len(name.strip()) <= 80 or any(ord(char) < 32 for char in name):
        return jsonify(error="Enter a valid name"), 400
    if not isinstance(birth_date, str):
        return jsonify(error="Enter a valid date of birth"), 400
    try:
        parsed_birth_date = date.fromisoformat(birth_date)
    except ValueError:
        return jsonify(error="Enter a valid date of birth"), 400
    if parsed_birth_date > date.today():
        return jsonify(error="Date of birth cannot be in the future"), 400
    if not mobile:
        return jsonify(error="Enter a valid Indian mobile number"), 400
    if not isinstance(password, str) or not 12 <= len(password) <= 128:
        return jsonify(error="Use a password between 12 and 128 characters"), 400

    now = datetime.now(timezone.utc)
    client_ip = request.remote_addr or "unknown"
    with _connect_db() as connection:
        cutoff = (now - timedelta(hours=1)).isoformat()
        attempts = connection.execute(
            "SELECT COUNT(*) FROM auth_registration_attempts WHERE ip=? AND attempted_at>=?",
            (client_ip, cutoff),
        ).fetchone()[0]
        if attempts >= 5:
            return jsonify(error="Too many account creation attempts. Try again later."), 429
        connection.execute(
            "DELETE FROM auth_registration_attempts WHERE attempted_at<?",
            ((now - timedelta(days=1)).isoformat(),),
        )
        connection.execute(
            "INSERT INTO auth_registration_attempts (ip, attempted_at) VALUES (?, ?)",
            (client_ip, now.isoformat()),
        )

    try:
        with _connect_db() as connection:
            connection.execute(
                "INSERT INTO users (name, birth_date, mobile, password_hash, created_at) VALUES (?, ?, ?, ?, ?)",
                (name.strip(), parsed_birth_date.isoformat(), mobile, generate_password_hash(password), now.isoformat()),
            )
            user = connection.execute("SELECT * FROM users WHERE mobile=?", (mobile,)).fetchone()
    except sqlite3.IntegrityError:
        return jsonify(error="This mobile number is already registered. Sign in instead."), 409
    session.clear()
    session["user_id"] = user["id"]
    session.permanent = True
    return jsonify(user=_user_payload(user)), 201

@app.route("/api/auth/login", methods=["POST"])
def login():
    data = _json_payload()
    mobile = _normalize_mobile(data.get("mobile"))
    password = data.get("password")
    if not mobile or not isinstance(password, str):
        return jsonify(error="Enter your mobile number and password"), 400
    now = datetime.now(timezone.utc)
    client_ip = request.remote_addr or "unknown"
    with _connect_db() as connection:
        cutoff = (now - timedelta(minutes=15)).isoformat()
        attempts = connection.execute(
            "SELECT COUNT(*) FROM auth_login_attempts WHERE (mobile=? OR ip=?) AND attempted_at>=?",
            (mobile, client_ip, cutoff),
        ).fetchone()[0]
        if attempts >= 10:
            return jsonify(error="Too many sign-in attempts. Wait 15 minutes and try again."), 429
        connection.execute("DELETE FROM auth_login_attempts WHERE attempted_at<?", ((now - timedelta(days=1)).isoformat(),))
        connection.execute(
            "INSERT INTO auth_login_attempts (mobile, ip, attempted_at) VALUES (?, ?, ?)",
            (mobile, client_ip, now.isoformat()),
        )
        user = connection.execute("SELECT * FROM users WHERE mobile=?", (mobile,)).fetchone()
    if not user or not check_password_hash(user["password_hash"], password):
        return jsonify(error="Mobile number or password is incorrect"), 401
    with _connect_db() as connection:
        connection.execute("DELETE FROM auth_login_attempts WHERE mobile=?", (mobile,))
    session.clear()
    session["user_id"] = user["id"]
    session.permanent = True
    return jsonify(user=_user_payload(user)), 200

@app.route("/api/auth/me", methods=["GET"])
def current_user():
    user_id = session.get("user_id")
    if not user_id:
        return jsonify(error="Not signed in"), 401
    with _connect_db() as connection:
        user = connection.execute("SELECT id, name, mobile FROM users WHERE id=?", (user_id,)).fetchone()
    if not user:
        session.clear()
        return jsonify(error="Not signed in"), 401
    return jsonify(user=_user_payload(user)), 200

@app.route("/api/auth/logout", methods=["POST"])
def logout():
    session.clear()
    return jsonify(ok=True), 200

@app.route("/")
def home(): return send_from_directory(".", "index.html")

@app.route("/<path:p>")
def pages(p):
    return send_from_directory(".", p) if p.endswith(".html") else ("", 404)

@app.route("/api/predict", methods=["POST"])
def predict():
    f = request.files.get("image")
    if not f: return jsonify(error="No image uploaded"), 400
    suffix = os.path.splitext(f.filename or "")[1].lower() or ".jpg"
    with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as t:
        f.save(t.name); path = t.name
    try:
        crop_result = predict_crop(path)
        if not isinstance(crop_result, dict) or not isinstance(crop_result.get("crop"), str):
            raise RuntimeError("Crop classifier returned an invalid result")
        crop = crop_result["crop"]
        if crop == "Unknown" or crop not in SUPPORTED:
            return jsonify(
                status="rejected",
                crop="Unknown",
                predicted_crop=crop_result.get("predicted_crop"),
                crop_confidence=crop_result.get("confidence"),
                supported=SUPPORTED,
                message=crop_result.get(
                    "message",
                    "This photo does not match a supported crop, so no disease check was run.",
                ),
            )
        return jsonify(
            status="ok",
            crop=crop,
            crop_confidence=crop_result.get("confidence"),
            **predict_disease(path, crop),
        )
    except FileNotFoundError as e:
        return jsonify(error=str(e)), 503
    except NotImplementedError as e:
        return jsonify(error=str(e)), 501
    except Exception as e:
        return jsonify(error=f"Prediction failed: {e}"), 500
    finally:
        os.remove(path)

SYSTEM = ("You are the CropGuard assistant for farmers in India. Answer questions about crop diseases, pests, nutrient problems, "
          "watering, prevention and how to use the CropGuard website (Detect page: upload a clear leaf photo; supported crops: Soybean, "
          "Corn, Grape, Tomato, Potato, Bell pepper, Strawberry). Reply in the same language as the farmer's last message (English or Marathi), "
          "in short, simple sentences. Do not give pesticide or fungicide doses; tell the farmer to read the label and ask the nearest Krishi "
          "Vigyan Kendra or agriculture officer. Say when you are unsure. Politely decline topics unrelated to farming.")

def ask_ai(history, message):
    provider, key, model = os.getenv("AI_PROVIDER", "gemini"), os.getenv("AI_API_KEY"), os.getenv("AI_MODEL")
    if not key or not model:
        raise RuntimeError("Set AI_API_KEY and AI_MODEL environment variables")
    if provider == "gemini":
        contents = [{"role": "model" if h["role"] == "assistant" else "user", "parts": [{"text": h["text"]}]} for h in history]
        contents.append({"role": "user", "parts": [{"text": message}]})
        r = requests.post(f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
                          headers={"x-goog-api-key": key},
                          json={"system_instruction": {"parts": [{"text": SYSTEM}]}, "contents": contents}, timeout=30)
        r.raise_for_status()
        return r.json()["candidates"][0]["content"]["parts"][0]["text"]
    base = os.getenv("AI_BASE_URL", "https://api.openai.com/v1")      # Grok: https://api.x.ai/v1
    msgs = [{"role": "system", "content": SYSTEM}] + [{"role": h["role"], "content": h["text"]} for h in history] + [{"role": "user", "content": message}]
    r = requests.post(base + "/chat/completions", headers={"Authorization": "Bearer " + key},
                      json={"model": model, "messages": msgs}, timeout=30)
    r.raise_for_status()
    return r.json()["choices"][0]["message"]["content"]

@app.route("/api/chat", methods=["POST", "OPTIONS"])
def chat():
    if request.method == "OPTIONS": return "", 204
    d = request.get_json(silent=True) or {}
    msg = str(d.get("message", ""))[:500].strip()
    if not msg: return jsonify(error="Empty message"), 400
    hist = [{"role": h["role"], "text": str(h["text"])[:500]} for h in d.get("history", [])[-6:]
            if isinstance(h, dict) and h.get("role") in ("user", "assistant") and h.get("text")]
    while hist and hist[0]["role"] == "assistant": hist.pop(0)
    try:
        return jsonify(reply=ask_ai(hist, msg))
    except RuntimeError as e:
        return jsonify(error=str(e)), 503
    except Exception:
        return jsonify(error="The AI service did not respond"), 502

if __name__ == "__main__":
    app.run(debug=True, port=5000)
