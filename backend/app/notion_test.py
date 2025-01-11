from notion_client import Client
from dataclasses import dataclass
from datetime import datetime
import json
from secrets import API_KEY, LINKEDIN_DATABASE_ID


@dataclass
class LinkedInPost:
    post_id: str
    post_date: str
    content: str
    engagement_count: str
    post_type: str
    url: str

    def json(self):
    # Convert the instance to a JSON string
        return json.dumps(self.__dict__)  

class NotionLinkedInDatabase:
    def __init__(self, token: str, database_id: str):
        self.notion = Client(auth=token)
        self.database_id = database_id

    def create_post(self, post: LinkedInPost):
    # adds a row to the database taking in a parameter LinkedInPost
        return self.notion.pages.create(
            parent={"database_id": self.database_id},
            properties={
                "post_id": {"title": [{"text": {"content": post.post_id}}]},
                "post_date": {"rich_text": [{"text": {"content": post.post_date}}]},
                "content": {"rich_text": [{"text": {"content": post.content}}]},
                "engagement_count": {"rich_text": [{"text": {"content": post.engagement_count}}]},
                "post_type": {"rich_text": [{"text": {"content": post.post_type}}]},
                "url": {"rich_text": [{"text": {"content": post.url}}]}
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
                post_id=props['post_id']['title'][0]['text']['content'] if props['post_id']['title'] else "",
                post_date=props['post_date']['rich_text'][0]['text']['content'] if props['post_date']['rich_text'] else "",
                content=props['content']['rich_text'][0]['text']['content'] if props['content']['rich_text'] else "",
                engagement_count=props['engagement_count']['rich_text'][0]['text']['content'] if props['engagement_count']['rich_text'] else "",
                post_type=props['post_type']['rich_text'][0]['text']['content'] if props['post_type']['rich_text'] else "",
                url=props['url']['rich_text'][0]['text']['content'] if props['url']['rich_text'] else ""
            )
            posts.append(post)
        
        return posts
    
    def delete_post(self, post_id: str):
    # Deletes (archives) a post (row) from the database by its post_id
        response = self.notion.databases.query(
            database_id=self.database_id,
            filter={
                "property": "post_id",
                "title": {
                    "equals": post_id
                }
            }
        )
        
        if response['results']:
            # The post exists, so we can proceed to archive it
            page_id = response['results'][0]['id']
            self.notion.pages.update(page_id, archived=True)
            return f"Post with ID {post_id} has been archived."
        else:
            return f"Post with ID {post_id} not found."


db = NotionLinkedInDatabase(API_KEY, LINKEDIN_DATABASE_ID)

# # get posts
# posts = db.list_posts()
# for post in posts:
#     print(post.json(), "\n")

# # add a post
# post = LinkedInPost(
#     post_id="uoft_uwx_123",
#     post_date="2025-01-09",
#     content="Example post content",
#     engagement_count="0",
#     post_type="text",
#     url="https://linkedin.com/post/example"
# )
# db.create_post(post)

# # Deleting a post by its post_id
# delete_message = db.delete_post("uoft_uwx_123")
# print(delete_message)