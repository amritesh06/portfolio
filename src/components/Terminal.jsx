import {useEffect,useState} from "react";
const items=[
  {t:"cmd",text:"whoami"},{t:"out",text:"Amritesh Das — AI & ML undergraduate"},
  {t:"cmd",text:"cat stack.txt"},{t:"out",text:"Python · Java · JavaScript · SQL\nReact · Django · Flask\nOpenCV · MediaPipe · YOLOv8"},
  {t:"cmd",text:"ls projects/"},{t:"out",text:"JobTrack  College-RAG-Assistant  BG-Remover\nMovie-Hub  Sorting-Visualizer  Gesture-Control"},
  {t:"cmd",text:"status"},{t:"out",text:"● available for opportunities"}
];
const Cursor=()=><span className="term-cursor"/>;
export default function Terminal(){
  const reduce=typeof matchMedia!=="undefined"&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [step,setStep]=useState(reduce?items.length:0);const [n,setN]=useState(0);
  useEffect(()=>{
    if(step>=items.length)return;const it=items[step];let id;
    if(it.t==="out")id=setTimeout(()=>setStep(s=>s+1),200);
    else if(n<it.text.length)id=setTimeout(()=>setN(n+1),n===0?600:45);
    else id=setTimeout(()=>{setStep(s=>s+1);setN(0)},300);
    return()=>clearTimeout(id);
  },[step,n]);
  return(
    <div className="glass overflow-hidden font-mono text-sm shadow-2xl shadow-sky-500/10">
      <style>{`.term-cursor{display:inline-block;width:.55ch;height:1.1em;background:#38bdf8;vertical-align:-.15em;animation:tblink 1s steps(1) infinite}@keyframes tblink{50%{opacity:0}}@media (prefers-reduced-motion:reduce){.term-cursor{animation:none}}`}</style>
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-rose-400/80"/><span className="h-3 w-3 rounded-full bg-amber-300/80"/><span className="h-3 w-3 rounded-full bg-emerald-400/80"/>
        <span className="ml-3 text-xs text-slate-500">amritesh@dev: ~</span>
      </div>
      <div className="sr-only">Amritesh Das, AI and ML undergraduate. Stack: Python, Java, JavaScript, SQL, React, Django, Flask, OpenCV, MediaPipe, YOLOv8. Available for opportunities.</div>
      <div aria-hidden="true" className="min-h-[19rem] space-y-1.5 p-5 leading-relaxed">
        {items.map((it,i)=>{
          if(i>step)return null;
          if(it.t==="out")return i<step?<p key={i} className="whitespace-pre-wrap text-slate-400">{it.text}</p>:null;
          return <p key={i} className="text-slate-100"><span className="text-emerald-400">$ </span>{i<step?it.text:it.text.slice(0,n)}{i===step&&<Cursor/>}</p>;
        })}
        {step>=items.length&&<p><span className="text-emerald-400">$ </span><Cursor/></p>}
      </div>
    </div>);
}
