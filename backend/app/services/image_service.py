from PIL import Image
import io
import base64
import os
import uuid
from datetime import datetime

# We will save cropped images in a static folder
UPLOAD_DIR = "static/cats"
os.makedirs(UPLOAD_DIR, exist_ok=True)

def crop_image(image_bytes: bytes, box: list[int]) -> bytes:
    """
    Crops the image using the provided bounding box [xmin, ymin, xmax, ymax].
    """
    image = Image.open(io.BytesIO(image_bytes))

    # Ensure box coordinates are within image bounds
    width, height = image.size
    xmin = max(0, box[0])
    ymin = max(0, box[1])
    xmax = min(width, box[2])
    ymax = min(height, box[3])

    cropped_image = image.crop((xmin, ymin, xmax, ymax))

    output = io.BytesIO()
    # Convert to RGB if it's RGBA to save as JPEG
    if cropped_image.mode in ("RGBA", "P"):
        cropped_image = cropped_image.convert("RGB")

    cropped_image.save(output, format="JPEG")
    return output.getvalue()

def bytes_to_base64(image_bytes: bytes) -> str:
    """Converts image bytes to base64 string."""
    return base64.b64encode(image_bytes).decode('utf-8')

def save_image(image_bytes: bytes) -> str:
    """
    Saves the image to disk and returns the relative path.
    """
    filename = f"{uuid.uuid4().hex}_{datetime.now().strftime('%Y%md%H%M%S')}.jpg"
    filepath = os.path.join(UPLOAD_DIR, filename)

    with open(filepath, "wb") as f:
        f.write(image_bytes)

    return f"/{filepath}"
