import { useState } from "react";
import { Link } from "react-router-dom";

// Percentages within the artwork keep the effects and interactive areas aligned at every width.
const stars = [
  [54, 11],
  [58, 19],
  [63, 8],
  [67, 18],
  [73.3, 7],
  [76, 14],
  [83, 2.1],
  [87, 16],
];

export function Workspace() {
  const [hearts, setHearts] = useState(0);
  return (
    <div className="workspace">
      <img className="workspace-dusk" src="/art/dusk.webp" alt="" />
      <img className="workspace-day" src="/art/day.webp" alt="" />
      <div aria-hidden="true" className="sky">
        {stars.map(([x, y], i) => (
          <i
            className="star"
            key={x}
            style={{ left: x + "%", top: y + "%", animationDelay: -i * 0.7 + "s" }}
          />
        ))}
        <i className="beacon" />
        <i className="meteor" />
      </div>
      <Link to="/blog" className="desk-link books" aria-label="Read the blog" />
      <Link to="/#latest-blog" className="desk-link monitor" aria-label="Latest writing" />
      <button className="cat" type="button" aria-label="Pet the cat" onClick={() => setHearts((n) => n + 1)}>
        <svg viewBox="0 0 11 10" width="24" className="cat-hint" aria-hidden="true">
          <path
            fill="currentColor"
            d="M1 0h3v1h1v1h1V1h1V0h3v1h1v4h-1v1H9v1H8v1H7v1H6v1H5V9H4V8H3V7H2V6H1V5H0V1h1z"
          />
          <path fill="#fff" d="M2 1h2v1H2zm-1 1h1v2H1z" />
        </svg>
        {hearts > 0 && (
          <span className="pet-hearts" key={hearts} aria-hidden="true">
            ♥ ♥ ♥
          </span>
        )}
      </button>
    </div>
  );
}
