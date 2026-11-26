import {Reveal,Wrap,Heading} from "./ui";import {timeline} from "../data";
export default function Experience(){
  return(<Wrap id="experience">
    <Heading n="04" label="Experience" title="Experience & achievements" sub="Verified entries only. Replace the dashed placeholders with your own."/>
    <ol className="relative ml-3 border-l border-sky-300/25 space-y-10">
      {timeline.map((t,i)=>(
        <Reveal key={i} delay={i*.05} className="relative pl-8">
          <span className={`absolute -left-[7px] top-2 h-3 w-3 rounded-full ${t.placeholder?"bg-ink border border-slate-600":"bg-sky-300 shadow-[0_0_14px_#7dd3fc]"}`}/>
          <li className={`list-none ${t.placeholder?"rounded-2xl border border-dashed border-white/10 p-5":""}`}>
            <p className="tag">{t.when}</p>
            <h3 className="mt-1 font-display text-3xl font-bold tracking-tight text-white">{t.title}</h3>
            <p className="text-slate-400">{t.org}</p><p className="mt-1 text-sm text-slate-500">{t.note}</p>
          </li>
        </Reveal>))}
    </ol>
  </Wrap>);
}
