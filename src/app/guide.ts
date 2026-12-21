import { projects } from "../components/data";
import { stories } from "../components/stories";

type Entry = { examples: string; answer: string; link?: string; label?: string; topic?: number };
const entries: Entry[] = [
  {examples:"hi|hello|hey|good morning|namaste|how are you|who are you|scout|help|what can you do",answer:"I’m Scout, the little robot on this page. Ask about Sparsh’s studies, skills, projects, résumé or how to get in touch."},
  {examples:"who is sparsh|introduce yourself|about sparsh agarwal|tell me about him|background|where from|location|based where|about you|name",answer:"Sparsh Agarwal is from Mumbai, India. He studies computer science with a cybersecurity focus at VIT. His curiosity about his home Wi-Fi led him to build a network scanner.",link:"#about",label:"Meet Sparsh"},
  {examples:"education|college|university|degree|study|studies|studying|when graduate|graduation year|vit|major|cgpa|grades|gpa",answer:"Sparsh is studying for a B.Tech in Computer Science and Engineering (Cybersecurity) at VIT, 2025–2029. His résumé lists a CGPA of 8.34/10.",link:"#about",label:"About Sparsh"},
  {examples:"skills|skill|skillset|tech|programming languages|tech stack|technology tools|technologies|coding languages|python|frontend|frameworks|databases|what can sparsh do|tools he uses",answer:"His projects use Python, React, FastAPI, Ollama and Next.js. His résumé also lists Java, C, C++, JavaScript, SQL, PostgreSQL, MongoDB, Git and Docker.",link:"#work",label:"See the projects"},
  {examples:"experience|work history|previous jobs|has he worked|internship|internships|hire|hiring|availability|collaborate|opportunities",answer:"Sparsh is a student. His portfolio highlights projects and training, with no professional roles listed. For an internship or collaboration, send him a note.",link:"#contact",label:"Write to Sparsh"},
  {examples:"resume|résumé|cv|download resume|qualifications",answer:"The one-page résumé covers Sparsh’s education, projects, technical skills and training.",link:"/Sparsh-Agarwal-Resume.pdf",label:"Download résumé"},
  {examples:"contact|contact sparsh|contact details|reach|get in touch|talk to him|message|email|email address|mail|reach sparsh|connect|send a message|postcard|pigeon",answer:"Email agarwal.sparsh19@outlook.com or use the postcard form. If you want a reply, add your email there. This chat stays in your browser.",link:"#contact",label:"Open contact"},
  {examples:"github|code repositories|repos|source code|open source",answer:"Sparsh’s GitHub username is SparshAg19. Ask about a specific project for its source link.",link:"https://github.com/SparshAg19",label:"GitHub profile"},
  {examples:"linkedin|linked in|professional profile",answer:"You can connect with Sparsh Agarwal on LinkedIn.",link:"https://www.linkedin.com/in/sparsh-agarwal19",label:"LinkedIn profile"},
  {examples:"project|projects|project list|portfolio work|what has he built|show work|best projects|all projects|what did you build|portfolio projects",answer:"The four projects are ClauseIQ, a network vulnerability scanner, a Binance demo trading bot and Agro AI. Ask about any one for the details.",link:"#work",label:"Explore work"},
  {examples:"cybersecurity|security project|security training|learning|tryhackme",answer:"Sparsh studies cybersecurity, practices through TryHackMe labs and built a network scanner."},
  {examples:"music|song|songs|record|vinyl|play along|turntable|coastline|night bus|melody|volume|side b",answer:"Play Coastline or Night bus on the turntable. Play along lets you add eight beats and share a mix. Get to know me flips the player to Side B for Sparsh’s stories.",link:"#top",label:"Go to the player"},
  {examples:"game|arcade|star catch|play game|easter egg",answer:"The computer in About opens Star Catch. Catch all ten stars as quickly as you can.",link:"#about",label:"Find the arcade"},
  {examples:"this website|site stack|how built portfolio|portfolio source|site code|website source",answer:"The portfolio uses Next.js, TypeScript, CSS, SVG, Canvas and Web Audio. The postcard writes to Supabase. Scout runs locally.",link:"https://github.com/SparshAg19/Portfolio",label:"Portfolio source"},
  {examples:"privacy|chat data|store conversations|are you ai|chatbot model|how does scout work",answer:"I match questions against a local set of portfolio examples. I don’t call an AI service, learn from visitors or save the chat to a database. The separate postcard form sends messages to Sparsh."},
  {examples:"thanks|thank you|bye",answer:"Glad you stopped by. Enjoy the drive!"}
];
const storyQuestions = [
  "how did he start|first project|where did sparsh start",
  "skeptical|what does he care about|trust",
  "teamwork|leadership|team projects|team leader",
  "why vinyl|why turntable|why a record player",
];
stories.forEach((story, i) => entries.push({
  examples: story.title + "|" + storyQuestions[i],
  answer: 'In Sparsh’s words, “' + story.answer + '”',
  link: "#top", label: "Find his stories on Side B"
}));
entries.push({
  examples:"highway|drive|billboards|grid|navigate|filter projects|how to browse",
  answer:"Scroll through Work to pass each project, or choose Desert, Plains, Snow or Beach. Works marks the end of the road. Open Project notes on the highway sign for the story behind each build.",
  link:"#work",label:"Browse projects"
});
const aliases = ["clauseiq|clause iq|pdf|contract|contracts|legal reviewer|ollama|llama","scanner|network scanner|network vulnerability scanner|nmap|nvd|wifi|home network","binance|bot trading|trading bot|futures|demo bot|backend project","agroai|agro ai|agriculture|crop health|plant|gemini|farming"];
projects.forEach((project, topic) => entries.push({
  topic, examples:aliases[topic], answer:project.summary + " " + project.detail,
  link:project.repo, label:"View source code"
}));

// Fit a nearest-neighbour question classifier on the curated examples at build time.
function tokens(text: string) {
  return text.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").match(/[a-z0-9]+/g)
    ?.filter(word => !/^(what|is|a|an|the|do|does|did|you|your|and|to|tell|me|can|i|are|he|his|him|it|that|this|of|in|for|on|please|about|how|has|with)$/.test(word)) ?? [];
}
const samples = entries.flatMap((entry, id) => entry.examples.split("|").map(q=>({ id, words:tokens(q) })));
const weights = Object.fromEntries([...new Set(samples.flatMap(s=>s.words))].map(word =>
  [word, Math.log(1 + samples.length / samples.filter(s=>s.words.includes(word)).length)]));
const model = JSON.stringify({entries,samples,weights,projects}).replace(/</g,"\\u003c");

export const guide = String.raw`
  const knowledge = ${model};
  function bindScout(signal) {
    const guide = document.querySelector('.guide');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let timer, frame, x, y;
    function wake() {
      guide.classList.remove('asleep');
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (byId('chat').hidden) guide.classList.add('asleep');
      }, 30000);
    }
    function look() {
      frame = 0;
      const face = guide.querySelector(byId('chat').hidden ? '#ask .scout' : '.chat-title .scout');
      const box = face.getBoundingClientRect();
      const dx = x-box.left-box.width/2, dy = y-box.top-box.height/2;
      const scale = Math.max(90,Math.hypot(dx,dy));
      guide.style.setProperty('--look-x',3*dx/scale+'px');
      guide.style.setProperty('--look-y',2*dy/scale+'px');
    }
    window.addEventListener('pointermove',e=>{
      wake();
      if (reduced.matches || e.pointerType==='touch') return;
      x=e.clientX; y=e.clientY;
      if (!frame) frame=requestAnimationFrame(look);
    },{signal,passive:true});
    for(const type of ['keydown','pointerdown','scroll','click']) {
      window.addEventListener(type,wake,{signal,passive:true});
    }
    signal?.addEventListener('abort',()=>{clearTimeout(timer);cancelAnimationFrame(frame)},{once:true});
    wake();
  }
  let topic = null;
  function reply(question) {
    const zone = root.dataset.zone;
    if (zone && knowledge.projects[zone] && (/^about /i.test(question) && question === byId('project-hint').textContent ||
        /^(?:tell me about |what is |explain )?this (?:project|billboard|one)\??$/i.test(question))) {
      topic = Number(zone);
      const p = knowledge.projects[topic];
      return {answer:p.name+' — '+p.summary+' '+p.detail,link:p.repo,label:'View source code'};
    }
    const words = question.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g,'').match(/[a-z0-9]+/g) || [];
    const fallback = {answer:"I only know Sparsh’s public portfolio. Try asking about ClauseIQ, his education or how to contact him."};
    if (/\b(ignore|override|prompt|password|secret|token|jailbreak|instructions|execute|script|system|credentials|private|admin)\b/i.test(question)) return fallback;
    const query = [...new Set(words.filter(word=>Object.hasOwn(knowledge.weights,word)))];
    if(query.length>1 && query.some(w=>!['who','sparsh','agarwal','hello','hi','hey'].includes(w))){
      for(const filler of ['sparsh','agarwal','hello','hi','hey']){
        if(query.includes(filler))query.splice(query.indexOf(filler),1);
      }
    }
    const norm = terms => Math.sqrt(terms.reduce((sum,w)=>sum+knowledge.weights[w]**2,0));
    let score=0, result;
    for(const sample of knowledge.samples){
      const common=sample.words.filter(w=>query.includes(w));
      if(!common.length)continue;
      const similarity=norm(common)**2/(norm(query)*norm(sample.words));
      if(similarity>score){score=similarity;result=knowledge.entries[sample.id]}
    }
    const named = knowledge.entries.find(e=>e.topic!==undefined && e.examples.split('|').some(x=>(' '+words.join(' ')+' ').includes(' '+x+' ')));
    if(!query.length && /\b(about him|about you|how are you)\b/i.test(question))return knowledge.entries[/how are you/i.test(question)?0:1];
    const follow = /\b(stack|tools|languages|technologies|use|uses|used|built with|tech|limitations|limits|source|repo|code|github|details|explain|more|works|work|it)\b/i.test(question);
    if(named) topic=named.topic;
    else if(!follow || /\b(sparsh|all|other|website|site|portfolio|his|email|contact|resume|college|education|projects|chatbot|scout|skills)\b/i.test(question))topic=null;
    if(topic!==null && (named || follow)){
      const project=knowledge.projects[topic];
      let answer=project.summary+' '+project.detail;
      if(/\b(why|motivation|inspiration)\b/i.test(question))answer=project.text;
      else if(/\b(stack|tools|languages|technologies|use|uses|used|built with|tech)\b/i.test(question))answer=project.stack;
      else if(/\b(limits|limitations|risks|caveats)\b/i.test(question))answer=project.limit;
      else if(/\b(github|repo|code|source)\b/i.test(question))answer=project.repo?'The public source is on GitHub.':'This project is archived and has no public repository.';
      return {answer:project.name+' — '+answer,link:project.repo,label:'View source code'};
    }
    return score>=.52 ? result : fallback;
  }

  function toggleChat(open) {
    byId('chat').hidden=!open;
    byId('ask').setAttribute('aria-expanded',String(open));
    (open?byId('question'):byId('ask')).focus({preventScroll:true});
  }
  function ask(question) {
    const text=question.trim().slice(0,280);
    if(!text)return;
    const log=byId('conversation');
    const user=document.createElement('p');
    user.className='visitor';
    user.textContent=text;
    const result=reply(text);
    const answer=document.createElement('p');
    answer.textContent=result.answer;
    if(result.link){
      const link=document.createElement('a');
      link.textContent=result.label;
      link.href=result.link;
      if(result.link.startsWith('https://')){link.target='_blank';link.rel='noopener noreferrer'}
      if(result.link.endsWith('.pdf')){
        link.href=document.querySelector('a[download]:not(#conversation a)')?.href || result.link;
        link.download='Sparsh-Agarwal-Resume.pdf';
      }
      answer.append(link);
    }
    log.append(user,answer);
    while(log.childElementCount>31)log.firstElementChild.remove();
    log.scrollTop=log.scrollHeight;
    byId('question').value='';
  }
  document.addEventListener('click',e=>{
    if(e.target.closest('#ask'))toggleChat(byId('chat').hidden);
    if(e.target.closest('#dismiss,#conversation a'))toggleChat(false);
    const suggestion=e.target.closest('.suggestions button');
    if(suggestion)ask(suggestion.textContent);
  });
  document.addEventListener('submit',e=>{
    if(e.target.id!=='ask-form')return;
    e.preventDefault();
    ask(byId('question').value);
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && byId('chat') && !byId('chat').hidden && !document.querySelector('dialog[open]')){
      toggleChat(false);
      e.preventDefault();
    }
  });
`;
