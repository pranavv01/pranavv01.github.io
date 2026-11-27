"use client";

import { KeyboardEvent, useRef, useState } from "react";
import { MapPin } from "lucide-react";
import { experience } from "@/data/portfolio";

export function ExperienceTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKey(event: KeyboardEvent<HTMLDivElement>) {
    const dir = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : event.key === "ArrowUp" || event.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    event.preventDefault();
    const next = (active + dir + experience.length) % experience.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  const job = experience[active];

  return (
    <div className="exp-tabs">
      <div className="exp-list" role="tablist" aria-label="Roles" aria-orientation="vertical" onKeyDown={onKey}>
        {experience.map((e, i) => (
          <button
            key={e.role}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            id={`exp-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`exp-panel-${i}`}
            tabIndex={active === i ? 0 : -1}
            className={active === i ? "is-on" : undefined}
            onClick={() => setActive(i)}
          >
            <span className="exp-period">{e.period}</span>
            <span className="exp-role">{e.role}</span>
            <span className="exp-org">CSIR-CSIO</span>
          </button>
        ))}
      </div>

      <div
        className="exp-panel"
        role="tabpanel"
        id={`exp-panel-${active}`}
        aria-labelledby={`exp-tab-${active}`}
        key={active}
      >
        <h3>
          {job.role} <span>@ {job.org}</span>
        </h3>
        <p className="exp-place">
          <MapPin size={15} aria-hidden="true" /> {job.place} · {job.period}
        </p>
        <ul>
          {job.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <div className="tag-row">
          {job.stack.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
