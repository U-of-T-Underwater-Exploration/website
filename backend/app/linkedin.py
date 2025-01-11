from fastapi import APIRouter
from linkedin_api import Linkedin
from pydantic import BaseModel
from secrets import LINKEDIN_EMAIL, LINKEDIN_PASSWORD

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
# TODO - make a bunch of accounts that can be cycled through so it doesn't get banned
linkedin = Linkedin(LINKEDIN_EMAIL, LINKEDIN_PASSWORD)

@router.get('/company')
async def get_company():
    # Retrieve company info
    company_info = linkedin.get_company('utux')

    # pfp_url is hardcoded and will need to be manually updated if changed CONSIDER GETTING FROM NOTION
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
    posts = linkedin.get_company_updates('ret2')

    posts_formatted = []

    for post in posts:
        posts_formatted.append(company_post(
            name=post['value']['com.linkedin.voyager.feed.render.UpdateV2']['actor']['name']['text'], 
            text=post['value']['com.linkedin.voyager.feed.render.UpdateV2']['commentary']['text']['text'],
            time_posted=post['value']['com.linkedin.voyager.feed.render.UpdateV2']['actor']['subDescription']['accessibilityText']
        ))

    return posts_formatted
