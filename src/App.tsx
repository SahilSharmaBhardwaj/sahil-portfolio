import { useEffect } from "react";
import portfolioMarkup from "./portfolio-markup.html?raw";
import portfolioRuntime from "./portfolio-runtime.js?raw";
import "./portfolio.css";

declare global {
  interface Window {
    __sahilPortfolioRuntimeStarted?: boolean;
  }
}

export default function App() {
  useEffect(() => {
    if (window.__sahilPortfolioRuntimeStarted) return;

    window.__sahilPortfolioRuntimeStarted = true;
    const script = document.createElement("script");
    script.textContent = portfolioRuntime;
    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return (
    <div
      className="portfolio-react-root"
      dangerouslySetInnerHTML={{ __html: portfolioMarkup }}
    />
  );
}
