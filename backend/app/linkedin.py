from fastapi import APIRouter
from linkedin_api import Linkedin
from pydantic import BaseModel

router = APIRouter()

class company(BaseModel):
    name: str
    tagline: str
    description: str
    pfp_url: str
    linkedin_url: str

class company_post(BaseModel):
    name: str
    text: str
    time_posted: str

# Authenticate with any account
linkedin = Linkedin("tylerlammey1@gmail.com", "random_pass_123")

@router.get('/company')
async def get_company():
    # Retrieve company info
    company_info = linkedin.get_company('utux')

    # pfp_url is hardcoded and will need to be manually updated if changed
    return company(
        name=company_info['name'],
        tagline=company_info['tagline'],
        description=company_info['description'],
        pfp_url='https://media.licdn.com/dms/image/v2/D560BAQFXp4R_vlB6LA/company-logo_200_200/company-logo_200_200/0/1733447008009/utux_logo?e=1744243200&v=beta&t=9ACycuKS69yr4C8v1YHPc2JUjpfdIhev53Vq5TyepwI',
        linkedin_url=company_info['url']
    )

@router.get('/company_posts')
async def get_company_posts():
    # Retrieve posts and reposts in order of most recent
    # posts = api.get_company_updates('utux')
    posts = linkedin.get_company_updates('ret2')

    posts_formatted = []

    for post in posts:
        posts_formatted.append(company_post(
            name=post['value']['com.linkedin.voyager.feed.render.UpdateV2']['actor']['name']['text'], 
            text=post['value']['com.linkedin.voyager.feed.render.UpdateV2']['commentary']['text']['text'],
            time_posted=post['value']['com.linkedin.voyager.feed.render.UpdateV2']['actor']['subDescription']['accessibilityText']
        ))

    return posts_formatted
