import httpx
from config import settings
import json
import logging

logger = logging.getLogger(__name__)

async def generate_cat_card(base64_image: str) -> dict | None:
    """
    Sends the cropped base64 image to Mistral API to generate a CatCard JSON.
    """
    if not settings.mistral_api_key:
        logger.error("Mistral API key is not set")
        return None

    try:
        async with httpx.AsyncClient() as client:
            headers = {
                "Authorization": f"Bearer {settings.mistral_api_key}",
                "Content-Type": "application/json"
            }

            prompt = """
            You are a creative AI for a game called CatDex.
            Analyze the provided image of a cat.
            Generate a collectible card JSON for this cat with the following fields:
            - name (string)
            - rarity (string: Common, Rare, Epic, Legendary, Mythic)
            - hp (integer 10-100)
            - speed (integer 1-100)
            - intelligence (integer 1-100)
            - charisma (integer 1-100)
            - energy (integer 1-100)
            - ability (string)
            - description (string)

            Respond ONLY with valid JSON.
            """

            payload = {
                "model": "pixtral-12b-2409", # Assuming a Mistral Vision model is used for image analysis
                "messages": [
                    {
                        "role": "user",
                        "content": [
                            {"type": "text", "text": prompt},
                            {"type": "image_url", "image_url": {"url": f"data:image/jpeg;base64,{base64_image}"}}
                        ]
                    }
                ],
                "response_format": {"type": "json_object"}
            }

            response = await client.post(
                "https://api.mistral.ai/v1/chat/completions",
                headers=headers,
                json=payload,
                timeout=30.0
            )

            if response.status_code == 200:
                data = response.json()
                content = data["choices"][0]["message"]["content"]
                return json.loads(content)
            else:
                logger.error(f"Mistral API failed with status {response.status_code}: {response.text}")

    except Exception as e:
        logger.error(f"Error calling Mistral API: {e}")

    return None
