"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, ChevronDown, Code2, X } from "lucide-react";
import {
  projects,
  skillGroups,
  type ProjectCategory,
} from "@/data/portfolio";
import { ProjectVisual } from "./project-visual";

const categories: ("All" | ProjectCategory)[] = ["All", "AI / ML", "Backend", "Mobile", "Research"];

// Skills on the resume that map onto project tags under a different label.
const skillAlias: Record<string, string[]> = {
  "Android (Java)": ["Android", "Android (Java)", "Android SDK"],
  "Firebase Auth": ["Firebase Auth", "Firebase"],
  NILM: ["NILM"],
  LLMs: ["LLMs", "Llama 3"],
};

function matches(tags: string[], skill: string) {
  const keys = skillAlias[skill] ?? [skill];
  return tags.some((t) => keys.includes(t));
}

export function SkillsPanel({
  selected,
  onSelect,
}: {
  selected: string | null;
  onSelect: (skill: string | null) => void;
}) {
  return (
    <div className="skill-groups">
      {skillGroups.map((group) => (
        <div className="skill-group" key={group.title}>
          <h3>{group.title}</h3>
          <div className="chip-row">
            {group.items.map((skill) => {
              const used = projects.some((p) => matches(p.tags, skill));
              return (
                <button
                  key={skill}
                  type="button"
                  className={`chip ${selected === skill ? "is-on" : ""} ${used ? "is-linked" : ""}`}
                  aria-pressed={selected === skill}
                  onClick={() => onSelect(selected === skill ? null : skill)}
                  title={used ? `Show projects using ${skill}` : skill}
                >
                  {skill}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export function WorkExplorer() {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [skill, setSkill] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>("energy");

  const visible = useMemo(
    () =>
      projects.filter(
        (p) =>
          (category === "All" || p.category.includes(category)) &&
          (!skill || matches(p.tags, skill)),
      ),
    [category, skill],
  );

  return (
    <div className="work-explorer">
      <details className="skill-drawer" open>
        <summary>
          <span>Filter by skill</span>
          <small>Pick a skill to see where I&apos;ve used it</small>
          <ChevronDown size={18} aria-hidden="true" />
        </summary>
        <SkillsPanel selected={skill} onSelect={setSkill} />
      </details>

      <div className="filter-bar" role="toolbar" aria-label="Filter projects by category">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            className={`filter ${category === c ? "is-on" : ""}`}
            aria-pressed={category === c}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
        {skill && (
          <button type="button" className="filter filter-skill" onClick={() => setSkill(null)}>
            {skill} <X size={14} aria-label="Clear skill filter" />
          </button>
        )}
        <span className="filter-count" aria-live="polite">
          {visible.length} of {projects.length}
        </span>
      </div>

      <div className="project-grid">
        {visible.map((p) => {
          const isOpen = open === p.id;
          return (
            <article key={p.id} className={`project-card ${isOpen ? "is-open" : ""}`}>
              <ProjectVisual kind={p.visual} />
              <div className="project-body">
                <div className="project-meta">
                  <span>{p.category.join(" · ")}</span>
                  {p.period && <span>{p.period}</span>}
                </div>
                <h3>{p.title}</h3>
                <p>{p.blurb}</p>
                <div className="tag-row">
                  {p.tags.map((t) => (
                    <span key={t} className={skill && matches([t], skill) ? "is-hit" : undefined}>
                      {t}
                    </span>
                  ))}
                </div>
                <div id={`details-${p.id}`} className="project-details" hidden={!isOpen}>
                  <ul>
                    {p.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
                <div className="project-actions">
                  <button
                    type="button"
                    className="ghost-button"
                    aria-expanded={isOpen}
                    aria-controls={`details-${p.id}`}
                    onClick={() => setOpen(isOpen ? null : p.id)}
                  >
                    {isOpen ? "Hide details" : "How it works"}
                    <ChevronDown size={16} className="chev" aria-hidden="true" />
                  </button>
                  {p.repo && (
                    <a className="repo-link" href={p.repo} target="_blank" rel="noreferrer">
                      <Code2 size={16} aria-hidden="true" /> Code <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
        {visible.length === 0 && (
          <p className="empty-state">
            No featured project uses that combination yet.{" "}
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setSkill(null);
              }}
            >
              Reset filters
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
