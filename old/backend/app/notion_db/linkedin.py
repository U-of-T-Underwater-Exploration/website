from notion_client import Client
from app.secrets_ import API_KEY, LINKEDIN_POST_DATABASE_ID, LINKEDIN_COMPANY_DATABASE_ID
from app.models import LinkedInPost, LinkedInCompany


class LinkedInPostDatabase:
    def __init__(self, token: str, database_id: str):
        self.notion = Client(auth=token)
        self.database_id = database_id

    def create_post(self, post: LinkedInPost):
    # adds a row to the database taking in a parameter LinkedInPost
        return self.notion.pages.create(
            parent={"database_id": self.database_id},
            properties={
                "permalink": {"title": [{"text": {"content": post.permalink}}]},
                "post_date": {"rich_text": [{"text": {"content": post.post_date}}]},
                "content": {"rich_text": [{"text": {"content": post.content}}]},
                "engagement_count": {"number": post.engagement_count},
                "name": {"rich_text": [{"text": {"content": post.name}}]}
            }
        )
    
    def list_posts(self):
    # Retrieve all posts from the database as a list of type LinkedInPost in order of recency
        response = self.notion.databases.query(
            database_id=self.database_id,
            sorts=[{
                "property": "post_date",
                "direction": "descending"
            }]
        )
        
        posts = []
        for page in response['results']:
            props = page['properties']
            post = LinkedInPost(
                permalink=props['permalink']['title'][0]['text']['content'] if props['permalink']['title'] else "",
                post_date=props['post_date']['rich_text'][0]['text']['content'] if props['post_date']['rich_text'] else "",
                content=props['content']['rich_text'][0]['text']['content'] if props['content']['rich_text'] else "",
                engagement_count=props['engagement_count']['number'] if props['engagement_count']['number'] is not None else 0,  # Fixed this line
                name=props['name']['rich_text'][0]['text']['content'] if props['name']['rich_text'] else ""
            )
            posts.append(post)
        
        return posts
    
    def delete_post(self, permalink: str):
    # Deletes (archives) a post (row) from the database by its permalink
        response = self.notion.databases.query(
            database_id=self.database_id,
            filter={
                "property": "permalink",
                "title": {
                    "equals": permalink
                }
            }
        )
        
        if response['results']:
            # The post exists, so we can proceed to archive it
            page_id = response['results'][0]['id']
            self.notion.pages.update(page_id, archived=True)
            return f"Post with ID {permalink} has been archived."
        else:
            return f"Post with ID {permalink} not found."

class LinkedInCompanyDatabase:
    def __init__(self, token: str, database_id: str):
        self.notion = Client(auth=token)
        self.database_id = database_id
    
    def list_companies(self, sort_by="name", direction="ascending"):
        """
        Retrieve all companies from the database
        sort_by: property to sort by (e.g., "name")
        direction: "ascending" or "descending"
        """
        response = self.notion.databases.query(
            database_id=self.database_id,
            sorts=[{
                "property": sort_by,
                "direction": direction
            }]
        )
        
        companies = []
        for page in response['results']:
            props = page['properties']
            company = LinkedInCompany(
                name=props['name']['title'][0]['text']['content'] if props['name']['title'] else "",
                pfp=props['pfp']['rich_text'][0]['text']['content'] if props['pfp']['rich_text'] else ""
            )
            companies.append(company)
            
        return companies

linkedInPostDatabase = LinkedInPostDatabase(API_KEY, LINKEDIN_POST_DATABASE_ID)
linkedInCompanyDatabase = LinkedInCompanyDatabase(API_KEY, LINKEDIN_COMPANY_DATABASE_ID)
