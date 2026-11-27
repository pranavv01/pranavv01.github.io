"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, GitFork, Search, Star } from "lucide-react";
import { hiddenRepos, profile } from "@/data/portfolio";

type Repo = {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  html_url: string;
  fork: boolean;
};

// Public repositories only. Used until (or if) the live GitHub API responds.
const snapshot: Repo[] = [
  ["Advanced-Data-Engineering-and-Pipeline-Lab", null, null, "2026-09-18"],
  ["Employee_Registration", null, "Java", "2026-06-21"],
  ["blogpost-backend", "A RESTful Blog Post API built using Spring Boot and MySQL. Supports creating, updating, deleting, and searching blog posts with category and comment management.", "Java", "2026-06-12"],
  ["ML-Algorithms", null, "Python", "2026-05-30"],
  ["Reading-Assistance-App", null, "Java", "2026-05-24"],
  ["Data-Structures-and-Algorithms", null, "Java", "2026-05-15"],
  ["Samachar", null, "Java", "2026-04-05"],
  ["Energy-Monitoring", null, null, "2026-03-25"],
  ["FactoryOps_Mobile", null, "C++", "2025-12-26"],
  ["ecommerce-website", null, null, "2025-06-09"],
].map(([name, description, language, pushed]) => ({
  name: name as string,
  description: description as string | null,
  language: language as string | null,
  stargazers_count: 0,
  forks_count: 0,
  pushed_at: `${pushed}T00:00:00Z`,
  html_url: `${profile.github}/${name}`,
  fork: false,
}));

// Descriptions for repos whose GitHub description is empty (taken from their READMEs).
const repoNotes: Record<string, string> = {
  Employee_Registration: "Spring Boot REST API for CRUD operations on employee records, backed by PostgreSQL.",
  "Reading-Assistance-App": "Divyanayan: Android app that captures text with CameraX, runs ML Kit or Tesseract OCR and reads it aloud.",
};

const langColor: Record<string, string> = {
  Java: "#e76f00",
  Python: "#3776ab",
  TypeScript: "#3178c6",
  JavaScript: "#e9c93a",
  "C#": "#9b4f96",
  Dart: "#0175c2",
  "C++": "#f34b7d",
  HTML: "#e34c26",
};

function pretty(name: string) {
  return name.replace(/[-_]+/g, " ").replace(/\s+$/, "").trim();
}

function ago(iso: string) {
  const days = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 86400000));
  if (days < 1) return "today";
  if (days < 31) return `${days}d ago`;
  const months = Math.round(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.round(months / 12)}y ago`;
}

export function GithubRepos() {
  const [repos, setRepos] = useState<Repo[]>(snapshot);
  const [live, setLive] = useState(false);
  const [lang, setLang] = useState("All");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://api.github.com/users/${profile.githubUser}/repos?per_page=100&sort=pushed`, {
      signal: controller.signal,
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data: Repo[]) => {
        if (Array.isArray(data) && data.length) {
          setRepos(data);
          setLive(true);
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const list = useMemo(
    () =>
      repos
        .filter((r) => !r.fork && !hiddenRepos.includes(r.name))
        .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at)),
    [repos],
  );

  const languages = useMemo(() => {
    const counts = new Map<string, number>();
    list.forEach((r) => {
      const l = r.language ?? "Other";
      counts.set(l, (counts.get(l) ?? 0) + 1);
    });
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [list]);

  const filtered = list.filter((r) => {
    const l = r.language ?? "Other";
    const q = query.trim().toLowerCase();
    return (
      (lang === "All" || l === lang) &&
      (!q || r.name.toLowerCase().includes(q) || (r.description || repoNotes[r.name] || "").toLowerCase().includes(q))
    );
  });
  const shown = showAll ? filtered : filtered.slice(0, 9);

  return (
    <div className="gh">
      <div className="gh-toolbar">
        <label className="gh-search">
          <Search size={16} aria-hidden="true" />
          <span className="sr-only">Search repositories</span>
          <input
            type="search"
            placeholder="Search repositories"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <div className="filter-bar" role="toolbar" aria-label="Filter repositories by language">
          {[["All", list.length] as const, ...languages].map(([l, n]) => (
            <button
              key={l}
              type="button"
              className={`filter ${lang === l ? "is-on" : ""}`}
              aria-pressed={lang === l}
              onClick={() => setLang(l)}
            >
              {l !== "All" && <i className="lang-dot" style={{ background: langColor[l] ?? "var(--muted)" }} />}
              {l} <small>{n}</small>
            </button>
          ))}
        </div>
      </div>

      <p className="gh-status" aria-live="polite">
        <span className={`status-dot ${live ? "" : "is-idle"}`} aria-hidden="true" />
        {live ? "Live from GitHub" : "Showing a saved snapshot of GitHub"} · {filtered.length} repositories
      </p>

      <div className="repo-grid">
        {shown.map((r) => (
          <a key={r.name} className="repo-card" href={r.html_url} target="_blank" rel="noreferrer">
            <div className="repo-head">
              <h3>{pretty(r.name)}</h3>
              <ArrowUpRight size={16} aria-hidden="true" />
            </div>
            <p>{r.description || repoNotes[r.name] || "Source code on GitHub."}</p>
            <div className="repo-foot">
              {r.language && (
                <span>
                  <i className="lang-dot" style={{ background: langColor[r.language] ?? "var(--muted)" }} />
                  {r.language}
                </span>
              )}
              {r.stargazers_count > 0 && (
                <span><Star size={13} aria-hidden="true" /> {r.stargazers_count}</span>
              )}
              {r.forks_count > 0 && (
                <span><GitFork size={13} aria-hidden="true" /> {r.forks_count}</span>
              )}
              <span className="repo-updated">updated {ago(r.pushed_at)}</span>
            </div>
          </a>
        ))}
      </div>

      <div className="gh-more">
        {filtered.length > 9 && (
          <button type="button" className="ghost-button" onClick={() => setShowAll((v) => !v)}>
            {showAll ? "Show fewer" : `Show all ${filtered.length}`}
          </button>
        )}
        <a className="button button-primary" href={profile.github} target="_blank" rel="noreferrer">
          Open github.com/{profile.githubUser} <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
