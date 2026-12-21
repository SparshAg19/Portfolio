"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, LayoutGrid, List, X } from "lucide-react";

const projects = [
  {
    name: "Network Vulnerability Scanner", field: "Security",
    stack: "Python, Nmap, NVD API, HTML, CSS",
    text: "A local network audit that puts devices, services and potential vulnerabilities in one report.",
    detail: "The scanner collects service versions and looks them up in the National Vulnerability Database. The HTML report groups possible matches by severity so the person managing the network can decide what to investigate first."
  },
  {
    name: "Agro AI", field: "Applied AI",
    stack: "Next.js, Gemini API, agricultural datasets",
    text: "A web app for farmers to check crop photos, find support schemes and connect with buyers.",
    detail: "Our team brought three tasks into one place. A farmer can upload a leaf photo to see possible causes of damage, look up relevant government schemes and compare crop prices before contacting a buyer."
  },
  {
    name: "AI Threat Intelligence Dashboard", field: "Security",
    stack: "Python, machine learning, threat feeds",
    text: "A dashboard that groups incoming security reports by attack pattern.",
    detail: "Reports from sources such as CISA and AlienVault OTX arrive in different formats. The dashboard combines those feeds and classifies related alerts so an analyst can review a pattern across sources."
  },
  {
    name: "Password Intelligence Analyzer", field: "Security",
    stack: "Python, Have I Been Pwned API",
    text: "A password checker that explains what makes a password risky.",
    detail: "The analyzer considers structure and known breach exposure separately. The report explains each finding and suggests next steps, including when to replace a password and enable multi-factor authentication."
  },
  {
    name: "AI Resume Screening System", field: "Applied AI",
    stack: "Python, NLP, scikit-learn",
    text: "A text comparison tool for reviewing résumés alongside a job description.",
    detail: "The system extracts text from PDF résumés and uses TF-IDF and cosine similarity to measure vocabulary overlap with a role. The score describes the text match. A reviewer still needs to assess the candidate’s experience."
  }
];

function Cover({ id }: { id: number }) {
  return (
    <svg viewBox="0 0 400 260" aria-hidden="true" className={`cover art${id}`}>
      {id === 0 && <g transform="translate(200 139)">
        <defs><pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".65" fill="#888"/></pattern></defs>
        <rect x="-200" y="-139" width="400" height="260" fill="url(#dots)"/>
        {Array.from({length:8},(_,i)=><circle key={i} r={23+i*17} stroke="#ddd" strokeOpacity={.8-i*.08} strokeWidth=".7" fill="none"/>)}
        {Array.from({length:84},(_,i)=><path key={i} transform={`rotate(${-72+i})`} d="M0 0V-125" stroke="#ff4723" strokeWidth="2.4" opacity={i/90}/>)}
        <path d="M0 0L24 -123" stroke="white"/>
        {[[0,0],[12,-68],[-59,28],[83,51],[-82,-72]].map(([x,y])=><circle key={x} cx={x} cy={y} r="5" fill="#ff502b" stroke="white"/>)}
      </g>}
      {id === 1 && <g transform="translate(200 140) rotate(37)" fill="#164a29">
        <path d="M0 -153 Q-160 40 0 124 Q160 40 0 -153"/>
        {Array.from({length:52},(_,i)=><path key={i} transform={`translate(0 ${-128+i*5})`} d="M-90 -84Q-68 -30 0 0Q68 -30 90 -84" stroke="#c1e76f" strokeWidth="1.3" fill="none"/>)}
        <path d="M0 -160V150" stroke="#c1e76f" strokeWidth="3"/>
      </g>}
      {id === 2 && <g transform="translate(200 146) rotate(-25)">
        {Array.from({length:40},(_,i)=>{
          const y = i*6-117;
          const r = Math.sqrt(14400-y*y);
          return <g key={i}>{Array.from({length:52},(_,j)=><circle key={j} cx={r*Math.cos(j*Math.PI/51)} cy={y} r={1.85+1.1*Math.sin(i*.42+j*.15)} fill="#191a39"/>)}</g>
        })}
        <ellipse rx="185" ry="38" fill="none" stroke="#191a39" strokeWidth="1.5"/><circle cx="180" cy="9" r="7"/>
      </g>}
      {id === 3 && Array.from({length:38},(_,i)=><rect key={i} x={90+i*2} y={20+i*2} width={220-i*4} height={220-i*4} transform={`rotate(${i*3} 200 130)`} fill="none" stroke="#291715"/>)}
      {id === 4 && Array.from({length:14},(_,i)=><path key={i} transform={`translate(${80+i*10} ${65+i*5}) skewY(-18)`} d="M0 0h110v135H0zM15 22h40M15 40h80M15 53h80M15 66h60" fill="#efece2" stroke="#222" strokeWidth="2"/>)}
    </svg>
  );
}

export default function Projects() {
  const [list,setList] = useState(false);
  const [active,setActive] = useState(projects[0]);
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <section id="projects">
      <div className="sectionHead">
        <h2>Selected projects <sup>({projects.length.toString().padStart(2,"0")})</sup></h2>
        <div className="switch">
          <button aria-pressed={!list} aria-label="Grid view" onClick={()=>setList(false)}><LayoutGrid size={18}/></button>
          <button aria-pressed={list} aria-label="List view" onClick={()=>setList(true)}><List size={20}/></button>
        </div>
      </div>
      <div className={list ? "projects list" : "projects"}>
        {projects.map((project,i)=>(
          <button className="project" key={project.name} onClick={()=>{
            setActive(project);
            dialog.current?.showModal();
          }}>
            <Cover id={i}/>
            <span className="mono">0{i+1} &nbsp; / &nbsp; {project.field}</span>
            <span className="title">{project.name}</span>
            <ArrowUpRight size={21}/>
          </button>
        ))}
      </div>
      <dialog ref={dialog} aria-labelledby="project-title" onClick={e=>{
        if(e.target===e.currentTarget) dialog.current?.close();
      }}>
        <article>
          <button aria-label="Close" onClick={()=>dialog.current?.close()}><X/></button>
          <span className="mono">{active.field}</span>
          <h2 id="project-title">{active.name}</h2>
          <p>{active.text}</p><p>{active.detail}</p>
          <strong>{active.stack}</strong>
        </article>
      </dialog>
    </section>
  );
}
