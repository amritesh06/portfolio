import {motion} from "framer-motion";
export const Reveal=({children,delay=0,className=""})=>(
  <motion.div className={className} initial={{opacity:0,y:36}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-60px"}} transition={{duration:.8,delay,ease:[.16,1,.3,1]}}>{children}</motion.div>);
export const Wrap=({id,children})=>(<section id={id} className="relative mx-auto max-w-7xl 2xl:max-w-[1480px] px-5 sm:px-8 py-20 sm:py-32 lg:py-44">{children}</section>);
export const Heading=({n,label,title,sub})=>(
  <Reveal className="mb-10 sm:mb-16 lg:mb-24 max-w-6xl">
    {label&&<p className="tag mb-6">{n} — {label}</p>}
    <h2 className="font-display font-bold leading-[.9] tracking-[-0.04em] text-white text-[clamp(2.75rem,8vw,7.5rem)]">{title}</h2>
    {sub&&<p className="mt-6 max-w-2xl text-xl text-slate-400">{sub}</p>}
  </Reveal>);
