import React from "react";
import ReactDOM from "react-dom/client";
import "./PostCSS.css";
import "mapbox-gl/dist/mapbox-gl.css";
import App from "./App.jsx";
import { ApolloProvider } from "@apollo/client";
import { client } from "./api/client";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ApolloProvider client={client}>
      <App />
    </ApolloProvider>
  </React.StrictMode>
);
