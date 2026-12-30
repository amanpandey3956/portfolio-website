import { ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";
import { Brand } from "./Navbar";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="shell site-footer">
        <Brand />
        <span>© {new Date().getFullYear()} Aman Pandey</span>
        <div className="flex items-center gap-6">
          <Link to="/#contact">Contact</Link>
          <button
            className="inline-flex items-center gap-2"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
              })
            }
          >
            Back to top <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
