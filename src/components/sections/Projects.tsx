import { X } from "lucide-react";
import { projects } from "../data";

function Source({ url }: { url?: string }) {
  return url ? <a href={url} target="_blank" rel="noopener">Source code ↗</a> : null;
}

function Cover({ index }: { index: number }) {
  return (
    <button className={"plate cover-" + index} data-open={`work-${index}`} aria-label={"Explore " + projects[index].name}>
      <svg viewBox="0 0 360 230" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
        {index === 0 && Array.from({length:18},(_,i) =>
          <rect key={i} x={98+i*3} y={24+i*2} width="116" height="147" rx="6" transform={`rotate(${i*2-24} 180 115)`} />)}
        {index === 1 && Array.from({length:32},(_,i) =>
          <ellipse key={i} cx="180" cy="115" rx="97" ry="42" transform={`rotate(${i*5.625} 180 115)`} />)}
        {index === 2 && Array.from({length:41},(_,i) =>
          <path key={i} d={`M${65+i*5.7} 115 v-${22+Math.round(62*Math.sin(i*.15)**2)} v${44+Math.round(124*Math.sin(i*.15)**2)}`} strokeWidth="3" />)}
        {index === 3 && Array.from({length:22},(_,i) =>
          <path key={i} d="M180 198Q12 10 180 34Q348 10 180 198Z" transform={`rotate(${i*3-31.5} 180 198)`} />)}
      </svg>
      <span className="tiny">0{index+1} / {projects[index].field}</span>
      <span className="openmark">↗</span>
    </button>
  );
}

export default function Projects() {
  return (
    <section className="zone" id="work" tabIndex={-1}>
      <div className="line">
        <h2>Selected <i>work</i><sup className="count" id="total" aria-live="polite">({String(projects.length).padStart(2, "0")})</sup></h2>
        <div className="filters" role="group" aria-label="Project filter">
          {["All", "Security", "Applied AI", "Backend"].map(type => (
            <button key={type} aria-pressed={type === "All"} data-filter={type}>{type}</button>
          ))}
        </div>
      </div>
      <div className="collection">
        {projects.map((p, i) => (
          <article className="project" key={p.name} data-field={p.field} data-project={i}>
            <Cover index={i} />
            <div className="copy">
              <h3>{p.name}</h3>
              <p>{p.summary}</p>
              <div className="stack">{p.stack}</div>
              <div className="links">
                <button data-open={`work-${i}`}>Project notes ↗</button>
                {p.repo ? <Source url={p.repo} /> : <span className="tiny">Archived</span>}
              </div>
            </div>
          </article>
        ))}
      </div>
      {projects.map((p, i) => (
        <dialog key={p.name} id={`work-${i}`} aria-labelledby={`title-${i}`}>
          <article className="inside">
            <div className="line">
              <span className="tiny">{p.field} / 0{i + 1}</span>
              <button className="icon" data-close aria-label="Close project"><X size={18} /></button>
            </div>
            <h3 id={`title-${i}`}>{p.name}</h3>
            <p>{p.text}</p><p>{p.detail}</p><p><b>What to check</b><br />{p.limit}</p>
            <div className="stack">{p.stack}</div>
            <div className="links"><Source url={p.repo} /><button data-next={i}>Next project →</button></div>
          </article>
        </dialog>
      ))}
    </section>
  );
}
