import { useReducer, useRef } from "react";
import GeneralContext from "./GeneralContext";
import GeneralReducer from "./GeneralReducer";
import config from "../config";
import { fallbackSponsors, universityPartner } from "../content";

// Each resource is { status: "idle" | "loading" | "ready" | "error", data }
const initial = {
  sponsors: { status: "idle", data: [] },
  instagram: { status: "idle", data: [] },
};

const getJson = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
};

const GeneralState = (props) => {
  const [state, dispatch] = useReducer(GeneralReducer, initial);
  const started = useRef({});

  // Fetch once per session; failures are stored, never thrown, so the page keeps rendering.
  const load = async (key, fn) => {
    if (started.current[key]) return;
    started.current[key] = true;
    dispatch({ type: "LOADING", key });
    try {
      dispatch({ type: "READY", key, data: await fn() });
    } catch (e) {
      console.warn(`[UTUX] Could not load ${key}:`, e.message);
      dispatch({ type: "ERROR", key });
    }
  };

  // Sponsors are edited in content.js (no backend needed)
  const fetchSponsors = () =>
    load("sponsors", async () => [...fallbackSponsors, universityPartner]);

  const fetchInstagram = () =>
    load("instagram", async () => {
      if (!config.INSTAGRAM_BEHOLD_FEED_ID) throw new Error("no Behold feed configured");
      const json = await getJson(`https://feeds.behold.so/${config.INSTAGRAM_BEHOLD_FEED_ID}`);
      const posts = Array.isArray(json) ? json : json.posts || [];
      return posts.map((p) => ({
        id: p.id,
        url: p.permalink,
        image:
          p.sizes?.medium?.mediaUrl ||
          (p.mediaType === "VIDEO" ? p.thumbnailUrl : p.mediaUrl),
        caption: p.prunedCaption || p.caption || "",
        isVideo: p.mediaType === "VIDEO",
      }));
    });

  return (
    <GeneralContext.Provider
      value={{
        ...state,
        fetchSponsors,
        fetchInstagram,
      }}
    >
      {props.children}
    </GeneralContext.Provider>
  );
};

export default GeneralState;
