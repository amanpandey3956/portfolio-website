import { useState } from "react";
import { MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { ResumeModal } from "@/components/ui/ResumeModal";
import { socials } from "@/lib/profile";
import { Workspace } from "./Workspace";
import { MusicPlayer } from "./MusicPlayer";
import "./hero.css";

export function HeroSection() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <section className="hero" aria-labelledby="intro">
      <Workspace />
      <div className="shell hero-content">
        <div className="hero-copy">
          <Link to="/#contact" className="availability">
            <i />
            Available for work
          </Link>
          <h1 id="intro">
            Aman Pandey<span>.</span>
          </h1>
          <p className="hero-bio">
            <span className="role">DevOps Engineer</span>
            <span className="sr-only"> | </span>
            <span className="intro-text">
              <span className="specialties">
                Kubernetes <span>|</span> Golang <span>|</span> Observability
              </span>
              <span className="sr-only"> | </span>
              Exploring AI Infra and Cloud Native Tech
            </span>
          </p>
          <div className="hero-actions">
            <Link to="/blog" className="action action-primary">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M1 4h2V2h8v2h2V2h8v2h2v16h-8v2H9v-2H1z" />
                <path fill="var(--button-face)" d="M3 4h6v2h2v12H9v-2H3zm18 0h-6v2h-2v12h2v-2h6z" />
                <path d="M5 8h4v2H5zm0 4h4v2H5zm10-4h4v2h-4zm0 4h4v2h-4z" />
              </svg>
              Read My Blog
            </Link>
            <button className="action action-secondary" onClick={() => setResumeOpen(true)}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M3 1h12v2h2v2h2v2h2v16H3zm2 2v18h14V9h-6V3zm10 2v2h2V5z" />
                <path d="M7 11h10v2H7zm0 4h7v2H7z" />
              </svg>
              Resume
            </button>
          </div>
          <div className="hero-socials">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("https") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
              >
                <Icon size={21} strokeWidth={1.8} />
              </a>
            ))}
            <span className="location">
              <MapPin size={16} /> Maharashtra, India
            </span>
          </div>
        </div>
      </div>
      <div className="shell hero-bottom">
        <Link to="/#latest-blog" className="scroll-hint">
          <svg width="17" height="18" viewBox="0 0 17 18" fill="currentColor" aria-hidden="true">
            <path id="chevron" d="M1 1h3v2h3v2h3V3h3V1h3v3h-3v2h-3v2H7V6H4V4H1z" />
            <use href="#chevron" y="7" />
          </svg>
          Scroll to explore
        </Link>
        <MusicPlayer />
      </div>
      <ResumeModal open={resumeOpen} onOpenChange={setResumeOpen} />
    </section>
  );
}
