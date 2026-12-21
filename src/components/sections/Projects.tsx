import Stack from "../Stack";
import { ArrowLeft, ArrowRight, X, CodeXml, ArrowUpRight, Construction, Mountain, Waves, Snowflake, Wheat } from "lucide-react";
import { projects } from "../data";

function Source({ url }: { url?: string }) {
  return url ? <a href={url} target="_blank" rel="noopener"><CodeXml size={17}/> Source code <ArrowUpRight size={14}/></a> : null;
}


const terrains = ["Desert","Plains","Snow","Beach","Works"];
const icons = [Mountain, Wheat, Snowflake, Waves, Construction];

export default function Projects() {
  return (
    <section className="zone driving" id="work" tabIndex={-1}>
      <div className="route-frame">
        <div className="line work-head">
          <h2>Selected work</h2>
          <div className="terrains" role="group" aria-label="Drive to terrain">
            {terrains.map((name,i)=>{
              const Icon=icons[i];
              return <button key={name} data-stop={i} data-works={i === projects.length ? "" : undefined} aria-pressed={i===0}><Icon size={17}/>{name}</button>;
            })}
          </div>
        </div>
        <div className="windshield">
          <canvas id="road" aria-hidden="true"/>
          <div className="signpost">
            <div className="motorway">
              <div className="exit">Exit <span id="exit-number">01</span> <ArrowUpRight size={19}/></div>
              <span id="exit-field">{projects[0].field}</span>
              <h3 id="exit-name" aria-live="polite">{projects[0].name}</h3>
              <div className="exit-links">
                <button id="exit-notes" data-open="work-0">Project notes <ArrowRight size={16}/></button>
                <a id="exit-source" href={projects[0].repo} target="_blank" rel="noopener">Source code <ArrowUpRight size={16}/></a>
              </div>
            </div>
          </div>
          <div className="dashboard">
            <button id="prev-sign" aria-label="Previous billboard" disabled><ArrowLeft size={20}/></button>
            <span id="mileage">01 / {String(terrains.length).padStart(2,"0")}</span><span className="hint">Scroll to drive</span>
            <button id="next-sign" aria-label="Next billboard"><ArrowRight size={20}/></button>
          </div>
        </div>
      </div>
      {projects.map((p, i) => (
        <dialog data-field={p.field} data-repo={p.repo} key={p.name} id={`work-${i}`} aria-labelledby={`title-${i}`}>
          <article className="inside">
            <div className="line">
              <span className="tiny">{p.field} / 0{i + 1}</span>
              <button className="icon" data-close aria-label="Close project"><X size={18} /></button>
            </div>
            <h3 id={`title-${i}`}>{p.name}</h3>
            <p>{p.summary}</p><p>{p.text}</p><p>{p.detail}</p><p><b>What to check</b><br />{p.limit}</p>
            <Stack value={p.stack} />
            <div className="links"><Source url={p.repo} /><button data-next={i}>Next project →</button></div>
          </article>
        </dialog>
      ))}
    </section>
  );
}
