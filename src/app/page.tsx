import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Database,
  Mail,
  MapPin,
  Radio,
  ScanText,
  ServerCog,
  Sparkles,
} from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { SiteNav } from "@/components/site-nav";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pranavv01.github.io";

const skills = [
  {
    icon: BrainCircuit,
    title: "Applied AI",
    items: "scikit-learn, TensorFlow, RAG, classification, regression, anomaly detection",
  },
  {
    icon: ServerCog,
    title: "Software systems",
    items: "Python, Java, C#, Spring Boot, ASP.NET Core, REST APIs",
  },
  {
    icon: Database,
    title: "Data infrastructure",
    items: "PostgreSQL, SQL Server, InfluxDB, Firebase, MQTT, Docker",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Pranav Anand",
  jobTitle: "AI Engineer",
  url: siteUrl,
  image: `${siteUrl}/pranav-anand.jpg`,
  email: "mailto:pranavvanandd@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chandigarh",
    addressCountry: "IN",
  },
  sameAs: [
    "https://github.com/pranavv01",
    "https://www.linkedin.com/in/pranvanandd",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-portrait" aria-hidden="true">
            <Image
              src="/pranav-anand.jpg"
              alt=""
              fill
              priority
              sizes="(max-width: 720px) 300px, 620px"
              quality={92}
            />
          </div>
          <div className="hero-shade" aria-hidden="true" />

          <div className="page-shell hero-content">
            <p className="eyebrow">
              <span className="status-dot" aria-hidden="true" />
              AI Engineer / Chandigarh, India
            </p>
            <h1 id="hero-title">Pranav Anand</h1>
            <p className="hero-role">
              I build intelligent systems that turn complex data into useful,
              reliable products.
            </p>
            <p className="hero-copy">
              Applied machine learning, local RAG applications, industrial energy
              analytics, and accessible software, engineered from data pipeline to
              deployment.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore selected work
                <ArrowDown size={17} aria-hidden="true" />
              </a>
              <a className="text-link" href="mailto:pranavvanandd@gmail.com">
                <Mail size={17} aria-hidden="true" />
                Email me
              </a>
            </div>
          </div>
        </section>

        <section className="proof-band" aria-label="Selected engineering outcomes">
          <div className="page-shell proof-grid">
            <div>
              <strong>20 nodes</strong>
              <span>Industrial monitoring network</span>
            </div>
            <div>
              <strong>18 kSPS</strong>
              <span>High-frequency signature analysis</span>
            </div>
            <div>
              <strong>10 +/- 4 s</strong>
              <span>Reading system time-to-speech</span>
            </div>
          </div>
        </section>

        <section id="about" className="section about-section">
          <div className="page-shell about-grid">
            <div>
              <p className="section-index">01 / Profile</p>
              <h2>Engineering AI for measurable, real-world outcomes.</h2>
            </div>
            <div className="about-copy">
              <p className="lead">
                I am an AI Engineer with hands-on experience across the complete
                machine learning lifecycle: acquisition, preprocessing, feature
                engineering, evaluation, backend integration, and deployment.
              </p>
              <p>
                At CSIR-CSIO, I work on non-intrusive load monitoring, electrical
                waveform anomaly detection, and LLM-assisted analytics for
                industrial energy systems. Earlier, I built an Android reading
                system that makes printed content more accessible to visually
                impaired users.
              </p>
              <div className="location-line">
                <MapPin size={18} aria-hidden="true" />
                Based in Chandigarh, India
              </div>
            </div>
          </div>

          <div className="page-shell skill-grid">
            {skills.map(({ icon: Icon, title, items }) => (
              <article className="skill-item" key={title}>
                <Icon size={23} strokeWidth={1.7} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{items}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="work" className="section work-section">
          <div className="page-shell section-heading">
            <div>
              <p className="section-index">02 / Selected work</p>
              <h2>Systems built around a clear problem.</h2>
            </div>
            <p>
              A selection of research and engineering work across energy,
              retrieval, accessibility, and backend systems.
            </p>
          </div>

          <div className="page-shell project-list">
            <article className="project-row project-featured">
              <div className="project-visual energy-visual" aria-label="Energy monitoring system diagram">
                <div className="visual-topline">
                  <span>LIVE / INDUSTRIAL TELEMETRY</span>
                  <span className="live-state">Streaming</span>
                </div>
                <div className="wave-field" aria-hidden="true">
                  {Array.from({ length: 28 }).map((_, index) => (
                    <i key={index} style={{ height: `${22 + ((index * 29) % 72)}%` }} />
                  ))}
                </div>
                <div className="visual-readouts">
                  <span><b>230.4</b> V rms</span>
                  <span><b>49.98</b> Hz</span>
                  <span><b>02</b> anomalies</span>
                </div>
              </div>
              <div className="project-copy">
                <p className="project-number">01</p>
                <div className="project-label"><Radio size={17} /> Applied ML / Energy</div>
                <h3>Intelligent energy analytics</h3>
                <p>
                  NILM and anomaly-detection workflows for high-frequency voltage
                  and current waveforms, including harmonic analysis and energy
                  signatures for load identification and predictive maintenance.
                </p>
                <ul>
                  <li>MQTT to Telegraf to InfluxDB streaming ETL</li>
                  <li>Python services for feature extraction and statistical analysis</li>
                  <li>Llama 3 interface for natural-language energy queries</li>
                </ul>
                <div className="tag-row">
                  <span>Python</span><span>scikit-learn</span><span>InfluxDB</span><span>Grafana</span>
                </div>
              </div>
            </article>

            <article className="project-row project-reverse">
              <div className="project-visual reading-visual">
                <div className="phone-frame">
                  <div className="phone-speaker" />
                  <Image
                    src="/divyanayan.png"
                    alt="Divyanayan reading assistance application logo"
                    width={168}
                    height={168}
                  />
                  <div className="reading-progress"><span /></div>
                  <p>Recognizing bilingual text...</p>
                </div>
              </div>
              <div className="project-copy">
                <p className="project-number">02</p>
                <div className="project-label"><ScanText size={17} /> Accessibility / Mobile</div>
                <h3>Divyanayan reading assistance</h3>
                <p>
                  An Android reading assistant for visually impaired users,
                  combining CameraX, multilingual OCR, text-to-speech, gesture
                  navigation, and embedded-device image transfer.
                </p>
                <ul>
                  <li>Google ML Kit and Tesseract OCR evaluation</li>
                  <li>Multithreaded image-to-speech pipeline</li>
                  <li>Character error rate testing on a Hindi-English dataset</li>
                </ul>
                <div className="project-links">
                  <a href="https://github.com/pranavv01/Reading-Assistance-App" target="_blank" rel="noreferrer">
                    <Code2 size={17} /> View repository <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </article>

            <article className="project-row">
              <div className="project-visual rag-visual" aria-label="Retrieval augmented generation pipeline">
                <div className="rag-node">
                  <span>01</span><b>Documents</b><small>chunk + clean</small>
                </div>
                <div className="rag-connector" aria-hidden="true" />
                <div className="rag-node accent-node">
                  <span>02</span><b>Vectors</b><small>embed + retrieve</small>
                </div>
                <div className="rag-connector" aria-hidden="true" />
                <div className="rag-node">
                  <span>03</span><b>Llama 3</b><small>grounded answer</small>
                </div>
              </div>
              <div className="project-copy">
                <p className="project-number">03</p>
                <div className="project-label"><Sparkles size={17} /> LLM / Retrieval</div>
                <h3>Local RAG document pipeline</h3>
                <p>
                  A privacy-focused retrieval system for question answering over
                  local documents, designed to produce useful responses grounded
                  in retrieved source context.
                </p>
                <ul>
                  <li>Sentence-transformer embeddings and semantic search</li>
                  <li>FAISS and ChromaDB vector storage</li>
                  <li>LangChain RetrievalQA with local Ollama inference</li>
                </ul>
                <div className="tag-row">
                  <span>LangChain</span><span>Ollama</span><span>FAISS</span><span>Hugging Face</span>
                </div>
              </div>
            </article>

            <article className="compact-project">
              <div>
                <p className="project-number">04 / Backend engineering</p>
                <h3>Employee Registration REST API</h3>
                <p>
                  Layered CRUD service with Spring Boot, Spring Data JPA,
                  Hibernate, and PostgreSQL.
                </p>
              </div>
              <a href="https://github.com/pranavv01/Employee_Registration" target="_blank" rel="noreferrer" aria-label="View Employee Registration REST API on GitHub">
                <Code2 size={20} />
                <ArrowUpRight size={18} />
              </a>
            </article>
          </div>
        </section>

        <section id="experience" className="section experience-section">
          <div className="page-shell experience-grid">
            <div className="experience-heading">
              <p className="section-index">03 / Experience</p>
              <h2>Research depth. Product discipline.</h2>
              <a className="text-link" href="/Pranav-Anand-AI-Engineer-CV.pdf" download>
                Download full resume <ArrowDown size={17} />
              </a>
            </div>

            <div className="timeline">
              <article>
                <div className="timeline-meta">
                  <span>Dec 2025 - Present</span>
                  <span>Chandigarh</span>
                </div>
                <h3>Project Associate</h3>
                <h4>CSIR-Central Scientific Instruments Organisation</h4>
                <p>
                  Developing intelligent energy monitoring, anomaly detection,
                  power-quality analysis, Python microservices, and AI-assisted
                  operational dashboards.
                </p>
              </article>
              <article>
                <div className="timeline-meta">
                  <span>Jul 2024 - Apr 2025</span>
                  <span>Chandigarh</span>
                </div>
                <h3>Software Engineer Intern</h3>
                <h4>CSIR-Central Scientific Instruments Organisation</h4>
                <p>
                  Built and evaluated the Divyanayan Android reading experience,
                  spanning accessible interaction, OCR, text-to-speech, Firebase,
                  and device communication.
                </p>
              </article>
              <article className="education-item">
                <div className="timeline-meta"><span>2023 - 2025</span><span>CGPA 8.05</span></div>
                <h3>Master of Computer Applications</h3>
                <h4>Vellore Institute of Technology</h4>
              </article>
              <article className="education-item">
                <div className="timeline-meta"><span>2019 - 2022</span><span>CGPA 9.0</span></div>
                <h3>Bachelor of Computer Applications</h3>
                <h4>Guru Gobind Singh Indraprastha University</h4>
              </article>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="page-shell contact-grid">
            <div>
              <p className="section-index light-index">04 / Contact</p>
              <h2>Have a difficult problem worth solving?</h2>
              <p className="contact-intro">
                I am open to conversations around applied AI, machine learning,
                RAG, intelligent energy systems, and software engineering.
              </p>
              <div className="social-links">
                <a href="mailto:pranavvanandd@gmail.com"><Mail size={18} /> Email</a>
                <a href="https://www.linkedin.com/in/pranvanandd" target="_blank" rel="noreferrer"><BriefcaseBusiness size={18} /> LinkedIn</a>
                <a href="https://github.com/pranavv01" target="_blank" rel="noreferrer"><Code2 size={18} /> GitHub</a>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer>
        <div className="page-shell footer-inner">
          <p>Pranav Anand / AI Engineer</p>
          <p>Built with care in Chandigarh.</p>
          <a href="#top">Back to top <ArrowUpRight size={15} /></a>
        </div>
      </footer>
    </>
  );
}
