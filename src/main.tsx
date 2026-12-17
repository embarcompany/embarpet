import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./tailwind.css";
import "./design-system/components.css";
import "./design-system/buttons.css";
import "./features/home/home.css";
import "./features/analysis/analysis.css";
import "./features/thank-you/thank-you.css";
import "./features/destinations/destinations.css";
import "./features/about/about.css";
import "./features/modalities/modalities.css";
import "./features/pet-luxo/pet-luxo.css";
import "./features/stories/stories.css";
import "./features/stories/stories-archive.css";
import "./features/stories/story-case.css";
import "./design-system/page-background.css";
import "./design-system/site-header.css";
import "./design-system/section-width.css";
import "./design-system/type-scale.css";
import { App } from "./app/App";
import { captureAttribution } from "./lib/attribution";

captureAttribution();

const root = document.getElementById("root")!;
const app = <StrictMode><App /></StrictMode>;

if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
