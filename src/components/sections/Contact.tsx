import { Mail, Send } from "lucide-react";
import Resume from "../Resume";
import Pigeon from "../Pigeon";

export default function Contact() {
  return (
    <section className="zone contact" id="contact">
      <div>
        <h2>Get in touch<span className="accent">.</span></h2>
        <p>Have an internship in mind, a project idea or a question about my work? I’d love to hear from you.</p>
        <a className="mail-button" href="mailto:agarwal.sparsh19@outlook.com"><Mail size={19}/> Mail</a>
        <div className="social">
          <Resume />
          <a href="https://github.com/SparshAg19" target="_blank" rel="noopener">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/sparsh-agarwal19" target="_blank" rel="noopener">LinkedIn ↗</a>
        </div>
      </div>
      <div className="post">
        <form id="letter" method="post" aria-labelledby="letter-heading">
          <div className="stamp" aria-hidden="true"><Pigeon/></div>
          <h3 id="letter-heading">Write me a message</h3>
          <label htmlFor="reply">Your email <span>(optional, for a reply)</span></label>
          <input id="reply" name="reply_email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.com"/>
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows={4} required maxLength={2000} placeholder="Hey Sparsh, …"/>
          <div className="line">
            <span className="tiny">To Sparsh · Vellore</span>
            <button type="submit">Send message <Send size={16}/></button>
          </div>
        </form>
        <div className="delivery" aria-hidden="true">
          <Pigeon/>
          <div className="scroll-paper"><i/></div>
        </div>
        <div className="received" hidden>
          <h3>Message sent<span className="accent">.</span></h3>
          <p>Thanks for writing to me!</p>
          <button id="again">Write another message</button>
        </div>
        <p id="delivery-status" role="status" aria-live="polite"/>
      </div>
    </section>
  );
}
