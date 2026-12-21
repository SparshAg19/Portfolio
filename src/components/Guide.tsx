import { ArrowUp, X } from "lucide-react";

export function Scout() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="scout">
      <g stroke="#201f1c" strokeWidth="2.5" strokeLinejoin="round">
        <path d="M32 19V9" />
        <circle cx="32" cy="7" r="4.5" fill="#ff7149"/>
        <rect x="2" y="29" width="60" height="16" rx="6" fill="#ff7149"/>
        <rect x="7" y="16" width="50" height="40" rx="15" fill="#fff3d5"/>
        <rect x="13" y="22" width="38" height="26" rx="11" fill="#222320"/>
        <path d="M27 40q5 5 10 0" fill="none" stroke="#fff3d5" strokeWidth="2" strokeLinecap="round"/>
      </g>
      <g className="gaze"><g className="eye" fill="#ff986d"><rect x="21" y="29" width="5" height="9" rx="2.5"/><rect x="38" y="29" width="5" height="9" rx="2.5"/></g>
      </g>
      <path className="nap" d="M20 35q4 4 8 0m8 0q4 4 8 0" stroke="#ff986d" strokeWidth="3" fill="none"/>
      <g className="shades" stroke="#141414" strokeWidth="2">
        <path fill="#353e58" d="M12 27h18v6a8 8 0 0 1-16 0ZM34 27h18l-2 6a8 8 0 0 1-16 0ZM30 29h4"/>
        <path d="m18 34 4-4m16 4 4-4" stroke="#fff3d5"/>
      </g>
      <path className="scarf" fill="#ff7149" stroke="#201f1c" strokeWidth="2" d="M14 51q18 5 36 0l2 6-5 1 4 5h-9l-3-4q-15 2-27-2Z"/>
    </svg>
  );
}

export default function Guide() {
  return (
    <aside className="guide" aria-label="Portfolio assistant">
      <button id="ask" aria-label="Ask Scout about Sparsh" aria-expanded="false" aria-controls="chat"><Scout/><span>Ask Scout</span></button>
      <section id="chat" hidden aria-label="Chat with Scout">
        <div className="chat-title"><Scout/><div><strong>Scout</strong><small>Offline portfolio guide</small></div>
          <button type="button" className="icon" id="dismiss" aria-label="Close chat"><X size={18}/></button>
        </div>
        <div id="conversation" role="log" aria-live="polite" aria-label="Conversation">
          <p>Hi, I’m Scout. I know Sparsh’s portfolio. What would you like to know?</p>
        </div>
        <div className="suggestions">
          {["Who is Sparsh?", "Projects", "Skills", "Contact"].map(q=><button id={q==="Projects"?"project-hint":undefined} key={q} type="button">{q}</button>)}
        </div>
        <form id="ask-form" autoComplete="off">
          <input aria-label="Ask a portfolio question" id="question" maxLength={280} placeholder="Ask about Sparsh…" required/>
          <button type="submit" aria-label="Send question"><ArrowUp size={19}/></button>
        </form>
      </section>
    </aside>
  );
}
