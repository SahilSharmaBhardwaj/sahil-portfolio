import { createRoot } from "react-dom/client";
import App from "./App";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error('Missing root element. Add <div id="root"></div> to index.html.');
}

createRoot(rootElement).render(<App />);
