import {useRef} from "react";
import {motion,useMotionValue,useSpring,useTransform} from "framer-motion";
import {GraduationCap,Code2,Brain,Eye} from "lucide-react";
import {Reveal,Wrap} from "./ui";import {projects,skills} from "../data";

const tech=new Set(skills.flatMap(s=>s.items)).size;
const stats=[[projects.length,"Projects"],[tech,"Technologies"],["7.12","CGPA · Sem 1–6"],["2027","Graduating"]];
const focus=[
  [Code2,"Full-stack development","JobTrack: React and Django REST Framework with JWT authentication and role-based access control."],
  [Brain,"AI & image processing","Background removal with U²-Net and rembg, served through Flask."],
  [Eye,"Computer vision","Real-time object detection and gesture-controlled hardware with OpenCV, YOLO and MediaPipe."]
];

function Portrait(){
  const ref=useRef(null);
  const mx=useMotionValue(0),my=useMotionValue(0);
  const rx=useSpring(useTransform(my,[-.5,.5],[6,-6]),{stiffness:150,damping:18});
  const ry=useSpring(useTransform(mx,[-.5,.5],[-8,8]),{stiffness:150,damping:18});
  const move=e=>{const r=ref.current.getBoundingClientRect();mx.set((e.clientX-r.left)/r.width-.5);my.set((e.clientY-r.top)/r.height-.5)};
  const reset=()=>{mx.set(0);my.set(0)};
  return(
    <div style={{perspective:1100}}>
      <style>{`.scan{position:absolute;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,#7dd3fc,transparent);box-shadow:0 0 18px #7dd3fc;animation:scan 5.5s ease-in-out infinite}@keyframes scan{0%,100%{top:3%;opacity:0}12%,88%{opacity:.85}50%{top:97%}}`}</style>
      <motion.div ref={ref} onPointerMove={move} onPointerLeave={reset} style={{rotateX:rx,rotateY:ry,transformStyle:"preserve-3d"}} className="hud glass relative p-2">
        <div className="relative overflow-hidden rounded-[8px]">
          <img src="/profile-photo.jpg" alt="Portrait of Amritesh Das" width="400" height="400" className="aspect-square w-full object-cover"/>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10"/>
          <span className="scan" aria-hidden="true"/>
          <p className="tag absolute left-4 top-4 !text-sky-100/90">Amritesh Das</p>
          <p className="tag absolute bottom-4 left-4 !text-sky-100/80">AI &amp; ML · Full-Stack</p>
        </div>
        <div style={{transform:"translateZ(50px)"}} className="glass absolute -left-4 bottom-16 px-4 py-3 shadow-2xl shadow-black/50">
          <p className="font-display text-lg font-bold leading-tight text-white">B.Tech CSE [AIML]</p>
          <p className="tag mt-1 !text-slate-300">2023–2027</p>
        </div>
        <div style={{transform:"translateZ(40px)"}} className="glass absolute -right-3 top-14 flex items-center gap-2 px-4 py-2.5 shadow-2xl shadow-black/50">
          <span className="h-2 w-2 animate-pulse rounded-full bg-sky-300 shadow-[0_0_10px_#7dd3fc]"/><span className="text-sm text-white">Open to work</span>
        </div>
      </motion.div>
    </div>);
}

export default function About(){
  return(<Wrap id="about">
    <div className="grid items-start gap-16 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-24">
      <Reveal className="mx-auto w-full max-w-md px-3 lg:sticky lg:top-28 lg:max-w-none lg:px-0"><Portrait/></Reveal>
      <div>
        <Reveal>
          <p className="tag mb-6">01 — About</p>
          <h2 className="font-display font-bold leading-[.92] tracking-[-0.04em] text-white text-[clamp(2.5rem,5.5vw,5rem)]">How things work, and how to make them useful.</h2>
        </Reveal>
        <Reveal delay={.05} className="mt-10 space-y-5 text-lg leading-relaxed text-slate-300 sm:text-xl">
          <p>AI &amp; ML undergraduate pursuing a B.Tech in Computer Science and Engineering, with hands-on experience in Python, JavaScript, computer vision and web development. I build AI-powered applications with OpenCV, YOLO, MediaPipe and Flask, from real-time object detection to gesture-controlled hardware and responsive web apps.</p>
          <p className="border-l-2 border-sky-300 pl-5 font-display text-2xl font-semibold leading-snug text-white">Build it simply, make it work, then make it better.</p>
          <p className="text-slate-400">Outside of code: Photography, Music</p>
        </Reveal>
        <div className="mt-12 border-t border-sky-300/15">
          {focus.map(([Icon,t,d],i)=>(
            <Reveal key={t} delay={i*.06} className="group flex items-start gap-5 border-b border-sky-300/15 py-6 transition-colors hover:bg-sky-300/[.04]">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg border border-sky-300/25 text-sky-300 transition group-hover:bg-sky-300 group-hover:text-black"><Icon size={22}/></span>
              <div><h3 className="font-display text-2xl font-bold tracking-tight text-white">{t}</h3><p className="mt-1 text-slate-400">{d}</p></div>
            </Reveal>))}
        </div>
        <Reveal className="glass mt-8 flex items-start gap-4 p-6">
          <GraduationCap className="mt-1 shrink-0 text-sky-300"/>
          <div><h3 className="font-display text-xl font-bold leading-tight text-white">B.Tech in Computer Science and Engineering (AI &amp; ML)</h3>
            <p className="mt-1 text-slate-400">College of Engineering &amp; Management, Kolaghat · 2023–2027</p>
            <p className="tag mt-3 !text-sky-100">CGPA 7.12 · Sem 1–6</p>
            <p className="mt-3 text-sm text-slate-500">Basudebpur H.P. Institution: WBBSE 95% (2021), WBCHSE 66% (2023)</p></div>
        </Reveal>
      </div>
    </div>
    <Reveal className="mt-24 grid grid-cols-2 border-y border-sky-300/15 md:grid-cols-4">
      {stats.map(([n,l])=><div key={l} className="border-sky-300/15 px-4 py-7 sm:px-5 sm:py-10 md:border-l md:first:border-l-0"><div className="text-grad font-display font-bold leading-none tracking-tighter text-[clamp(3rem,7vw,6rem)]">{n}</div><div className="tag mt-3 !text-slate-400">{l}</div></div>)}
    </Reveal>
  </Wrap>);
}
