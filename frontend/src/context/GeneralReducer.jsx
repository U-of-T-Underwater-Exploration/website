const GeneralReducer = (state, action) => {
  const { key } = action;
  switch (action.type) {
    case "LOADING":
      return { ...state, [key]: { ...state[key], status: "loading" } };
    case "READY":
      return { ...state, [key]: { status: "ready", data: action.data } };
    case "ERROR":
      return { ...state, [key]: { ...state[key], status: "error" } };
    default:
      return state;
  }
};

export default GeneralReducer;
