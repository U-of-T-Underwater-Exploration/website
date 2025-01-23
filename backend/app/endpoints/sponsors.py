from fastapi import APIRouter
from app.notion_db.sponsors import sponsorsDatabase

router = APIRouter()

@router.get('/sponsors')
async def get_sponsors():
    # Retrieve posts and reposts in order of most recent
    sponsors = sponsorsDatabase.list_sponsors()

    return sponsors
