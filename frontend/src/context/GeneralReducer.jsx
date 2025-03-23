const GeneralReducer = (state, action) => {
  switch (action.type) {
    case "SET_LINKEDINCOMPANY":
      return {
        ...state,
        company: action.payload,
      };

    case "SET_LINKEDINPOSTS":
      return {
        ...state,
        linkedInPosts: action.payload,
      };

    case "SET_TEAMMEMBERS":
      return {
        ...state,
        teamMembers: action.payload,
      };

    case "SET_EXECUTIVES":
      return {
        ...state,
        executives: action.payload,
      };

    case "SET_SPONSORS":
      return {
        ...state,
        sponsors: action.payload,
      };

    default:
      return state;
  }
};

export default GeneralReducer;
