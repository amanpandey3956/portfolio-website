import { useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

export const ScrollToTop = () => {
  const location = useLocation();
  const previous = useRef<string>();

  useLayoutEffect(() => {
    const samePage = previous.current === location.pathname;
    previous.current = location.pathname;
    const target = document.getElementById(location.hash.slice(1));
    const behavior =
      samePage && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "instant";
    if (target) target.scrollIntoView({ behavior });
    else window.scrollTo({ top: 0, behavior });
  }, [location]);

  return null;
};
