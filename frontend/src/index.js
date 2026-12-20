import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import GeneralState from "./context/GeneralState";

import "@fontsource/saira-condensed/500.css";
import "@fontsource/saira-condensed/600.css";
import "@fontsource/saira-condensed/700.css";
import "@fontsource/atkinson-hyperlegible/400.css";
import "@fontsource/atkinson-hyperlegible/700.css";
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <GeneralState>
      <App />
    </GeneralState>
  </React.StrictMode>
);
