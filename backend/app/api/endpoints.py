from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, status
from sqlalchemy.orm import Session
from database import get_db
from app.models.cat import CatCard
from app.models.schemas import CatCardSchema
from app.ai.locator import detect_cat
from app.ai.generator import generate_cat_card
from app.services.image_service import crop_image, bytes_to_base64, save_image
from sqlalchemy import func

router = APIRouter()

@router.post("/scan", response_model=CatCardSchema)
async def scan_cat(file: UploadFile = File(...), db: Session = Depends(get_db)):
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")

    image_bytes = await file.read()

    # 1. Detect Cat
    detection_result = await detect_cat(image_bytes)
    if not detection_result or "box" not in detection_result:
        raise HTTPException(status_code=404, detail="No cat found in the image")

    # 2. Crop Image
    box = detection_result["box"]
    cropped_bytes = crop_image(image_bytes, box)

    # 3. Generate Card via Mistral
    base64_img = bytes_to_base64(cropped_bytes)
    card_data = await generate_cat_card(base64_img)

    if not card_data:
        raise HTTPException(status_code=500, detail="Failed to generate cat card")

    # 4. Save Image
    image_path = save_image(cropped_bytes)

    # 5. Save in Database
    try:
        new_cat = CatCard(
            name=card_data.get("name", "Unknown Cat"),
            rarity=card_data.get("rarity", "Common"),
            hp=card_data.get("hp", 10),
            speed=card_data.get("speed", 10),
            intelligence=card_data.get("intelligence", 10),
            charisma=card_data.get("charisma", 10),
            energy=card_data.get("energy", 10),
            ability=card_data.get("ability", "None"),
            description=card_data.get("description", "A mysterious cat."),
            image_path=image_path
        )
        db.add(new_cat)
        db.commit()
        db.refresh(new_cat)
        return new_cat
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Database error: {str(e)}")


@router.get("/cats", response_model=list[CatCardSchema])
def get_cats(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    cats = db.query(CatCard).order_by(CatCard.created_at.desc()).offset(skip).limit(limit).all()
    return cats

@router.get("/cats/{id}", response_model=CatCardSchema)
def get_cat(id: str, db: Session = Depends(get_db)):
    cat = db.query(CatCard).filter(CatCard.id == id).first()
    if not cat:
        raise HTTPException(status_code=404, detail="Cat not found")
    return cat

@router.delete("/cats/{id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_cat(id: str, db: Session = Depends(get_db)):
    cat = db.query(CatCard).filter(CatCard.id == id).first()
    if not cat:
        raise HTTPException(status_code=404, detail="Cat not found")

    db.delete(cat)
    db.commit()
    return None

@router.get("/stats")
def get_stats(db: Session = Depends(get_db)):
    total_cats = db.query(func.count(CatCard.id)).scalar()

    rarity_counts = db.query(CatCard.rarity, func.count(CatCard.id)).group_by(CatCard.rarity).all()
    rarity_dict = {rarity: count for rarity, count in rarity_counts}

    return {
        "total_cats": total_cats,
        "rarities": rarity_dict
    }
