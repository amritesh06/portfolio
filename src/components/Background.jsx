import {Suspense,lazy,useEffect,useRef} from "react";
// Picks up src/components/ZirconTorrent.tsx (or .jsx) when it exists; until then a CSS glow stands in.
const found=import.meta.glob("./ZirconTorrent.{tsx,jsx}");
const loader=Object.values(found)[0];
const Zircon=loader?lazy(loader):null;
export default function Background(){
  const box=useRef(null);
  // lighter scene on phones and small tablets
  const small=typeof window!=="undefined"&&window.innerWidth<768;
  useEffect(()=>{
    if(!Zircon)return;
    // The page sits on top of the canvas, so forward pointer input to it.
    const send=(type,e)=>box.current?.firstElementChild?.dispatchEvent(new PointerEvent(type,{clientX:e.clientX,clientY:e.clientY,pointerType:e.pointerType||"mouse"}));
    const mv=e=>send("pointermove",e),up=e=>send("pointerup",e),lv=e=>send("pointerleave",e);
    const dn=e=>{if(e.target.closest?.("a,button,input,textarea,label,[role=log]"))return;send("pointerdown",e)};
    const root=document.documentElement;
    addEventListener("pointermove",mv);addEventListener("pointerdown",dn);addEventListener("pointerup",up);root.addEventListener("pointerleave",lv);
    return()=>{removeEventListener("pointermove",mv);removeEventListener("pointerdown",dn);removeEventListener("pointerup",up);root.removeEventListener("pointerleave",lv)};
  },[]);
  return(
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black">
      {/* The scene is laid out 3:2. On tall screens the frame stays 3:2 at full height and is centred, so the
          column fills the screen and the extra width is cropped instead of leaving black bands. */}
      <div ref={box} className="absolute inset-y-0 left-1/2 -translate-x-1/2" style={{width:"max(100vw,150svh)"}}>
        {Zircon?<Suspense fallback={null}><Zircon strands={small?240:undefined}/></Suspense>
          :<div className="absolute inset-0" style={{background:"radial-gradient(30% 70% at 50% 35%,rgba(80,154,209,.4),transparent 70%),linear-gradient(#000,#02060f)"}}/>}
      </div>
      <div className="absolute inset-0 bg-black/55 sm:bg-black/45"/>
    </div>);
}
