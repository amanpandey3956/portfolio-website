import { useState } from "react";
import {
  SiReact,
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiKubernetes,
  SiGo,
  SiPrometheus,
  SiGrafana,
  SiGithubactions,
  SiLinux,
  SiRedux,
  SiDocker,
  SiAmazonwebservices,
  SiTerraform,
  SiOpentelemetry,
  SiPostgresql,
  SiHelm,
  SiArgo,
} from "react-icons/si";
import { FiHexagon } from "react-icons/fi";
import type { IconType } from "react-icons";

const categories: { title: string; tools: [string, IconType][] }[] = [
  {
    title: "Cloud & DevOps",
    tools: [
      ["Kubernetes", SiKubernetes],
      ["Go", SiGo],
      ["Docker", SiDocker],
      ["AWS", SiAmazonwebservices],
      ["Terraform", SiTerraform],
      ["GitHub Actions", SiGithubactions],
      ["Linux", SiLinux],
      ["PostgreSQL", SiPostgresql],
      ["Helm", SiHelm],
      ["Argo CD", SiArgo],
    ],
  },
  {
    title: "Observability",
    tools: [
      ["Prometheus", SiPrometheus],
      ["Grafana", SiGrafana],
      ["Loki", SiGrafana],
      ["Thanos", FiHexagon],
      ["OpenTelemetry", SiOpentelemetry],
    ],
  },
  {
    title: "Development",
    tools: [
      ["React", SiReact],
      ["TypeScript", SiTypescript],
      ["Next.js", SiNextdotjs],
      ["Tailwind CSS", SiTailwindcss],
      ["Redux", SiRedux],
    ],
  },
];

export function TechStackSection() {
  const [selected, setSelected] = useState(0);
  return (
    <section className="shell portfolio-section stack-section" id="tech-stack">
      <div>
        <h2>
          Tech stack<span>.</span>
        </h2>
        <div className="stack-categories" role="group" aria-label="Technology categories">
          {categories.map(({ title }, index) => (
            <button
              type="button"
              onClick={() => setSelected(index)}
              key={title}
              aria-pressed={selected === index}
            >
              <span aria-hidden="true">&gt;</span> {title}
            </button>
          ))}
        </div>
      </div>
      <ul className="tech-list" aria-live="polite" key={selected}>
        {categories[selected].tools.map(([name, Icon]) => (
          <li key={name}>
            <Icon size={30} aria-hidden="true" />
            {name}
          </li>
        ))}
      </ul>
    </section>
  );
}
