from fastapi import APIRouter
from app.scheduler import my_task

router = APIRouter()

@router.post('/scheduler')
async def run_scheduler():
    try:
        my_task()
        return "success"
    except:
        return "failed"
    