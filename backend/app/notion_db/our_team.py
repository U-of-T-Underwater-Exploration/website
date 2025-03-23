from notion_client import Client
from app.secrets_ import API_KEY, OUR_TEAM_DATABASE_ID
from app.models import TeamMember

class OurTeamDatabase:
    def __init__(self, token: str, database_id: str):
        self.notion = Client(auth=token)
        self.database_id = database_id

    def list_team_members(self, sort_by="role", direction="ascending"):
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

        team_members = []
        for page in response['results']:
            props = page['properties']
            team_member = TeamMember(
                name=props['name']['title'][0]['text']['content'] if props['name']['title'] else "",
                picture_url=props['picture_url']['rich_text'][0]['text']['content'] if props['picture_url']['rich_text'] else "",
                linkedin_url=props['linkedin_url']['rich_text'][0]['text']['content'] if props['linkedin_url']['rich_text'] else "",
                role=props['role']['rich_text'][0]['text']['content'] if props['role']['rich_text'] else ""
            )
            team_members.append(team_member)

        return team_members
    
ourTeamDatabase = OurTeamDatabase(API_KEY, OUR_TEAM_DATABASE_ID)
