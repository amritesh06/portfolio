import {motion} from "framer-motion";import {Briefcase,Bot,ImageOff,Film,BarChart3,Hand,Github,ExternalLink} from "lucide-react";import {Wrap,Heading} from "./ui";import {projects} from "../data";
const I={Briefcase,Bot,ImageOff,Film,BarChart3,Hand};
const Btn=({href,Icon,label})=>href
  ?<a href={href} target="_blank" rel="noreferrer" className="btn btn-ghost !py-2"><Icon size={15}/>{label}</a>
  :<span className="btn !py-2 cursor-not-allowed border border-dashed border-sky-300/20 text-slate-500" title="Link not added yet"><Icon size={15}/>{label} · soon</span>;
export default function Projects(){
  return(<Wrap id="projects">
    <Heading n="03" label="Projects" title="Selected work" sub="Things I've built to learn, and to use."/>
    <div className="border-t border-sky-300/15">
      {projects.map((p,i)=>{const Icon=I[p.icon];return(
        <motion.article key={p.title} initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-80px"}} transition={{duration:.7}} whileHover="hover"
          className="group grid gap-6 border-b border-sky-300/15 py-10 transition-colors hover:bg-sky-300/[.04] sm:py-14 lg:grid-cols-[5rem_1fr_15rem] lg:gap-10">
          <span className="outline-text font-display text-5xl font-bold lg:text-6xl">{String(i+1).padStart(2,"0")}</span>
          <div>
            <h3 className="font-display font-bold leading-[.95] tracking-[-0.03em] text-white transition-transform duration-500 group-hover:translate-x-2 text-[clamp(2rem,5vw,4.5rem)]">{p.title}</h3>
            <p className="mt-4 max-w-2xl text-lg text-slate-400">{p.desc}</p>
            <ul className="mt-5 flex flex-wrap gap-2">{p.tech.map(t=><li key={t} className="border border-sky-300/20 px-3 py-1 font-mono text-sm text-sky-100/80">{t}</li>)}</ul>
            <div className="mt-6 flex flex-wrap gap-3"><Btn href={p.github} Icon={Github} label="GitHub"/><Btn href={p.demo} Icon={ExternalLink} label="Live Demo"/></div>
          </div>
          <div className="hud grid h-40 place-items-center overflow-hidden rounded-lg border border-sky-300/20 lg:h-44" style={{background:`linear-gradient(135deg,hsl(${p.hue} 70% 24%),#02060f)`}}>
            <motion.div variants={{hover:{scale:1.2,rotate:-6}}} className="text-white/90"><Icon size={56} strokeWidth={1.2}/></motion.div>
          </div>
        </motion.article>);})}
    </div>
  </Wrap>);
}
