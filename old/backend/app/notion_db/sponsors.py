from notion_client import Client
from app.secrets_ import API_KEY, SPONSORS_DATABASE_ID
from app.models import Sponsor


class SponsorsDatabase:
    def __init__(self, token: str, database_id: str):
        self.notion = Client(auth=token)
        self.database_id = database_id

    def list_sponsors(self, sort_by="name", direction="ascending"):
        """
        Retrieve all sponsors from the database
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

        sponsors = []
        for page in response['results']:
            props = page['properties']
            sponsor = Sponsor(
                name=props['name']['title'][0]['text']['content'] if props['name']['title'] else "",
                rank=props['rank']['rich_text'][0]['text']['content'] if props['rank']['rich_text'] else "",
                logo_url=props['logo_url']['rich_text'][0]['text']['content'] if props['logo_url']['rich_text'] else "",
                website=props['website']['rich_text'][0]['text']['content'] if props['website']['rich_text'] else ""
            )
            sponsors.append(sponsor)

        return sponsors
    
sponsorsDatabase = SponsorsDatabase(API_KEY, SPONSORS_DATABASE_ID)
