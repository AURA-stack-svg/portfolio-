import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "./styles/transition.css";
import "./galekto.css"; // shared CRT/preloader styles — used by every page

createRoot(document.getElementById("root")!).render(<App />);
