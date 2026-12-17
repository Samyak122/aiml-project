
"""Crop classification using the PlantDoc fine-tuned model."""

from pathlib import Path

import torch
import torch.nn as nn
from PIL import Image
from torchvision import transforms
from torchvision.models import mobilenet_v2


BASE = Path(__file__).resolve().parent
MODEL_PATH = BASE / "models" / "crop" / "crop_model_plantdoc_candidate.pth"

CONFIDENCE_THRESHOLD = 0.80
_MODEL = None


def _load_model():
    global _MODEL

    if _MODEL is not None:
        return _MODEL

    if not MODEL_PATH.is_file():
        raise FileNotFoundError(
            f"PlantDoc crop model not found: {MODEL_PATH}"
        )

    checkpoint = torch.load(
        MODEL_PATH,
        map_location="cpu",
        weights_only=False
    )

    classes = checkpoint["classes"]

    model = mobilenet_v2(weights=None)
    model.classifier[1] = nn.Linear(
        model.last_channel,
        len(classes)
    )

    model.load_state_dict(checkpoint["model_state_dict"])
    model.eval()

    transform = transforms.Compose([
        transforms.Resize((224, 224)),
        transforms.ToTensor(),
        transforms.Normalize(
            mean=[0.485, 0.456, 0.406],
            std=[0.229, 0.224, 0.225]
        )
    ])

    _MODEL = (model, classes, transform)

    print("PlantDoc crop model loaded successfully.")

    return _MODEL


def predict_crop(image_path):
    """Predict crop and return metadata in the existing API format."""

    model, classes, transform = _load_model()

    with Image.open(image_path) as source:
        image = source.convert("RGB")

    image_tensor = transform(image).unsqueeze(0)

    with torch.no_grad():
        outputs = model(image_tensor)
        probabilities = torch.softmax(outputs, dim=1)

        confidence, predicted_index = probabilities.max(dim=1)

    index = predicted_index.item()
    crop_name = classes[index]
    confidence_value = float(confidence.item())

    supported = confidence_value >= CONFIDENCE_THRESHOLD

    result = {
        "crop": crop_name if supported else "Unknown",
        "confidence": round(confidence_value, 4),
        "supported": supported,
    }

    if not supported:
        result["predicted_crop"] = crop_name
        result["message"] = (
            "Image rejected due to low prediction confidence."
        )

    return result
