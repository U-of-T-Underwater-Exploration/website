import { useReducer } from "react";
import GeneralContext from "./GeneralContext";
import GeneralReducer from "./GeneralReducer";
import uoftLogo from "../assets/uoft.png";
import config from "../config";

const GeneralState = (props) => {
  const [state, dispatch] = useReducer(GeneralReducer, {
    company: null,
    linkedInPosts: null,
    teamMembers: null,
    executives: null,
    sponsors: null,
  });

  const fetchCompany = async () => {
    if (state?.company) return;

    const response = await fetch(config.API_URL + "/linkedin/linkedin_company");

    if (!response.ok) {
      throw new Error("Failed to fetch linked in company");
    }

    const data = await response.json();

    dispatch({
      type: "SET_LINKEDINCOMPANY",
      payload: data,
    });
  };
  const fetchLinkedInPosts = async () => {
    if (state?.linkedInPosts?.length) return;

    const response = await fetch(config.API_URL + "/linkedin/linkedin_posts");

    if (!response.ok) {
      throw new Error("Failed to fetch linked in posts");
    }

    const data = await response.json();

    dispatch({
      type: "SET_LINKEDINPOSTS",
      payload: data,
    });
  };
  const fetchTeamMembers = async () => {
    if (state?.teamMembers?.length) return;

    const response = await fetch(config.API_URL + "/our_team");

    if (!response.ok) {
      throw new Error("Failed to fetch team members");
    }

    const data = await response.json();

    dispatch({
      type: "SET_TEAMMEMBERS",
      payload: data,
    });
  };

  const fetchExecutives = async () => {
    if (state?.executives?.length) return;

    const response = await fetch(config.API_URL + "/executives");

    if (!response.ok) {
      throw new Error("Failed to fetch team members");
    }

    const data = await response.json();

    dispatch({
      type: "SET_EXECUTIVES",
      payload: data,
    });
  };
  const fetchSponsors = async () => {
    if (state?.sponsors?.length) return;

    const response = await fetch(config.API_URL + "/sponsors");

    if (!response.ok) {
      throw new Error("Failed to fetch sponsors");
    }
    const data = await response.json();

    data.push({ name: "University of Toronto", logo_url: uoftLogo });

    dispatch({
      type: "SET_SPONSORS",
      payload: data,
    });
  };

  return (
    <GeneralContext.Provider
      value={{
        ...state,
        fetchCompany,
        fetchLinkedInPosts,
        fetchExecutives,
        fetchTeamMembers,
        fetchSponsors,
      }}
    >
      {props.children}
    </GeneralContext.Provider>
  );
};

export default GeneralState;
