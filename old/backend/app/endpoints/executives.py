from fastapi import APIRouter
from app.notion_db.executives import executivesDatabase

router = APIRouter()

@router.get('')
async def get_our_team():
    # Retrieve posts and reposts in order of most recent
    executives = executivesDatabase.list_executives()

    return executives
