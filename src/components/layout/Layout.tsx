import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { FloatingHireMeButton } from "./FloatingHireMeButton";
import { Footer } from "./Footer";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="site-layout min-h-screen flex flex-col">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <FloatingHireMeButton />
    </div>
  );
}
