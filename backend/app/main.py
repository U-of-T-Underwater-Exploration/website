from fastapi import FastAPI
from app.endpoints.linkedin import router as linkedin_router
from app.endpoints.development import router as development_router
from app.endpoints.email import router as email_router
from app.endpoints.sponsors import router as sponsors_router
from app.endpoints.our_team import router as our_team_router
from app.endpoints.executives import router as executives_router
from app.scheduler import start_scheduler
from app.secrets_ import APP_ENV, EXTRA_ORIGINS
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.include_router(linkedin_router, tags=["linkedin"], prefix="/linkedin")
app.include_router(email_router, tags=["email"], prefix="/email")
app.include_router(sponsors_router, tags=["sponsors"], prefix="/sponsors")
app.include_router(our_team_router, tags=["our_team"], prefix="/our_team")
app.include_router(executives_router, tags=["executives"], prefix="/executives")
if APP_ENV != "production":
    app.include_router(development_router, tags=["development"], prefix="/development")


# Start the scheduler
scheduler = start_scheduler()

# Shut down the scheduler when the application stops
@app.on_event("shutdown")
def shutdown_event():
    scheduler.shutdown()

@app.get("/")
def read_root():
    return {"message": "FastAPI with APScheduler is running!"}

origins = [
    "http://localhost:3000",  # React app running locally
    "http://127.0.0.1:3000", # In case of using 127.0.0.1
    "http://localhost:3001",  # CRA falls back to 3001 when 3000 is busy
    "https://utux.ca",
    "https://www.utux.ca",
    "https://utux-website.vercel.app",
] + EXTRA_ORIGINS

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,            # Allow these origins
    allow_credentials=True,          # Allow cookies or authentication headers
    allow_methods=["*"],             # Allow all HTTP methods (GET, POST, etc.)
    allow_headers=["*"],             # Allow all headers (e.g., Authorization)
)
