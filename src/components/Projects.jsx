import {useState} from "react";
import {AnimatePresence,motion} from "framer-motion";
import {Briefcase,Bot,ImageOff,Film,BarChart3,Hand,FileText,Palette,Github,ExternalLink,ArrowLeft,ArrowRight} from "lucide-react";
import {Wrap,Heading,Reveal} from "./ui";import {projects} from "../data";

const I={Briefcase,Bot,ImageOff,Film,BarChart3,Hand,FileText,Palette};
const pad=n=>String(n).padStart(2,"0");
const Btn=({href,Icon,label})=>href
  ?<a href={href} target="_blank" rel="noreferrer" className="btn btn-primary !py-2.5"><Icon size={16}/>{label}</a>
  :<span className="btn cursor-not-allowed border border-dashed border-sky-300/25 !py-2.5 text-slate-500" title="Link not added yet"><Icon size={16}/>{label} · soon</span>;

// Set `image: "/projects/name.png"` on a project in data.js to show a real screenshot instead.
function Visual({p,Icon}){
  return(
    <div className="relative aspect-[16/10] overflow-hidden rounded-lg" style={{background:`radial-gradient(70% 90% at 50% 40%,hsl(${p.hue} 85% 40% / .55),transparent 70%),linear-gradient(160deg,hsl(${p.hue} 60% 15%),#02060f)`}}>
      {p.image?<img src={p.image} alt={`${p.title} preview`} loading="lazy" className="h-full w-full object-cover"/>:<>
        <div className="absolute inset-0 opacity-50" style={{backgroundImage:"linear-gradient(rgba(125,211,252,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(125,211,252,.12) 1px,transparent 1px)",backgroundSize:"32px 32px",WebkitMaskImage:"radial-gradient(circle at 50% 50%,#000 20%,transparent 75%)",maskImage:"radial-gradient(circle at 50% 50%,#000 20%,transparent 75%)"}}/>
        <svg viewBox="0 0 200 200" aria-hidden="true" className="absolute inset-0 m-auto h-[92%]">
          <g className="pj-spin"><circle cx="100" cy="100" r="86" fill="none" stroke="rgba(125,211,252,.45)" strokeWidth=".6" strokeDasharray="2 7"/></g>
          <g className="pj-spin-r"><circle cx="100" cy="100" r="68" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth=".6" strokeDasharray="30 12 4 12"/></g>
          <circle cx="100" cy="100" r="50" fill="none" stroke="rgba(125,211,252,.25)" strokeWidth=".6"/>
        </svg>
        <div className="absolute inset-0 grid place-items-center text-white drop-shadow-[0_0_24px_rgba(125,211,252,.8)]"><Icon size={64} strokeWidth={1.1}/></div>
      </>}
      <span className="pj-scan" aria-hidden="true"/>
      <span className="tag absolute left-4 top-3 !text-sky-100/80">PRJ-{pad(projects.indexOf(p)+1)}</span>
    </div>);
}

export default function Projects(){
  const [i,setI]=useState(0);
  const go=n=>{const k=(n+projects.length)%projects.length;setI(k);document.getElementById(`tab-${k}`)?.focus()};
  const onKey=e=>{
    if(e.key==="ArrowDown"||e.key==="ArrowRight"){e.preventDefault();go(i+1)}
    if(e.key==="ArrowUp"||e.key==="ArrowLeft"){e.preventDefault();go(i-1)}
  };
  const p=projects[i],Icon=I[p.icon]||Briefcase;
  return(<Wrap id="projects">
    <style>{`.pj-spin{transform-origin:100px 100px;animation:pjs 40s linear infinite}.pj-spin-r{transform-origin:100px 100px;animation:pjs 28s linear infinite reverse}@keyframes pjs{to{transform:rotate(360deg)}}.pj-scan{position:absolute;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,#7dd3fc,transparent);box-shadow:0 0 14px #7dd3fc;animation:pjscan 6s ease-in-out infinite}@keyframes pjscan{0%,100%{top:4%;opacity:0}15%,85%{opacity:.8}50%{top:96%}}`}</style>
    <Heading n="03" label="Projects" title="Selected work" sub="Select a project to open its file."/>
    <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-14">
      <Reveal className="min-w-0">
        <div role="tablist" aria-label="Projects" aria-orientation="vertical" onKeyDown={onKey}
          className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 lg:flex-col lg:gap-0">
          {projects.map((q,k)=>{const on=k===i;return(
            <button key={q.title} id={`tab-${k}`} role="tab" aria-selected={on} aria-controls="proj-panel" tabIndex={on?0:-1} onClick={()=>setI(k)}
              className={`relative flex shrink-0 items-baseline gap-3 rounded-full border px-4 py-2.5 text-left transition-colors lg:gap-4 lg:rounded-none lg:border-0 lg:border-b lg:border-sky-300/15 lg:py-5 lg:pl-6 ${on?"border-sky-300/50 bg-sky-300/15 text-white lg:bg-transparent":"border-sky-300/20 text-slate-400 hover:text-slate-100"}`}>
              {on&&<motion.span layoutId="pj-bar" className="absolute hidden bg-sky-300 shadow-[0_0_12px_#7dd3fc] lg:left-0 lg:block lg:inset-y-0 lg:w-0.5"/>}
              <span className={`tag ${on?"":"!text-slate-600"}`}>{pad(k+1)}</span>
              <span className="whitespace-nowrap font-display font-bold leading-none tracking-tight text-base sm:text-lg lg:whitespace-normal lg:text-[clamp(1.5rem,2.6vw,2.75rem)]">{q.title}</span>
            </button>);})}
        </div>
      </Reveal>
      <Reveal delay={.08} className="min-w-0">
        <div id="proj-panel" role="tabpanel" aria-labelledby={`tab-${i}`} className="hud glass p-3 lg:sticky lg:top-28">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={i} initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} transition={{duration:.28}}>
              <Visual p={p} Icon={Icon}/>
              <div className="p-4 sm:p-6">
                <h3 className="font-display font-bold leading-[.95] tracking-[-0.03em] text-white text-[clamp(1.75rem,4vw,3.5rem)]">{p.title}</h3>
                <p className="mt-4 text-lg text-slate-300">{p.desc}</p>
                <dl className="mt-6 grid grid-cols-1 gap-px min-[440px]:grid-cols-3 overflow-hidden rounded-lg border border-sky-300/15 bg-sky-300/15 text-left">
                  {[["File",`PRJ-${pad(i+1)}`],["Stack",`${p.tech.length} technologies`],["Links",p.github||p.demo?"Available":"Pending"]].map(([k,v])=>(
                    <div key={k} className="bg-black/60 px-3 py-3"><dt className="tag !text-[10px] !text-slate-500">{k}</dt><dd className="mt-1 font-mono text-sm text-sky-100">{v}</dd></div>))}
                </dl>
                <ul className="mt-6 flex flex-wrap gap-2">{p.tech.map(t=><li key={t} className="border border-sky-300/20 bg-sky-300/[.06] px-3 py-1 font-mono text-sm text-sky-100/90">{t}</li>)}</ul>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Btn href={p.github} Icon={Github} label="GitHub"/><Btn href={p.demo} Icon={ExternalLink} label="Live Demo"/>
                  <div className="ml-auto flex gap-2">
                    <button onClick={()=>go(i-1)} aria-label="Previous project" className="btn btn-ghost !px-3 !py-2.5"><ArrowLeft size={16}/></button>
                    <button onClick={()=>go(i+1)} aria-label="Next project" className="btn btn-ghost !px-3 !py-2.5"><ArrowRight size={16}/></button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </div>
  </Wrap>);
}