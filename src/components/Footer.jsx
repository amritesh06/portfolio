import {ArrowUp,Github,Linkedin} from "lucide-react";import {links} from "../data";
export default function Footer(){
  const li=links.linkedin&&!links.linkedin.startsWith("[");
  return(<footer className="relative z-10 border-t border-white/10 px-5 py-10">
    <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-5 text-sm text-slate-500">
      <p className="font-display text-white">Amritesh<span className="text-sky-400">.dev</span></p>
      <p>© {new Date().getFullYear()} Amritesh Das. All rights reserved.</p>
      <div className="flex items-center gap-4">
        <a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-white"><Github size={18}/></a>
        {li&&<a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-white"><Linkedin size={18}/></a>}
        <button onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} aria-label="Back to top" className="glass rounded-full p-2.5 text-white hover:-translate-y-1 transition"><ArrowUp size={16}/></button>
      </div>
    </div>
  </footer>);
}
