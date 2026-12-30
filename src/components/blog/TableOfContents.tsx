import { useState, useEffect, useRef } from "react";
import { List } from "lucide-react";

export function TableOfContents() {
  const [headings, setHeadings] = useState<HTMLElement[]>([]);
  const [active, setActive] = useState("");
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    // Read the rendered IDs so headings with code, punctuation, or duplicate names work.
    const items = Array.from(document.querySelectorAll<HTMLElement>(".post-content :is(h2,h3,h4)[id]"));
    setHeadings(items);
    const update = () => {
      const threshold = (document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 0) + 28;
      const focused = items.filter((item) => item.getBoundingClientRect().top <= threshold).pop();
      setActive(focused?.id ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const current = list.current?.querySelector<HTMLElement>("[aria-current]");
    if (!current || !list.current) return;
    const bounds = list.current.getBoundingClientRect();
    const item = current.getBoundingClientRect();
    if (item.bottom > bounds.bottom || item.top < bounds.top) {
      list.current.scrollTop += item.top - bounds.top - bounds.height / 2;
    }
  }, [active]);

  if (!headings.length) return null;

  return (
    <nav aria-label="Table of contents" className="glass rounded-xl p-5">
      <div className="flex items-center gap-2 mb-4 font-semibold">
        <List size={18} /> On this page
      </div>
      <ul tabIndex={0} ref={list} className="space-y-2 text-sm max-h-[65vh] overflow-y-auto pr-2">
        {headings.map((node) => (
          <li key={node.id} style={{ paddingLeft: (Number(node.tagName.slice(1)) - 2) * 10 }}>
            <a
              href={`#${node.id}`}
              aria-current={active === node.id ? "location" : undefined}
              className="block py-1 text-muted-foreground hover:text-foreground aria-[current]:text-primary"
            >
              {node.textContent}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
