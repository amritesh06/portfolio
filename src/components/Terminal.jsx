import {useEffect,useRef,useState} from "react";
import {links,skills,projects} from "../data";

const ok=u=>u&&!u.startsWith("[");
const SECTIONS=["home","about","skills","projects","terminal","contact"];
const intro="Amritesh Das — AI & ML undergraduate and aspiring Full-Stack Developer.";

const cmds={
  help:()=>["Commands:","  about        who I am","  education    degree and years","  skills [area]  e.g. skills frontend","  projects     list all projects","  project <n|name>  details, e.g. project 2","  contact      how to reach me","  open <github|linkedin|resume>","  goto <section>  jump to a page section","  ls, history, date, echo, clear"],
  about:()=>[intro,"Interested in full-stack development, artificial intelligence and computer vision."],
  whoami:()=>[intro],
  education:()=>["B.Tech in Computer Science and Engineering (AI & ML)","College of Engineering & Management, Kolaghat · 2023–2027","CGPA (Sem 1–6): 7.12","Basudebpur H.P. Institution: WBBSE 95% (2021), WBCHSE 66% (2023)"],
  skills:([q])=>{
    const g=q?skills.filter(s=>s.group.toLowerCase().includes(q.toLowerCase())):skills;
    return g.length?g.map(s=>`${s.group}: ${s.items.join(", ")}`):[`No skill area matches '${q}'. Try: ${skills.map(s=>s.group.split(" ")[0].toLowerCase()).join(", ")}`];
  },
  projects:()=>[...projects.map((p,i)=>`${i+1}. ${p.title} — ${p.tech.join(", ")}`),"Type 'project <number>' for details."],
  project:([q,...r])=>{
    const key=[q,...r].filter(Boolean).join(" ").toLowerCase();
    if(!key)return ["Usage: project <number|name>"];
    const p=/^\d+$/.test(key)?projects[+key-1]:projects.find(x=>x.title.toLowerCase().includes(key));
    if(!p)return [`No project matches '${key}'. Type 'projects' to see the list.`];
    return [p.title,p.desc,`Tech: ${p.tech.join(", ")}`,`GitHub: ${p.github||"link coming soon"}`,`Demo: ${p.demo||"link coming soon"}`];
  },
  contact:()=>[`Email: ${ok(links.email)?links.email:"not added yet"}`,`GitHub: ${links.github}`,`LinkedIn: ${ok(links.linkedin)?links.linkedin:"not added yet"}`],
  open:([t])=>{
    const url={github:links.github,linkedin:ok(links.linkedin)&&links.linkedin,resume:links.resume}[(t||"").toLowerCase()];
    if(!t)return ["Usage: open <github|linkedin|resume>"];
    if(!url)return [`'${t}' isn't available yet.`];
    window.open(url,"_blank","noopener");return [`Opening ${url}`];
  },
  goto:([s])=>{
    const id=(s||"").toLowerCase();
    if(!SECTIONS.includes(id))return [`Usage: goto <${SECTIONS.join("|")}>`];
    document.getElementById(id)?.scrollIntoView({behavior:"smooth"});return [`Scrolling to ${id}…`];
  },
  ls:()=>[SECTIONS.join("  ")],
  date:()=>[new Date().toString()],
  echo:a=>[a.join(" ")],
  sudo:()=>["Nice try. No root access here."]
};
const NAMES=[...Object.keys(cmds),"history","clear"];
const chips=["help","projects","skills","education","contact"];

export default function Terminal(){
  const [log,setLog]=useState([{intro:true,out:["Welcome. Ask me anything about my work.","Type 'help' to see the commands, or tap one below.","Try: projects, project 2, skills ai, open github"]}]);
  const [val,setVal]=useState("");const [hist,setHist]=useState([]);const [idx,setIdx]=useState(-1);
  const body=useRef(null),input=useRef(null);
  useEffect(()=>{if(body.current)body.current.scrollTop=body.current.scrollHeight},[log]);

  const run=raw=>{
    const line=raw.trim();setVal("");setIdx(-1);
    if(!line){setLog(l=>[...l,{cmd:"",out:[]}]);return}
    setHist(h=>[...h,line]);
    const [c,...a]=line.split(/\s+/),name=c.toLowerCase();
    if(name==="clear"){setLog([]);return}
    let out;
    try{
      if(name==="history")out=hist.length?hist.map((h,i)=>`${i+1}  ${h}`):["No history yet."];
      else if(Object.hasOwn(cmds,name))out=cmds[name](a);
      else out=[`command not found: ${c}. Type 'help'.`];
    }catch{out=["Something went wrong running that command."]}
    setLog(l=>[...l,{cmd:line,out}]);
  };
  const onKey=e=>{
    if(e.key==="ArrowUp"&&hist.length){e.preventDefault();const i=idx<0?hist.length-1:Math.max(0,idx-1);setIdx(i);setVal(hist[i])}
    else if(e.key==="ArrowDown"&&idx>=0){e.preventDefault();const i=idx+1;if(i>=hist.length){setIdx(-1);setVal("")}else{setIdx(i);setVal(hist[i])}}
    else if(e.key==="Tab"&&val&&!val.includes(" ")){e.preventDefault();const m=NAMES.filter(n=>n.startsWith(val.toLowerCase()));if(m.length===1)setVal(m[0])}
  };
  return(
    <div className="glass overflow-hidden font-mono text-sm shadow-2xl shadow-sky-500/10" onClick={()=>window.getSelection()?.toString()||input.current?.focus({preventScroll:true})}>
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-rose-400/80"/><span className="h-3 w-3 rounded-full bg-amber-300/80"/><span className="h-3 w-3 rounded-full bg-emerald-400/80"/>
        <span className="ml-3 text-xs text-slate-500">amritesh@dev: ~</span>
      </div>
      <div ref={body} role="log" aria-live="polite" className="h-[22rem] overflow-y-auto space-y-3 p-5 leading-relaxed">
        {log.map((e,i)=>(
          <div key={i}>
            {!e.intro&&<p className="text-slate-100"><span className="text-sky-400">$ </span>{e.cmd}</p>}
            {e.out.map((l,j)=><p key={j} className={`whitespace-pre-wrap break-words ${e.intro?"text-sky-400":"text-slate-400"}`}>{l}</p>)}
          </div>))}
      </div>
      <form onSubmit={e=>{e.preventDefault();run(val)}} className="flex items-center gap-2 border-t border-white/10 px-5 py-3">
        <label htmlFor="term-input" className="text-sky-400">$</label>
        <input id="term-input" ref={input} value={val} onChange={e=>setVal(e.target.value)} onKeyDown={onKey}
          aria-label="Terminal command" autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false}
          placeholder="type a command…" className="min-w-0 flex-1 bg-transparent text-[16px] sm:text-sm text-slate-100 caret-sky-400 outline-none placeholder:text-slate-600"/>
      </form>
      <div className="flex flex-wrap gap-2 border-t border-white/10 px-5 py-3">
        {chips.map(c=><button key={c} type="button" onClick={()=>run(c)} className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300 transition hover:bg-sky-400/15 hover:text-white">{c}</button>)}
      </div>
    </div>);
}
