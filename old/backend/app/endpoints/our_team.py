from fastapi import APIRouter
from app.notion_db.our_team import ourTeamDatabase

router = APIRouter()

@router.get('')
async def get_our_team():
    # Retrieve posts and reposts in order of most recent
    team_members = ourTeamDatabase.list_team_members()

    return team_members
