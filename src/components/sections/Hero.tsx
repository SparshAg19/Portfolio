"use client";

import { useEffect, useState } from "react";
import { ArrowDown, Globe2, Mail } from "lucide-react";
import Sculpture from "../Sculpture";

function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit"
    });
    const update = () => setTime(format.format(new Date()));
    update();
    const timer = setInterval(update, 10000);
    return () => clearInterval(timer);
  }, []);
  return <span>{time} IST</span>;
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="intro">
        <div className="location mono"><Globe2 size={16} /> Vellore, India <i /> <LocalTime /></div>
        <h1>Sparsh<br />Agarwal<span>.</span></h1>
        <p>I’m a computer science student at VIT Vellore building tools for <strong>cybersecurity</strong> and <strong>applied AI</strong>.</p>
        <div className="actions">
          <a className="primary" href="#projects">View projects <ArrowDown size={17} /></a>
          <a href="https://github.com/SparshAg19" aria-label="GitHub">
            <svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-2.05c-3.06.67-3.7-1.3-3.7-1.3-.5-1.28-1.23-1.62-1.23-1.62-1-.68.08-.67.08-.67 1.1.08 1.68 1.14 1.68 1.14.98 1.68 2.57 1.2 3.2.92.1-.71.38-1.2.7-1.48-2.44-.28-5-1.22-5-5.44 0-1.2.42-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .93-.3 3.03 1.13a10.6 10.6 0 0 1 5.52 0c2.1-1.43 3.02-1.13 3.02-1.13.61 1.51.23 2.63.12 2.91a4.24 4.24 0 0 1 1.13 2.95c0 4.23-2.57 5.16-5.02 5.43.4.34.75 1.01.75 2.04v3.03c0 .3.2.64.76.53A11 11 0 0 0 12 1Z"/>
            </svg>
          </a>
          <a href="https://www.linkedin.com/in/sparsh-agarwal19" aria-label="LinkedIn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path fillRule="evenodd" d="M2 0h20q2 0 2 2v20q0 2-2 2H2q-2 0-2-2V2q0-2 2-2M4 9v11h3.3V9ZM5.6 3.6a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8M10 9v11h3.3v-5.5c0-3.2 3.6-3.5 3.6 0V20h3.3v-6.6c0-5.3-5-5.4-7-3V9Z"/>
            </svg>
          </a>
          <a href="#contact" aria-label="Email"><Mail size={23} /></a>
        </div>
      </div>
      <Sculpture />
    </section>
  );
}
