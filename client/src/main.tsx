import { createRoot } from "react-dom/client";
import App from "./App";
import { registerServiceWorker } from "./components/GuestTools";
import "./index.css";
import "./guide.css";

createRoot(document.getElementById("root")!).render(<App />);
registerServiceWorker();
