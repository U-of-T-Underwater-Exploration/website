from notion_client import Client
from app.secrets_ import API_KEY, EXECUTIVES_DATABASE_ID
from app.models import TeamMember

class ExecutivesDatabase:
    def __init__(self, token: str, database_id: str):
        self.notion = Client(auth=token)
        self.database_id = database_id

    def list_executives(self, sort_by="role", direction="ascending"):
        """
        Retrieve all team members from the database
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

        executives = []
        for page in response['results']:
            props = page['properties']
            executive = TeamMember(
                name=props['name']['title'][0]['text']['content'] if props['name']['title'] else "",
                picture_url=props['picture_url']['rich_text'][0]['text']['content'] if props['picture_url']['rich_text'] else "",
                linkedin_url=props['linkedin_url']['rich_text'][0]['text']['content'] if props['linkedin_url']['rich_text'] else "",
                role=props['role']['rich_text'][0]['text']['content'] if props['role']['rich_text'] else ""
            )
            executives.append(executive)

        return executives
    
executivesDatabase = ExecutivesDatabase(API_KEY, EXECUTIVES_DATABASE_ID)
