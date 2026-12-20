# UTUX website — frontend

React (Create React App) + Tailwind.

## Run locally

```bash
npm install
npm start        # http://localhost:3000
```

The site works without the backend: if the API is unreachable, sponsors fall back to the
logos in `src/assets/sponsors`, team leads show placeholders, and the social sections show
"follow us" links instead of posts.

## Where to edit things

| What | Where |
| --- | --- |
| All page copy (headlines, paragraphs, divisions, goals, sponsorship tiers) | `src/content.js` |
| Current Gull Lake phase | `gullLake.currentPhase` in `src/content.js` |
| Photos | `src/assets/photos/`, then reference them in `src/content.js` |
| Missing photos | any `image: null` in `src/content.js` shows a "Photo coming soon" placeholder |
| Backend URL, Instagram feed, social links, email | `src/config.js` |
| Colours and fonts | `tailwind.config.js` |
| Newsletter issues | `newsletters` in `src/content.js`, PDFs in `public/newsletters/` |

## Instagram feed

Instagram's API requires a Meta developer app, so the site reads the feed through
[Behold](https://behold.so) (free tier):

1. Sign up, connect the @utuxuoft account and create a **JSON** feed.
2. Paste the feed ID into `INSTAGRAM_BEHOLD_FEED_ID` in `src/config.js`.

The latest six posts then appear on the home page in the site's own design.

## LinkedIn feed

LinkedIn posts come from the backend (`/linkedin/linkedin_posts`), which syncs them into Notion.

## Publishing a new newsletter

1. Export the newsletter as a PDF and keep it under about 10 MB (in Canva: Download → PDF Standard,
   or compress it with a free tool such as Adobe's online compressor). The Fall 2026 issue was
   80 MB straight from the editor and 1.8 MB after compressing, with no visible difference.
2. Put the file in `public/newsletters/`, for example `utux-newsletter-winter-2027.pdf`.
3. Optional: save an image of page 1 into `src/assets/photos/` and import it at the top of
   `src/content.js` to use as the cover on the home page.
4. Add an entry at the **top** of the `newsletters` list in `src/content.js`:

   ```js
   {
     id: "winter-2027",
     title: "Winter 2027",
     file: "/newsletters/utux-newsletter-winter-2027.pdf",
     cover: newsletterWinter2027, // or null
     summary: "One line on what's inside.",
   },
   ```

The newest issue appears on `/newsletter` and on the home page; older issues are listed underneath.
