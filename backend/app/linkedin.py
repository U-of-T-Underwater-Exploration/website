from fastapi import APIRouter
from app.notion import LinkedInDatabase

router = APIRouter()

@router.get('/linkedin_posts')
async def get_linkedin_posts():
    # Retrieve posts and reposts in order of most recent
    posts = LinkedInDatabase.list_posts()

    return posts
