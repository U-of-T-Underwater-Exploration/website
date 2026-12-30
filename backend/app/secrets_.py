"""Secrets are read from environment variables, never stored in the code.

Locally: put them in backend/.env (see .env.example). On a host such as Render,
add each one as an environment variable in the service's settings.
"""
import os

from dotenv import load_dotenv

load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))


def _get(name):
    value = os.environ.get(name)
    if not value:
        raise RuntimeError(f"Missing environment variable {name}. See backend/.env.example.")
    return value


API_KEY = _get("API_KEY")
LINKEDIN_POST_DATABASE_ID = _get("LINKEDIN_POST_DATABASE_ID")
LINKEDIN_COMPANY_DATABASE_ID = _get("LINKEDIN_COMPANY_DATABASE_ID")
SPONSORS_DATABASE_ID = _get("SPONSORS_DATABASE_ID")
OUR_TEAM_DATABASE_ID = _get("OUR_TEAM_DATABASE_ID")
EXECUTIVES_DATABASE_ID = _get("EXECUTIVES_DATABASE_ID")
LINKEDIN_EMAIL = _get("LINKEDIN_EMAIL")
LINKEDIN_PASSWORD = _get("LINKEDIN_PASSWORD")
LINKEDIN_COMPANY_NAME = _get("LINKEDIN_COMPANY_NAME")
GMAIL_EMAIL = _get("GMAIL_EMAIL")
GMAIL_APP_PASSWORD = _get("GMAIL_APP_PASSWORD")
