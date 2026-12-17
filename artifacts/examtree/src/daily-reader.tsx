import { lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./lib/install-safe-storage";
import "./index.css";

const Feed = lazy(() => import("./pages/current-affairs"));
const Article = lazy(() => import("./pages/public-article"));
const [, id, story] = location.pathname.match(/^\/current-affairs\/article\/([\w-]+)(?:\/([a-f0-9]{8}))?\/?$/) ?? [];

createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={new QueryClient()}>
    <Suspense fallback={<p role="status">Loading current affairs…</p>}>
      {id ? <Article id={id} storyKey={story} /> : <Feed publicReader />}
    </Suspense>
  </QueryClientProvider>
);
