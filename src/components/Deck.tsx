import LinerNotes from "./LinerNotes";
import Image from "next/image";
import { Play, Square, SkipForward, Piano } from "lucide-react";

export default function Deck() {
  return (
    <div className="deck" role="group" aria-label="Record player">
      <div className="turn">
        <div className="player">
          <button className="disc" aria-label="Play music" data-play>
            <span className="wax">
              <span className="label">
                <Image src="/sparsh.jpg" width={640} height={640} unoptimized loading="eager" alt="Sparsh Agarwal by the sea" />
              </span>
            </span>
          </button>
          <span className="model">SA–01</span>
          <svg className="arm" viewBox="0 0 500 405" aria-hidden="true">
            <defs>
              <linearGradient id="chrome">
                <stop stopColor="#55534e"/><stop offset=".26" stopColor="#fffef7"/>
                <stop offset=".56" stopColor="#d2d0ca"/><stop offset="1" stopColor="#757571"/>
              </linearGradient>
            </defs>
            <circle cx="449" cy="82" r="32" fill="#282724"/>
            <circle cx="449" cy="82" r="27" fill="url(#chrome)"/>
            <g className="needle">
              <rect x="435" y="34" width="28" height="34" rx="4" fill="#292925"/>
              <path d="M438 43h22m-22 6h22m-22 6h22" stroke="#888"/>
              <path d="M449 63V236Q449 250 439 262L409 296" fill="none" stroke="#373532" strokeWidth="14"/>
              <path d="M449 63V236Q449 250 439 262L409 296" fill="none" stroke="url(#chrome)" strokeWidth="10"/>
              <circle cx="449" cy="82" r="15" fill="#262625"/>
              <circle cx="449" cy="82" r="8" fill="url(#chrome)"/>
              <g transform="translate(413 291) rotate(42)">
                <rect x="-11" y="-14" width="22" height="44" rx="3" fill="#1c1d1b"/>
                <path d="M-7 3h14v22H-7z" fill="#ff522b"/><path d="M9 0h23" stroke="#222" strokeWidth="4"/>
              </g>
            </g>
          </svg>
          <label className="knob">
            <input type="range" min="0" max="100" defaultValue="75" aria-label="Music volume" id="volume" />
            <span>VOL</span>
          </label>
        </div>
        <LinerNotes />
      </div>
      <div className="transport">
        <button data-play aria-label="Play music"><Play size={16} fill="currentColor"/><Square size={13} fill="currentColor"/></button>
        <span id="song" aria-live="polite">Play · Coastline</span>
        <span className="meter" aria-hidden="true">{Array.from({length:19},(_,i)=>
          <i key={i} style={{height: 4 + ((i*13)%19)}} />)}</span>
        <button id="skip" aria-label="Next track"><SkipForward size={17} fill="currentColor"/></button>
        <button className="duet" data-open="studio"><Piano size={17}/> Play along</button>
      </div>
    </div>
  );
}
