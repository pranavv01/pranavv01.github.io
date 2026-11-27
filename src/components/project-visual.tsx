import Image from "next/image";
import type { Project } from "@/data/portfolio";

export function ProjectVisual({ kind }: { kind: Project["visual"] }) {
  if (kind === "energy") {
    return (
      <div className="pv pv-energy" aria-hidden="true">
        <div className="pv-top">
          <span>LIVE · 20-NODE TELEMETRY</span>
          <span className="pv-live">streaming</span>
        </div>
        <div className="pv-bars">
          {Array.from({ length: 32 }).map((_, i) => (
            <i key={i} style={{ height: `${18 + ((i * 37) % 76)}%`, animationDelay: `${(i % 8) * 0.12}s` }} />
          ))}
        </div>
        <div className="pv-readouts">
          <span><b>MQTT</b>ingest</span>
          <span><b>InfluxDB</b>store</span>
          <span><b>Llama 3</b>ask</span>
        </div>
      </div>
    );
  }
  if (kind === "rag") {
    return (
      <div className="pv pv-rag" aria-hidden="true">
        {[
          ["01", "Documents", "chunk"],
          ["02", "Embeddings", "FAISS / Chroma"],
          ["03", "Llama 3 · 8B", "grounded answer"],
        ].map(([n, title, sub], i) => (
          <div className="pv-rag-step" key={n} style={{ animationDelay: `${i * 0.5}s` }}>
            <span>{n}</span>
            <b>{title}</b>
            <small>{sub}</small>
          </div>
        ))}
      </div>
    );
  }
  if (kind === "transient") {
    return (
      <div className="pv pv-transient" aria-hidden="true">
        <svg viewBox="0 0 300 120" preserveAspectRatio="none">
          <path
            className="pv-path"
            d="M0 60 L60 60 L64 18 L68 104 L72 26 L77 92 L83 38 L90 80 L98 48 L108 70 L120 55 L135 64 L150 58 L165 62 L180 60 L300 60"
          />
        </svg>
        <div className="pv-readouts">
          <span><b>18</b>kSPS</span>
          <span><b>0.5</b>cycle</span>
          <span><b>F1 1.000</b>LOSO</span>
        </div>
      </div>
    );
  }
  if (kind === "reader") {
    return (
      <div className="pv pv-reader" aria-hidden="true">
        <div className="pv-phone">
          <Image src="/divyanayan.png" alt="" width={96} height={96} />
          <div className="pv-progress"><span /></div>
          <small>हिंदी · English → speech</small>
        </div>
      </div>
    );
  }
  return (
    <div className="pv pv-api" aria-hidden="true">
      <code><b className="m-get">GET</b> /api/employees</code>
      <code><b className="m-post">POST</b> /api/employees</code>
      <code><b className="m-put">PUT</b> /api/employees/{"{id}"}</code>
      <code><b className="m-del">DELETE</b> /api/employees/{"{id}"}</code>
    </div>
  );
}
