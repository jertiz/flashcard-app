from fastapi import APIRouter

router = APIRouter()

@router.get("/")
def test_flashcards():
    return {"message": "Flashcards endpoint works"}