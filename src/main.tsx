import "@fontsource-variable/geist";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/geist-mono";
import "@fontsource/jersey-10/latin.css";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "./portfolio.css";

createRoot(document.getElementById("root")!).render(<App />);
