import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { useContext } from "react";
import ThemeProvider from "./Context/ThemeContext.jsx";
import UserProvider from "./Context/UserContext";
import SearchProvider from "./Context/SearchContext";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <UserProvider>
      <ThemeProvider>
        <SearchProvider>
        <App />
        </SearchProvider>
      </ThemeProvider>
    </UserProvider>
  </StrictMode>,
);
