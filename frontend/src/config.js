const config = {
  // Backend (FastAPI). Use "http://localhost:8000" when running the backend locally.
  API_URL: "https://utux.ca",

  // Instagram feed (@utuxuoft).
  // Instagram's API needs a Meta developer app, so the simplest route is Behold (behold.so):
  //   1. Sign up free, connect the @utuxuoft account, create a "JSON" feed.
  //   2. Paste the feed ID below. Posts then render in the site's own design.
  INSTAGRAM_BEHOLD_FEED_ID: "",
  INSTAGRAM_URL: "https://www.instagram.com/utuxuoft/",
  INSTAGRAM_HANDLE: "@utuxuoft",

  LINKEDIN_URL: "https://www.linkedin.com/company/utux/posts/?feedView=all",
  EMAIL: "contact@utux.ca",
};

export default config;
