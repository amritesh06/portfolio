import {motion} from "framer-motion";import {ArrowDown,Download,Github,Linkedin} from "lucide-react";import {links} from "../data";
const ok=u=>u&&!u.startsWith("[");
export default function Hero(){
  const up=d=>({initial:{opacity:0,y:40},animate:{opacity:1,y:0},transition:{duration:.9,delay:d,ease:[.16,1,.3,1]}});
  return(
    <section id="home" className="relative flex min-h-[100svh] items-end pb-20 pt-28 sm:pb-24 sm:pt-36">
      <div className="mx-auto w-full max-w-7xl 2xl:max-w-[1480px] px-5 sm:px-8">
        <motion.p {...up(0)} className="tag inline-flex items-center gap-3"><span className="h-2 w-2 animate-pulse rounded-full bg-sky-300 shadow-[0_0_12px_#7dd3fc]"/>Available for opportunities</motion.p>
        <motion.h1 {...up(.1)} className="mt-6 font-display font-bold leading-[.86] tracking-[-0.05em] text-white text-[clamp(2.5rem,10vw,11rem)]">Building Digital<br/>Experiences</motion.h1>
        <motion.p {...up(.2)} className="text-grad mt-5 font-display font-semibold leading-none tracking-tight text-[clamp(1.35rem,4.6vw,4.5rem)]">Through Code &amp; Creativity.</motion.p>
        <motion.p {...up(.3)} className="mt-8 max-w-2xl text-lg text-slate-300 sm:text-xl">I'm Amritesh Das, an AI &amp; ML undergraduate and aspiring Full-Stack Developer passionate about building intelligent applications and meaningful digital experiences.</motion.p>
        <motion.div {...up(.4)} className="mt-10 flex flex-wrap items-center gap-3">
          <a href="#projects" className="btn btn-primary">View My Projects</a>
          <a href={links.resume} download className="btn btn-ghost"><Download size={16}/>Download Resume</a>
          <a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="btn btn-ghost !px-3.5"><Github size={18}/></a>
          {ok(links.linkedin)&&<a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="btn btn-ghost !px-3.5"><Linkedin size={18}/></a>}
        </motion.div>
      </div>
      <a href="#about" aria-label="Scroll to About" className="absolute bottom-6 right-6 hidden text-sky-300/70 sm:block hover:text-white sm:right-10"><ArrowDown className="animate-bounce"/></a>
    </section>);
}
