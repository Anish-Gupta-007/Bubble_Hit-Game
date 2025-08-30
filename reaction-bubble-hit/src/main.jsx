import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import reactDom from "react-dom";

// const root = createRoot(document.getElementById("root"));
// root.render(<App />);
reactDom.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
