import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./styles/index.css";
import { StoreProvider } from "./context/StoreContext";
import App from "./App";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <StoreProvider>
            <App />
        </StoreProvider>
    </StrictMode>,
);
