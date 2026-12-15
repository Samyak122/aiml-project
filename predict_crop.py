"""Crop classification and unsupported-image rejection."""
from pathlib import Path

import numpy as np
import torch
import torch.nn as nn
from PIL import Image
from torchvision import transforms
from torchvision.models import mobilenet_v2


BASE = Path(__file__).resolve().parent
MODEL_DIR = BASE / "models" / "crop"
CONFIDENCE_THRESHOLD = 0.80
_MODEL = None


def _load_model():
    global _MODEL
    if _MODEL is not None:
        return _MODEL

    model_path = MODEL_DIR / "crop_model.pth"
    profiles_path = MODEL_DIR / "crop_feature_profiles.npz"
    if not model_path.is_file():
        raise FileNotFoundError(f"Crop model file not found: {model_path}")
    if not profiles_path.is_file():
        raise FileNotFoundError(f"Crop feature profiles not found: {profiles_path}")

    checkpoint = torch.load(model_path, map_location="cpu", weights_only=True)
    classes = checkpoint["classes"]
    model = mobilenet_v2(weights=None)
    model.classifier[1] = nn.Linear(model.last_channel, len(classes))
    model.load_state_dict(checkpoint["model_state_dict"])
    model.eval()

    with np.load(profiles_path, allow_pickle=False) as profiles:
        profile_classes = profiles["classes"].tolist()
        centroids = profiles["centroids"].copy()
        thresholds = profiles["thresholds"].copy()
    if profile_classes != classes:
        raise ValueError("Crop feature profile classes do not match the model.")

    transform = transforms.Compose([
        transforms.Resize((224, 224)),
        transforms.ToTensor(),
        transforms.Normalize(
            mean=[0.485, 0.456, 0.406],
            std=[0.229, 0.224, 0.225],
        ),
    ])
    _MODEL = (model, classes, centroids, thresholds, transform)
    return _MODEL


def predict_crop(image_path):
    """Return crop prediction metadata, rejecting low-confidence or outlier images."""
    model, classes, centroids, thresholds, transform = _load_model()
    with Image.open(image_path) as source:
        image = source.convert("RGB")
    image_tensor = transform(image).unsqueeze(0)

    with torch.no_grad():
        probabilities = torch.softmax(model(image_tensor), dim=1)
        confidence, predicted_index = probabilities.max(dim=1)
        features = model.features(image_tensor)
        features = nn.functional.adaptive_avg_pool2d(features, (1, 1))
        features = torch.flatten(features, 1)

    index = predicted_index.item()
    crop_name = classes[index]
    confidence_value = float(confidence.item())
    feature_vector = features.squeeze(0).numpy().astype(np.float64)
    feature_vector /= max(np.linalg.norm(feature_vector), 1e-12)
    distance = float(1.0 - np.dot(feature_vector, centroids[index]))
    threshold = float(thresholds[index])
    supported = confidence_value >= CONFIDENCE_THRESHOLD and distance <= threshold

    result = {
        "crop": crop_name if supported else "Unknown",
        "confidence": round(confidence_value, 4),
        "feature_distance": round(distance, 6),
        "distance_threshold": round(threshold, 6),
        "supported": supported,
    }
    if not supported:
        result["predicted_crop"] = crop_name
        reasons = []
        if confidence_value < CONFIDENCE_THRESHOLD:
            reasons.append("low confidence")
        if distance > threshold:
            reasons.append("unusual feature distance")
        result["message"] = "Image rejected: " + " and ".join(reasons) + "."
    return result
