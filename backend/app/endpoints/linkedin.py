from fastapi import APIRouter
from app.notion_db.linkedin import linkedInPostDatabase, linkedInCompanyDatabase
from datetime import datetime, timedelta
import re

router = APIRouter()

@router.get('/linkedin_posts')
async def get_linkedin_posts(): # cap at 6
    # Retrieve posts and reposts in order of most recent
    posts = linkedInPostDatabase.list_posts()

    # Sort posts by most recent
    sorted_posts = sorted(
        posts,
        key=lambda post: parse_post_date(post.post_date),  # Use dot notation here
        reverse=True
    )

    # return the 6 most recent posts
    return sorted_posts[:6]

@router.get('/linkedin_company')
async def get_linkedin_company():
    # Retrieve posts and reposts in order of most recent
    company = linkedInCompanyDatabase.list_companies()

    return company[1]

def parse_post_date(post_date):
    """Convert a human-readable post_date to a datetime object."""
    now = datetime.now()
    match = re.match(r"(\d+)\s*(second|minute|hour|day|week|month|year)s?\s*ago", post_date)
    if match:
        amount = int(match.group(1))
        unit = match.group(2)
        if unit == "second":
            return now - timedelta(seconds=amount)
        elif unit == "minute":
            return now - timedelta(minutes=amount)
        elif unit == "hour":
            return now - timedelta(hours=amount)
        elif unit == "day":
            return now - timedelta(days=amount)
        elif unit == "week":
            return now - timedelta(weeks=amount)
        elif unit == "month":
            return now - timedelta(days=amount * 30)  # Approximation
        elif unit == "year":
            return now - timedelta(days=amount * 365)  # Approximation
    print("failed")
    return now  # Default to now if parsing fails
