import {useEffect,useState} from "react";import {motion} from "framer-motion";import {Menu,X} from "lucide-react";import {nav} from "../data";
export default function Nav(){
  const [active,setActive]=useState("home");const [open,setOpen]=useState(false);
  useEffect(()=>{
    const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setActive(e.target.id)),{rootMargin:"-45% 0px -50% 0px"});
    nav.forEach(n=>{const el=document.getElementById(n.toLowerCase());el&&o.observe(el)});return()=>o.disconnect();
  },[]);
  return(
    <header className="fixed inset-x-0 top-[max(1rem,env(safe-area-inset-top))] z-50 px-3 sm:px-4">
      <nav aria-label="Primary" className="glass mx-auto flex max-w-4xl items-center justify-between !rounded-full px-4 py-2.5 sm:px-6 sm:py-3">
        <a href="#home" className="font-display text-lg font-bold tracking-tight text-white">Amritesh<span className="text-sky-300">.dev</span></a>
        <ul className="hidden items-center gap-1 md:flex">
          {nav.map(n=>{const id=n.toLowerCase();return(
            <li key={n}><a href={`#${id}`} aria-current={active===id?"page":undefined} className={`relative block rounded-full px-4 py-1.5 text-sm transition-colors ${active===id?"text-sky-100":"text-slate-400 hover:text-white"}`}>
              {active===id&&<motion.span layoutId="pill" className="absolute inset-0 rounded-full border border-sky-300/40 bg-sky-300/15" transition={{type:"spring",stiffness:380,damping:32}}/>}
              <span className="relative">{n}</span></a></li>);})}
        </ul>
        <button className="text-white md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      </nav>
      {open&&<motion.ul initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} className="glass mx-auto mt-2 max-h-[75svh] max-w-4xl overflow-y-auto p-3 md:hidden">
        {nav.map(n=><li key={n}><a href={`#${n.toLowerCase()}`} onClick={()=>setOpen(false)} className={`block rounded-lg px-4 py-3 text-lg ${active===n.toLowerCase()?"bg-sky-300/15 text-sky-100":"text-slate-300"}`}>{n}</a></li>)}
      </motion.ul>}
    </header>);
}
