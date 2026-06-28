import httpx
from config import settings
import logging

logger = logging.getLogger(__name__)

async def detect_cat(image_bytes: bytes) -> dict | None:
    """
    Sends the image to the local LocateAnything-3B model.
    Returns the bounding box if a cat is found, None otherwise.
    The response format is assumed to be {"boxes": [[xmin, ymin, xmax, ymax]]}
    or similar, adjusting as needed for actual LocateAnything-3B response.
    """
    try:
        async with httpx.AsyncClient() as client:
            files = {"image": ("image.jpg", image_bytes, "image/jpeg")}
            # We assume a general 'detect' endpoint, adjust if LocateAnything uses a different one
            response = await client.post(
                f"{settings.locate_anything_url}/detect",
                files=files,
                data={"prompt": "cat"},
                timeout=30.0
            )

            if response.status_code == 200:
                data = response.json()
                # Looking for the first cat bounding box.
                # Adjust based on the actual JSON structure returned by the local model.
                if data and "boxes" in data and len(data["boxes"]) > 0:
                    return {"box": data["boxes"][0]}
            else:
                logger.error(f"LocateAnything failed with status {response.status_code}: {response.text}")

    except Exception as e:
        logger.error(f"Error calling LocateAnything: {e}")

    return None
