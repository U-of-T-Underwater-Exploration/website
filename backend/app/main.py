from fastapi import FastAPI
from app.linkedin import router as linkedin_router
from app.scheduler import start_scheduler

app = FastAPI()

app.include_router(linkedin_router, tags=["linkedin"], prefix="/linkedin")


# Start the scheduler
scheduler = start_scheduler()

# Shut down the scheduler when the application stops
@app.on_event("shutdown")
def shutdown_event():
    scheduler.shutdown()

@app.get("/")
def read_root():
    return {"message": "FastAPI with APScheduler is running!"}
