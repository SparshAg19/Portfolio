import { Brain, CodeXml, Database, Radar, Wallet } from "lucide-react";

function Mark({ name }: { name: string }) {
  switch (name) {
    case "React":
      return <svg viewBox="-12 -12 24 24" fill="none" stroke="currentColor" aria-hidden="true">
        <circle r="2" fill="currentColor" stroke="none"/>
        {[0, 60, 120].map(angle => <ellipse key={angle} rx="11" ry="4.25" transform={`rotate(${angle})`}/>)}
      </svg>;
    case "FastAPI":
      return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M14 3 6 13h5l-1 8 8-11h-6z" fill="var(--bg)"/></svg>;
    case "Python":
      return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        {[0,180].map(angle => <path key={angle} transform={`rotate(${angle} 12 12)`} fillRule="evenodd" d="M7 4Q7 1 12 1T17 4V8.5Q17 11.5 14 11.5H9Q6 11.5 6 15V17H4Q1 17 1 12T4 7H12V6H7ZM10 3a1 1 0 1 0 0 2 1 1 0 1 0 0-2"/>)}
      </svg>;
    case "Next.js":
      return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M7 17V7l12 14M16 7v7" fill="none" stroke="var(--bg)" strokeWidth="1.7"/></svg>;
    case "Gemini API":
      return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0Q13 11 24 12Q13 13 12 24Q11 13 0 12Q11 11 12 0"/></svg>;
    case "python-binance":
      return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0 5 7l2.5 2.5L12 5l4.5 4.5L19 7zm0 24 7-7-2.5-2.5L12 19l-4.5-4.5L5 17zM0 12l3-3 3 3-3 3zm9 0 3-3 3 3-3 3zm9 0 3-3 3 3-3 3z"/></svg>;
    case "Nmap": return <Radar/>;
    case "NVD API": return <Database/>;
    case "USDT-M Demo": return <Wallet/>;
    case "Llama 3.2": return <Brain/>;
    default: return <CodeXml/>;
  }
}

export default function Stack({ value }: { value: string }) {
  return (
    <ul className="stack" aria-label="Technologies">
      {value.split(" · ").map(name => <li key={name}><Mark name={name}/>{name}</li>)}
    </ul>
  );
}
