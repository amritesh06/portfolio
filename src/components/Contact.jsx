import {useState} from "react";import {Mail,Github,Linkedin,Send} from "lucide-react";import {Reveal,Wrap} from "./ui";import {links} from "../data";
const FORM_ID=import.meta.env.VITE_FORMSPREE_ID;
const ok=u=>u&&!u.startsWith("[");
const fields=[["name","Name","text"],["email","Email","email"],["message","Message","textarea"]];
export default function Contact(){
  const [v,setV]=useState({name:"",email:"",message:""});const [err,setErr]=useState({});const [st,setSt]=useState("idle");
  const validate=()=>{const e={};
    if(v.name.trim().length<2)e.name="Enter your name.";
    if(!/^\S+@\S+\.\S+$/.test(v.email))e.email="Enter a valid email address.";
    if(v.message.trim().length<10)e.message="Write at least 10 characters.";return e;};
  const submit=async ev=>{ev.preventDefault();const e=validate();setErr(e);if(Object.keys(e).length)return;
    if(!FORM_ID){setSt("config");return;}
    setSt("sending");
    try{const r=await fetch(`https://formspree.io/f/${FORM_ID}`,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(v)});
      if(!r.ok)throw new Error();setSt("done");setV({name:"",email:"",message:""});}catch{setSt("error");}};
  const social=[[ok(links.email)&&`mailto:${links.email}`,Mail,"Email"],[links.github,Github,"GitHub"],[ok(links.linkedin)&&links.linkedin,Linkedin,"LinkedIn"]].filter(s=>s[0]);
  const msg={config:"Form not configured yet. Set VITE_FORMSPREE_ID (see README).",error:"Couldn't send your message. Try again or email me directly.",done:"Message sent. Thanks, I'll reply soon."}[st];
  return(<Wrap id="contact">
    <div className="relative overflow-hidden glass p-8 sm:p-14 grid lg:grid-cols-2 gap-12">
      <div className="blob absolute -top-20 -right-20 h-72 w-72 rounded-full bg-indigo-600/20 blur-3xl"/>
      <Reveal className="relative"><p className="tag mb-6">05 — Contact</p>
        <h2 className="font-display font-bold leading-[.92] tracking-[-0.04em] text-white text-[clamp(2.5rem,6vw,5.5rem)]">Have an idea? <span className="text-grad">Let's build something great.</span></h2>
        <p className="mt-6 text-xl text-slate-300">{ok(links.email)?links.email:"[ADD YOUR EMAIL]"}</p>
        <div className="mt-6 flex gap-3">{social.map(([h,Icon,l])=><a key={l} href={h} target="_blank" rel="noreferrer" aria-label={l} className="btn btn-ghost !px-3.5"><Icon size={18}/></a>)}</div>
      </Reveal>
      <form onSubmit={submit} noValidate className="relative space-y-4" aria-live="polite">
        {fields.map(([k,label,type])=>{const P={id:k,name:k,value:v[k],onChange:e=>setV({...v,[k]:e.target.value}),"aria-invalid":!!err[k],"aria-describedby":err[k]?`${k}-e`:undefined,
          className:"mt-1.5 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder:text-slate-600 focus:border-sky-400 outline-none transition"};
          return(<div key={k}><label htmlFor={k} className="text-sm text-slate-300">{label}</label>
            {type==="textarea"?<textarea rows={5} {...P}/>:<input type={type} {...P}/>}
            {err[k]&&<p id={`${k}-e`} className="mt-1 text-sm text-rose-400">{err[k]}</p>}</div>);})}
        <button disabled={st==="sending"} className="btn btn-primary disabled:opacity-60"><Send size={16}/>{st==="sending"?"Sending…":"Send message"}</button>
        {msg&&<p className={`text-sm ${st==="done"?"text-emerald-400":"text-amber-400"}`}>{msg}</p>}
      </form>
    </div>
  </Wrap>);
}
