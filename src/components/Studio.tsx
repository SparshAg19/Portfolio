import { Mail, RotateCcw, X } from "lucide-react";

export default function Studio() {
  return (
    <dialog id="studio" aria-labelledby="studio-title">
      <article className="inside">
        <div className="line">
          <span className="tiny">SA–01 / <span id="backing">Coastline</span></span>
          <button className="icon" data-close aria-label="Close music editor"><X size={18}/></button>
        </div>
        <h3 id="studio-title">Your part<span className="accent">.</span></h3>
        <p>Pick a note in each column, then press play. Higher squares play higher notes. Tap a note again to leave a beat silent.</p>
        <div className="score" role="group" aria-label="Eight beat melody">
          {Array.from({ length: 8 }, (_, beat) => (
            <div key={beat}>
              <span>{beat+1}</span>
              {[5,4,3,2,1].map(note => (
                <button type="button" key={note} data-beat={beat} data-note={note}
                  aria-label={`Beat ${beat+1}, pitch ${note} of 5`} aria-pressed="false"/>
              ))}
            </div>
          ))}
        </div>
        <div className="mix-controls">
          <button data-play id="listen">Play mix</button>
          <button id="clear-mix"><RotateCcw size={15}/> Clear</button>
          <button id="share-mix">Copy link</button>
        </div>
        <button id="attach-mix" disabled><Mail size={17}/> Add this tune to a postcard for Sparsh</button>
        <label id="paste-mix" hidden>Load a melody code <input id="pattern" placeholder="0-12345432" maxLength={10}/></label>
        <input id="mix-link" aria-label="Link to your melody" readOnly hidden/>
        <div role="status" id="mix-status"/>
      </article>
    </dialog>
  );
}
