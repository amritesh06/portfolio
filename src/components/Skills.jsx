import {motion} from "framer-motion";import {Code2,Layout,Server,Brain,Wrench,Database,BookOpen} from "lucide-react";import {Wrap,Heading} from "./ui";import {skills} from "../data";
const I={Code2,Layout,Server,Brain,Wrench,Database,BookOpen};
export default function Skills(){
  return(<Wrap id="skills">
    <Heading n="02" label="Skills" title="Skills & technologies" sub="The tools I reach for across the stack."/>
    <div className="grid md:grid-cols-3 gap-4">
      {skills.map((s,i)=>{const Icon=I[s.icon];return(
        <motion.div key={s.group} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.07}}
          whileHover={{y:-4}} className={`glass hud p-5 sm:p-7 ${s.wide?"md:col-span-2":""}`}>
          <div className="flex items-center gap-3 text-white"><Icon size={20} className="text-sky-400"/><h3 className="font-display text-3xl font-bold tracking-tight text-white">{s.group}</h3></div>
          <ul className="mt-5 flex flex-wrap gap-2">{s.items.map(t=><li key={t} className="border border-sky-300/20 px-3 py-1 font-mono text-sm text-sky-100/80 transition hover:bg-sky-300/15 hover:text-white">{t}</li>)}</ul>
        </motion.div>);})}
    </div>
  </Wrap>);
}
