from pydantic import BaseModel

class LinkedInPost(BaseModel):
    permalink: str
    name: str
    content: str
    post_date: str
    engagement_count: int

class LinkedInCompany(BaseModel):
    name: str
    pfp: str

class Email(BaseModel):
    email: str
    subject: str
    body: str

class Sponsor(BaseModel):
    name: str
    rank: str
    logo_url: str
    website: str

class TeamMember(BaseModel):
    name: str
    picture_url: str
    linkedin_url: str
    role: str
