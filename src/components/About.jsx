import {GraduationCap} from "lucide-react";import {Reveal,Wrap,Heading} from "./ui";import {projects,skills} from "../data";
const stats=[[projects.length,"Featured projects"],[skills.length,"Skill areas"],[skills.reduce((a,s)=>a+s.items.length,0),"Technologies"],["2027","Graduating"]];
export default function About(){
  return(<Wrap id="about">
    <Heading n="01" label="About" title="How things work, and how to make them useful."/>
    <div className="grid gap-14 lg:grid-cols-[1fr_22rem]">
      <Reveal className="space-y-6 text-xl leading-relaxed text-slate-300 sm:text-2xl">
        <p>I'm a developer interested in full-stack development, artificial intelligence and computer vision. I enjoy taking an idea from a model or a sketch to something people can actually open and use.</p>
        <p>My work spans React front ends, Django and Flask back ends, and ML projects built with OpenCV, MediaPipe and LangChain.</p>
        <p className="text-white">Philosophy: build it simply, make it work, then make it better.</p>
        <p className="text-slate-400">Outside of code: [ADD YOUR INTERESTS]</p>
      </Reveal>
      <Reveal delay={.1} className="space-y-5">
        <div className="hud glass"><img src="/profile-photo.jpg" alt="Portrait of Amritesh Das" loading="lazy" className="aspect-[4/5] w-full rounded-[9px] object-cover"/></div>
        <div className="glass p-6">
          <GraduationCap className="text-sky-300"/>
          <h3 className="mt-4 font-display text-2xl font-bold leading-tight text-white">B.Tech in Computer Science and Engineering (AI &amp; ML)</h3>
          <p className="mt-2 text-slate-400">College of Engineering &amp; Management, Kolaghat</p>
          <p className="tag mt-3">2023–2027</p>
        </div>
      </Reveal>
    </div>
    <Reveal className="mt-24 grid grid-cols-2 border-y border-sky-300/15 md:grid-cols-4">
      {stats.map(([n,l])=><div key={l} className="border-sky-300/15 px-5 py-10 md:border-l md:first:border-l-0"><div className="text-grad font-display font-bold leading-none tracking-tighter text-[clamp(3rem,7vw,6rem)]">{n}</div><div className="tag mt-3 !text-slate-400">{l}</div></div>)}
    </Reveal>
  </Wrap>);
}
