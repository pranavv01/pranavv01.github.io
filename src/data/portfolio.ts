// Single source of truth for portfolio content. Mirrors public/Pranav-Anand-Resume.pdf.

export const profile = {
  name: "Pranav Anand",
  title: "Software Engineer",
  location: "Chandigarh, India",
  email: "pranavvanandd@gmail.com",
  github: "https://github.com/pranavv01",
  githubUser: "pranavv01",
  linkedin: "https://www.linkedin.com/in/pranvanandd",
  resume: "/Pranav-Anand-Resume.pdf",
  roles: [
    "Software Engineer",
    ".NET & Spring Boot developer",
    "LLM & RAG builder",
    "ML pipeline engineer",
  ],
  summary:
    "Software Engineer with hands-on experience developing applications using .NET and Spring Boot, integrating LLMs and RAG, and building end-to-end machine learning pipelines. Skilled in RESTful API development, data preprocessing, feature engineering, model training, evaluation, and deployment to solve real-world problems.",
};

export const stats = [
  { value: "20", unit: "nodes", label: "Industrial monitoring network streamed in real time" },
  { value: "18", unit: "kSPS", label: "Switching-transient signatures for load identification" },
  { value: "0.50", unit: "% MAPE", label: "Minimum power-estimation error (NILM research)" },
  { value: "40→10", unit: "s", label: "Time-to-speech cut on the Divyanayan reader" },
];

export const skillGroups = [
  { title: "Languages", items: ["Java", "C#", "Python", "SQL"] },
  { title: "Backend & Frameworks", items: ["Spring Boot", "ASP.NET Core", ".NET Framework", "REST APIs"] },
  { title: "Machine Learning & AI", items: ["NILM", "Scikit-learn", "TensorFlow", "Pandas", "NumPy", "Classification", "Regression", "RAG", "LLMs"] },
  { title: "Frontend & Mobile", items: ["HTML", "CSS", "XML", "Android (Java)", "Figma", "Retrofit", "OkHttp", "Firebase Auth", "MVVM"] },
  { title: "Databases", items: ["PostgreSQL", "SQL Server", "Firebase", "InfluxDB"] },
  { title: "DevOps & Tools", items: ["Docker", "GitHub", "Maven", "Gradle", "Postman", "MQTT", "Grafana", "Ollama"] },
];

export type Experience = {
  role: string;
  org: string;
  place: string;
  period: string;
  points: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    role: "Project Associate",
    org: "CSIR – Central Scientific Instruments Organisation (CSIO)",
    place: "Chandigarh, India",
    period: "Dec 2025 – Present",
    points: [
      "Developed Non-Intrusive Load Monitoring (NILM) algorithms for energy disaggregation, using energy signatures and consumption patterns to identify individual appliance loads and detect unknown or anomalous consumption in building HVAC systems.",
      "Implementing real-time anomaly detection on high-frequency electrical data (voltage and current waveforms) to flag abnormal operating conditions, equipment faults and deviations from baseline energy signatures.",
      "Analyzed harmonic distortion and power-quality metrics from time-series sensor data to detect equipment degradation and enable predictive maintenance, reducing unplanned downtime in building systems.",
      "Designed and deployed a streaming ETL pipeline (MQTT → Telegraf → InfluxDB) for high-frequency readings from a 20-node industrial monitoring network, enabling real-time anomaly detection and historical trend analysis.",
      "Built Python microservices for statistical analysis, feature extraction from energy signals and dynamic visualization of anomaly patterns (heatmaps, time-series plots) consumed by downstream analytics systems.",
      "Engineered an AI-powered analytics dashboard integrating Llama 3 (8B) for natural-language querying of energy data, so researchers can explore anomalies and load patterns conversationally.",
      "Developed the BEMS Web Portal and Android app for real-time monitoring of building energy metrics, system anomalies and maintenance alerts for field engineers and facility managers.",
    ],
    stack: ["Python", "NILM", "MQTT", "InfluxDB", "Grafana", "Llama 3", "Android", "ASP.NET Core"],
  },
  {
    role: "Software Engineer Intern",
    org: "CSIR – Central Scientific Instruments Organisation (CSIO)",
    place: "Chandigarh, India",
    period: "Jul 2024 – Apr 2025",
    points: [
      "Engineered an Android Reading Assistance Application for the visually impaired using Java and the Android SDK, with OCR-based text extraction and Text-to-Speech output.",
      "Implemented gesture-based navigation and accessibility-first UX for non-visual interaction.",
      "Integrated Firebase Authentication with Google Sign-In for secure login, identity management and session handling.",
      "Built an image-to-speech pipeline using multithreading and background services, with wireless device communication over UDP/TCP.",
      "Evaluated OCR accuracy using Character Error Rate (CER) and Levenshtein Distance on a custom bilingual dataset.",
      "Followed MVC architecture, modular development and OOP principles across the full SDLC.",
    ],
    stack: ["Java", "Android SDK", "OCR", "TTS", "Firebase", "UDP/TCP"],
  },
];

export type ProjectCategory = "AI / ML" | "Backend" | "Mobile" | "Research";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory[];
  period?: string;
  blurb: string;
  details: string[];
  tags: string[];
  repo?: string;
  visual: "energy" | "rag" | "reader" | "api" | "transient";
};

export const projects: Project[] = [
  {
    id: "energy",
    title: "Intelligent Energy Analytics & BEMS",
    category: ["AI / ML", "Backend", "Mobile"],
    period: "CSIR-CSIO · 2025 – Present",
    blurb:
      "NILM, real-time anomaly detection and an LLM-powered dashboard over a 20-node industrial sensor network.",
    details: [
      "Streaming ETL: MQTT → Telegraf → InfluxDB for high-frequency voltage and current data.",
      "Harmonic-distortion and power-quality analysis for predictive maintenance.",
      "Python microservices for feature extraction, heatmaps and time-series visualization.",
      "Llama 3 (8B) analytics assistant for natural-language queries over energy data.",
      "BEMS web portal and Android app for live metrics and maintenance alerts.",
    ],
    tags: ["Python", "NILM", "MQTT", "InfluxDB", "Grafana", "Llama 3", "Scikit-learn", "Android"],
    visual: "energy",
  },
  {
    id: "rag",
    title: "RAG Document Retrieval Pipeline",
    category: ["AI / ML"],
    period: "Apr 2026 – Jun 2026",
    blurb:
      "Fully local retrieval-augmented question answering over private documents with Ollama-served Llama 3 (8B).",
    details: [
      "Document ingestion and chunking with LangChain text splitters.",
      "Dense embeddings via HuggingFace sentence-transformers, stored in FAISS / ChromaDB.",
      "RetrievalQA chain that injects retrieved context for grounded, hallucination-reduced answers.",
      "Runs entirely on-device through Ollama with no external API dependency.",
    ],
    tags: ["Python", "LangChain", "Ollama", "Llama 3", "FAISS", "ChromaDB", "HuggingFace", "RAG", "LLMs"],
    visual: "rag",
  },
  {
    id: "transient",
    title: "Switching-Transient Fusion for NILM",
    category: ["Research", "AI / ML"],
    period: "Research · CSIR-CSIO ISSL",
    blurb:
      "Identifying incandescent, CFL and LED lighting loads and estimating their power from 0.5-cycle switching transients.",
    details: [
      "Switching transient signatures captured at 18 kSPS.",
      "Unified features: transient descriptors, harmonic spectra and V-I trajectories.",
      "Lightweight kNN and Random Forest models reach LOSO macro-F1 of 1.000 for turn-on events.",
      "Power estimation with a minimum MAPE of 0.50%, without per-appliance metering.",
    ],
    tags: ["Python", "NILM", "Scikit-learn", "Classification", "Regression"],
    visual: "transient",
  },
  {
    id: "divyanayan",
    title: "Divyanayan – Assistive Reading Device",
    category: ["Mobile", "Research"],
    period: "CSIR-CSIO · 2024 – 2025",
    blurb:
      "A Raspberry Pi Zero 2 W scanner paired with an Android app that reads printed Hindi and English text aloud.",
    details: [
      "Collaborative embedded–smartphone architecture offloads OCR and TTS to the phone.",
      "End-to-end time-to-speech cut from 40 ± 4 s on-device to 10 ± 4 s.",
      "CameraX capture with switchable Google ML Kit and Tesseract OCR engines.",
      "Gesture navigation, Firebase Auth with Google Sign-In, UDP/TCP device link.",
      "Bilingual OCR evaluated with Character Error Rate and Levenshtein Distance.",
    ],
    tags: ["Java", "Android (Java)", "Firebase Auth", "OCR", "TTS", "MVVM"],
    repo: "https://github.com/pranavv01/Reading-Assistance-App",
    visual: "reader",
  },
  {
    id: "employee-api",
    title: "Employee Registration REST API",
    category: ["Backend"],
    period: "Mar 2024 – Jul 2024",
    blurb:
      "A layered Spring Boot CRUD service (Controller – Service – Repository) backed by PostgreSQL.",
    details: [
      "Full CRUD endpoints with Spring Boot and Spring Data JPA.",
      "PostgreSQL persistence through Hibernate ORM with entity relationships and transactions.",
      "Every endpoint tested and validated in Postman.",
    ],
    tags: ["Java", "Spring Boot", "PostgreSQL", "Maven", "Postman", "REST APIs"],
    repo: "https://github.com/pranavv01/Employee_Registration",
    visual: "api",
  },
];

export const publications = [
  {
    title:
      "Short-Window Switching Transient Fusion for Lighting Load Identification and Power Estimation in Non-Intrusive Load Monitoring",
    venue: "Intelligent Sensors and Systems Laboratory, CSIR-CSIO, Chandigarh",
    metrics: [
      { value: "1.000", label: "LOSO macro-F1" },
      { value: "0.50%", label: "min. MAPE" },
      { value: "0.5", label: "cycle window" },
    ],
    summary:
      "Cross-technology identification and steady-state power estimation for incandescent, CFL and LED lighting loads from switching transients sampled at 18 kSPS, using transient descriptors, harmonic spectra and V-I trajectories with kNN and Random Forest models.",
  },
  {
    title:
      "A Collaborative Embedded–Smartphone Approach for Divyanayan – An Assistive Reading Device for the Visually Impaired",
    venue: "CSIR – Central Scientific Instruments Organisation, Chandigarh",
    metrics: [
      { value: "4×", label: "faster time-to-speech" },
      { value: "Hindi + English", label: "OCR" },
      { value: "80M+", label: "people it addresses" },
    ],
    summary:
      "A Raspberry Pi Zero 2 W with a contact line scanner, paired with an Android phone that handles OCR and TTS. Time-to-speech fell from 40 ± 4 s to 10 ± 4 s, aimed at the 80+ million visually impaired people in India.",
  },
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "Vellore Institute of Technology",
    period: "Aug 2023 – Jul 2025",
    score: "CGPA 8.05 / 10",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "Guru Gobind Singh Indraprastha University",
    period: "Aug 2019 – Jun 2022",
    score: "CGPA 9.0 / 10",
  },
];

export const achievements = [
  "Selected for the Technical (Winter) Internship Programme 2025 at the National e-Governance Division (NeGD), Ministry of Electronics and Information Technology (MeitY), Government of India, New Delhi.",
];

// Repos hidden from the live GitHub grid (the portfolio itself and the profile README).
export const hiddenRepos = ["pranavv01.github.io", "pranavv01", "portfolio"];
