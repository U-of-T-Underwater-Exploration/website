from fastapi import FastAPI
from app.linkedin import router as linkedin_router

app = FastAPI()

app.include_router(linkedin_router, tags=["linkedin"], prefix="/linkedin")