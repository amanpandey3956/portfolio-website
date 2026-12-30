import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { ThemeProvider } from "next-themes";
import { MotionConfig } from "framer-motion";
import { ScrollToTop } from "@/components/ScrollToTop";
import Index from "./pages/Index";
import Experience from "./pages/Experience";
import Blog from "./pages/Blog";
import NotFound from "./pages/NotFound";

// Keep the Markdown renderer and syntax highlighter off the landing page.
const BlogPost = lazy(() => import("./pages/BlogPost"));

const App = () => (
  <HelmetProvider>
    <ThemeProvider attribute="class" storageKey="portfolio-theme" defaultTheme="dark" enableSystem={false}>
      <MotionConfig reducedMotion="user">
        <Toaster />
        <BrowserRouter>
          <ScrollToTop />
          <Suspense
            fallback={
              <div role="status" className="grid min-h-screen place-items-center font-mono">
                Loading article…
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/experience" element={<Experience />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </MotionConfig>
    </ThemeProvider>
  </HelmetProvider>
);

export default App;
