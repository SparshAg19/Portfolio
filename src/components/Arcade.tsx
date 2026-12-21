import { Scout } from "./Guide";
import { X } from "lucide-react";

export default function Arcade() {
  return (
    <dialog id="arcade" aria-labelledby="game-title">
      <article className="inside">
        <div className="line">
          <span className="tiny">Arcade</span>
          <button className="icon" data-close aria-label="Close game"><X size={18} /></button>
        </div>
        <h3 id="game-title">Star Catch</h3>
        <p id="score" aria-live="polite" />
        <div id="cheer" hidden><Scout/> Scout says “Ten for ten!”</div>
        <div className="field">
          <button id="star" aria-label="Catch star">★</button>
          <button id="replay" className="solid" hidden>Play again ↻</button>
        </div>
      </article>
    </dialog>
  );
}
