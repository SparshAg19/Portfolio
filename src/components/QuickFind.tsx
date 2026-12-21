import Resume from "./Resume";
import { ArrowDown, ArrowUp, CornerDownLeft, Gamepad2, Search, X } from "lucide-react";
import { projects } from "./data";

export default function QuickFind() {
  return (
    <dialog id="finder" aria-label="Quick navigation">
      <article>
        <div className="query">
          <Search size={20} />
          <input id="query" autoComplete="off" aria-label="Find a project or section" placeholder="Search projects, skills or pages…" />
          <button className="icon" data-close aria-label="Close search"><X size={18} /></button>
        </div>
        <div id="matches">
          {["Work", "About", "Contact"].map(section => (
            <a data-keywords={section === "Contact" ? "mail write message email" : undefined} href={`#${section.toLowerCase()}`} key={section}>{section}<small>Section</small></a>
          ))}
          <Resume />
          {projects.map((p, i) => (
            <button key={p.name} data-keywords={p.stack + " " + p.text} data-open={`work-${i}`}>
              {p.name}<small>{p.field}</small>
            </button>
          ))}
          <button data-open="studio" data-keywords="music play along melody">Play along <small>Music</small></button>
          <button data-open="arcade">Star Catch <Gamepad2 size={18} /></button>
        </div>
        <p id="empty" hidden>No matches. Try Python, security or AI.</p>
        <div className="hints"><ArrowUp size={14} /><ArrowDown size={14} /> Navigate <CornerDownLeft size={14} /> Open</div>
      </article>
    </dialog>
  );
}
