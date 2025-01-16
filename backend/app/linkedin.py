from fastapi import APIRouter
from app.notion import linkedInPostDatabase, linkedInCompanyDatabase

router = APIRouter()

@router.get('/linkedin_posts')
async def get_linkedin_posts():
    # Retrieve posts and reposts in order of most recent
    posts = linkedInPostDatabase.list_posts()

    return posts

@router.get('/linkedin_company')
async def get_linkedin_company():
    # Retrieve posts and reposts in order of most recent
    posts = linkedInCompanyDatabase.list_companies()

    return posts
