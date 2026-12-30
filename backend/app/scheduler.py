from apscheduler.schedulers.background import BackgroundScheduler
import time
from app.notion_db.linkedin import linkedInPostDatabase
from linkedin_api import Linkedin
from app.secrets_ import LINKEDIN_EMAIL, LINKEDIN_PASSWORD, LINKEDIN_COMPANY_NAME, ENABLE_LINKEDIN_SYNC
from app.models import LinkedInPost


_linkedin = None


def get_linkedin():
    """Log in to LinkedIn on first use. LinkedIn often challenges logins from cloud
    servers; when that happens the sync is skipped and the rest of the API keeps working."""
    global _linkedin
    if _linkedin is None:
        _linkedin = Linkedin(LINKEDIN_EMAIL, LINKEDIN_PASSWORD)
    return _linkedin

# Define the function to execute periodically - Updates notion db with most recent linkedin posts
def my_task():
    # get current posts from notion
    prev_posts = linkedInPostDatabase.list_posts()

    # Retrieve posts and reposts in order of most recent
    linkedin_posts = get_linkedin().get_company_updates(LINKEDIN_COMPANY_NAME)
    new_posts = []
    for post in linkedin_posts:
        new_posts.append(LinkedInPost(
            permalink=post['permalink'],
            name=post['value']['com.linkedin.voyager.feed.render.UpdateV2']['actor']['name']['text'], 
            content=post['value']['com.linkedin.voyager.feed.render.UpdateV2']['commentary']['text']['text'][:2000], # limit len 2000
            post_date=post['value']['com.linkedin.voyager.feed.render.UpdateV2']['actor']['subDescription']['accessibilityText'],
            engagement_count=post['value']['com.linkedin.voyager.feed.render.UpdateV2']['socialDetail']['totalSocialActivityCounts']['numLikes']
        ))

    # remove posts that are not exact in new_posts
    for post in prev_posts:
        if post not in new_posts:
            linkedInPostDatabase.delete_post(post.permalink)

    # add posts that are not exact in database
    for post in new_posts:
        if post not in prev_posts:
            linkedInPostDatabase.create_post(post)

def safe_task():
    try:
        my_task()
    except Exception as e:
        print("LinkedIn sync failed:", repr(e))


# Initialize and configure the scheduler
def start_scheduler():
    scheduler = BackgroundScheduler()
    if ENABLE_LINKEDIN_SYNC and LINKEDIN_EMAIL and LINKEDIN_PASSWORD:
        scheduler.add_job(safe_task, 'interval', hours=1)  # Schedule the task every hour
    scheduler.start()
    return scheduler
