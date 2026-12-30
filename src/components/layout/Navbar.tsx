import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const links = [
  { name: "Home", path: "/" },
  { name: "Experience", path: "/experience" },
  { name: "Blog", path: "/blog" },
];

export function Brand() {
  return (
    <Link to="/" aria-label="Aman Pandey home" className="brand">
      <img
        src="/projects/myimg.webp"
        alt=""
        width={44}
        height={44}
        className="size-11 rounded-full object-cover"
      />
      <span className="font-display text-lg font-bold text-foreground">Aman Pandey</span>
    </Link>
  );
}

export function Navbar() {
  const [isOpen, setOpen] = useState(false);
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(window.scrollY > 30);

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 30);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  const active = pathname.startsWith("/blog/") ? "/blog" : pathname;
  const navItems = links.map(({ name, path }) => (
    <Link
      key={path}
      to={path}
      aria-current={active === path ? "page" : undefined}
      onClick={() => setOpen(false)}
    >
      {name}
    </Link>
  ));
  return (
    <header className={`site-header ${scrolled || pathname !== "/" ? "solid" : ""}`}>
      <div className="shell navbar">
        <Brand />
        <nav aria-label="Main" className="nav-links">
          {navItems}
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <Link className="talk-link" to="/#contact">
            Let’s talk <ArrowUpRight size={17} />
          </Link>
          <Dialog open={isOpen} onOpenChange={setOpen}>
            <DialogTrigger className="menu-trigger" aria-label="Open menu">
              <Menu size={23} />
            </DialogTrigger>
            <DialogContent className="w-[90%] rounded-2xl" aria-describedby={undefined}>
              <DialogTitle className="text-sm font-mono text-primary">Menu</DialogTitle>
              <nav aria-label="Mobile" className="mobile-nav">
                {navItems}
                <Link to="/#contact" onClick={() => setOpen(false)}>
                  Let’s talk <ArrowUpRight />
                </Link>
              </nav>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}
