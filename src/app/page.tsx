import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  BookOpen,
  Download,
  GraduationCap,
  Mail,
  MapPin,
} from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { ExperienceTabs } from "@/components/experience-tabs";
import { GithubRepos } from "@/components/github-repos";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { RevealOnScroll } from "@/components/reveal";
import { SignalCanvas } from "@/components/signal-canvas";
import { SiteNav } from "@/components/site-nav";
import { TypedRole } from "@/components/typed-role";
import { WorkExplorer } from "@/components/work-explorer";
import {
  achievements,
  education,
  profile,
  publications,
  stats,
} from "@/data/portfolio";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pranavv01.github.io";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  url: siteUrl,
  image: `${siteUrl}/pranav-anand.jpg`,
  email: `mailto:${profile.email}`,
  worksFor: {
    "@type": "Organization",
    name: "CSIR – Central Scientific Instruments Organisation",
  },
  alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
  address: { "@type": "PostalAddress", addressLocality: "Chandigarh", addressCountry: "IN" },
  sameAs: [profile.github, profile.linkedin],
};

function SectionHead({ index, kicker, title, children }: { index: string; kicker: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="section-head" data-reveal>
      <p className="kicker">
        <span>{index}</span> {kicker}
      </p>
      <h2>{title}</h2>
      {children && <p className="section-sub">{children}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteNav />
      <RevealOnScroll />

      <main id="main">
        <section id="top" className="hero" aria-labelledby="hero-title">
          <SignalCanvas />
          <div className="hero-glow" aria-hidden="true" />
          <div className="shell hero-grid">
            <div className="hero-copy">
              <p className="hero-badge">
                <span className="status-dot" aria-hidden="true" />
                Project Associate at CSIR-CSIO · open to opportunities
              </p>
              <h1 id="hero-title">
                Hi, I&apos;m <span className="grad">Pranav Anand</span>
              </h1>
              <p className="hero-role">
                <span className="prompt" aria-hidden="true">&gt;</span> <TypedRole roles={profile.roles} />
              </p>
              <p className="hero-lede">
                I build software with <b>.NET</b> and <b>Spring Boot</b>, bring <b>LLMs and RAG</b> into real
                products, and engineer <b>machine learning pipelines</b> end to end, from raw sensor data to deployed dashboards.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#work">
                  View projects <ArrowDown size={17} aria-hidden="true" />
                </a>
                <a className="button button-outline" href={profile.resume} download>
                  <Download size={17} aria-hidden="true" /> Resume
                </a>
              </div>
              <div className="hero-social">
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
                  <GithubIcon size={20} />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
                  <LinkedinIcon size={20} />
                </a>
                <a href={`mailto:${profile.email}`} aria-label="Email Pranav">
                  <Mail size={20} />
                </a>
                <span className="hero-loc">
                  <MapPin size={15} aria-hidden="true" /> {profile.location}
                </span>
              </div>
            </div>

            <div className="hero-portrait">
              <div className="portrait-ring" aria-hidden="true" />
              <Image
                src="/pranav-anand.jpg"
                alt="Portrait of Pranav Anand"
                width={340}
                height={340}
                priority
              />
              <div className="portrait-chip chip-a">LLM · RAG</div>
              <div className="portrait-chip chip-b">.NET · Spring Boot</div>
              <div className="portrait-chip chip-c">NILM · ML</div>
            </div>
          </div>

          <a className="scroll-cue" href="#about" aria-label="Scroll to About">
            <span />
          </a>
        </section>

        <section className="stats-band" aria-label="Highlights">
          <div className="shell stats-grid">
            {stats.map((s) => (
              <div className="stat" key={s.label} data-reveal>
                <strong>
                  {s.value}
                  <small>{s.unit}</small>
                </strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="section">
          <div className="shell about-grid">
            <SectionHead index="01" kicker="About" title="Engineering software that turns data into decisions." />
            <div className="about-body" data-reveal>
              <p className="lead">{profile.summary}</p>
              <p>
                At <b>CSIR-CSIO</b> I work on non-intrusive load monitoring, real-time anomaly detection on electrical
                waveforms, streaming sensor pipelines, and an LLM assistant that lets researchers question energy data in
                plain language. Before that I built <b>Divyanayan</b>, an Android reading assistant for visually impaired users.
              </p>

              <div className="edu-grid">
                {education.map((e) => (
                  <div className="edu-card" key={e.degree}>
                    <GraduationCap size={20} aria-hidden="true" />
                    <div>
                      <h3>{e.degree}</h3>
                      <p>{e.school}</p>
                      <span>{e.period} · {e.score}</span>
                    </div>
                  </div>
                ))}
                {achievements.map((a) => (
                  <div className="edu-card edu-award" key={a}>
                    <Award size={20} aria-hidden="true" />
                    <div>
                      <h3>NeGD Technical Internship 2025</h3>
                      <p>{a}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="section section-alt">
          <div className="shell">
            <SectionHead index="02" kicker="Experience" title="Where I've been building." />
            <div data-reveal>
              <ExperienceTabs />
            </div>
          </div>
        </section>

        <section id="work" className="section">
          <div className="shell">
            <SectionHead index="03" kicker="Skills & projects" title="Pick a skill and see where I've used it.">
              Filter by category or skill, and open any card to see how the system works.
            </SectionHead>
            <div data-reveal>
              <WorkExplorer />
            </div>
          </div>
        </section>

        <section id="research" className="section section-alt">
          <div className="shell">
            <SectionHead index="04" kicker="Research" title="Publications." />
            <div className="pub-grid">
              {publications.map((p) => (
                <article className="pub-card" key={p.title} data-reveal>
                  <BookOpen size={20} aria-hidden="true" className="pub-icon" />
                  <h3>{p.title}</h3>
                  <p className="pub-venue">{p.venue}</p>
                  <div className="pub-metrics">
                    {p.metrics.map((m) => (
                      <div key={m.label}>
                        <strong>{m.value}</strong>
                        <span>{m.label}</span>
                      </div>
                    ))}
                  </div>
                  <p>{p.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="github" className="section">
          <div className="shell">
            <SectionHead index="05" kicker="Open source" title="Everything on my GitHub.">
              Pulled live from{" "}
              <a href={profile.github} target="_blank" rel="noreferrer">github.com/{profile.githubUser}</a>. Search or filter by language.
            </SectionHead>
            <div data-reveal>
              <GithubRepos />
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="shell contact-grid">
            <div data-reveal>
              <p className="kicker"><span>06</span> Contact</p>
              <h2>Let&apos;s build something useful.</h2>
              <p className="section-sub">
                I&apos;m open to software engineering, applied AI and ML roles, and collaborations on LLM, RAG or
                energy-analytics problems.
              </p>
              <div className="contact-links">
                <a href={`mailto:${profile.email}`}>
                  <Mail size={18} aria-hidden="true" />
                  <span><b>Email</b>{profile.email}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <LinkedinIcon size={18} />
                  <span><b>LinkedIn</b>linkedin.com/in/pranvanandd</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <GithubIcon size={18} />
                  <span><b>GitHub</b>github.com/{profile.githubUser}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a href={profile.resume} download>
                  <Download size={18} aria-hidden="true" />
                  <span><b>Resume</b>PDF, 3 pages</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
            <div data-reveal>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <p>© {new Date().getFullYear()} Pranav Anand · Software Engineer</p>
          <div className="footer-links">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
