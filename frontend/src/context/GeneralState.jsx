import { useReducer, useRef } from "react";
import GeneralContext from "./GeneralContext";
import GeneralReducer from "./GeneralReducer";
import config from "../config";
import { fallbackSponsors, universityPartner } from "../content";

// Each resource is { status: "idle" | "loading" | "ready" | "error", data }
const initial = {
  company: { status: "idle", data: null },
  linkedInPosts: { status: "idle", data: [] },
  teamMembers: { status: "idle", data: [] },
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

  const fetchCompany = () =>
    load("company", () => getJson(config.API_URL + "/linkedin/linkedin_company"));

  const fetchLinkedInPosts = () =>
    load("linkedInPosts", () => getJson(config.API_URL + "/linkedin/linkedin_posts"));

  const fetchTeamMembers = () =>
    load("teamMembers", () => getJson(config.API_URL + "/our_team"));

  const fetchSponsors = () =>
    load("sponsors", async () => {
      let list;
      try {
        list = await getJson(config.API_URL + "/sponsors");
      } catch {
        list = fallbackSponsors;
      }
      return [...list.filter((s) => s.rank !== "Partner"), universityPartner];
    });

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
        fetchCompany,
        fetchLinkedInPosts,
        fetchTeamMembers,
        fetchSponsors,
        fetchInstagram,
      }}
    >
      {props.children}
    </GeneralContext.Provider>
  );
};

export default GeneralState;
