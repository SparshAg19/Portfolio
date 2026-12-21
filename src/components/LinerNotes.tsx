import { ArrowRight, RotateCcw } from "lucide-react";

import { stories } from "./stories";

export default function LinerNotes() {
  return (
    <section className="sleeve" id="sleeve" aria-label="Get to know Sparsh" inert>
      <div className="sleeve-head">
        <span className="tiny">SA–01 &nbsp; / &nbsp; Side B</span>
        <button data-flip><RotateCcw size={15}/> Back to vinyl</button>
      </div>
      <h2>Ask me<span>.</span></h2>
      {stories.map((story, i) => (
        <div className="cut" key={story.target}>
          <button data-story aria-expanded={i === 0} aria-controls={"story-" + i}>
            <span>0{i+1}</span>{story.title}<span aria-hidden="true">+</span>
          </button>
          <div className="answer" id={"story-" + i} hidden={i !== 0}>
            <p>{story.answer}</p>
            <button data-open={story.target}>{story.action} <ArrowRight size={15}/></button>
          </div>
        </div>
      ))}
      <a href="#contact">Your turn. What are you working on? <ArrowRight size={16}/></a>
    </section>
  );
}
