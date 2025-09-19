from fastapi import FastAPI
from app.routers import upload, flashcards

app = FastAPI(title="Flashcard Generator API")

#Routers
app.include_router(upload.router, prefix="/upload", tags=["upload"])
app.include_router(flashcards.router, prefix="/flashcards", tags=["flashcards"])

@app.get("/")
def root():
    return {"message": "Flashcard API is running"}