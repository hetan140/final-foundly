import {useEffect,useRef,useState} from "react";
import lost from "./tour-lost.webp";
import found from "./tour-found.webp";
import "./tour.css";

const steps=[
 ["Save","Your report","Supabase","The photo and description are saved","PostgreSQL stores the title, description, colours, place and date. Supabase Storage holds the photo. Both belong to the same report."],
 ["Process","Report queue","Edge Function","The backend picks up the report","A matching job enters the queue. A Supabase Edge Function reads the report and available photo data to prepare the comparison."],
 ["Embed","Item details and photo","Gemini Embedding 2","Gemini represents the report as numbers","Foundly asks Gemini Embedding 2 for a vector of 768 numbers that represent the report text and available photo data."],
 ["Compare","Lost report vector","Found report vectors","Similar reports rise to the top","“Blue phone with a clear case” and “light-blue mobile with a transparent cover” use different words. Comparing vector directions helps Foundly rank related reports."],
 ["Review","Potential match","Private conversation","The owner and finder make the decision","Review the photos and description scores. When photo analysis identifies a shared distinctive feature, it can appear here too. Message the other person to check the details."]
];
export function ProductTour(){
 const [index,setIndex]=useState(0);
 const [playing,play]=useState(()=>!matchMedia("(prefers-reduced-motion: reduce)").matches);
 const [visible,setVisible]=useState(false);
 const section=useRef<HTMLElement>(null);
 useEffect(()=>{
   const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.25});
   if(section.current)observer.observe(section.current);
   return ()=>observer.disconnect();
 },[]);
 useEffect(()=>{
   if(!playing||!visible)return;
   const timer=setTimeout(()=>{if(index===steps.length-1)play(false);else setIndex(index+1)},6500);
   return ()=>clearTimeout(timer);
 },[visible,playing,index]);
 const [ ,from,to,title,copy]=steps[index];
 return <div className="product-tour">
 <a className="tour-jump" href="#foundly-about">Explore Foundly ↓</a>
 <section className="tour-about" id="foundly-about"><div><h2>Two reports.<br/>One possible return.</h2><p>You remember leaving a blue phone near the canteen. Someone else remembers picking one up. Foundly brings those two accounts together.</p><p>File a lost or found report, compare possible matches side by side, and message the other person privately.</p></div>
 <figure><strong>Blue phone with a clear case</strong><div className="tour-photos"><div><img src={lost} alt="Blue phone on a wooden table"/>Your report</div><div><img src={found} alt="Blue phone on a pale stone surface"/>Possible match</div></div><div className="tour-scores"><div>Photo similarity<b>86%</b></div><div>Description similarity<b>90%</b></div></div><figcaption>Example match card · 82% overall similarity</figcaption></figure></section>
 <section ref={section} className="tour-process"><h2>What happens after you report an item?</h2><p>Follow the blue phone’s report from the moment the owner taps Submit.</p><div className="tour-tabs">{steps.map(([label],i)=><button key={label} aria-pressed={index===i} onClick={()=>{setIndex(i);play(false)}}>{label}</button>)}</div><div className="tour-stage"><div className="tour-flow"><strong>{from}</strong><i className={playing&&visible?"moving":""}/><strong>{to}</strong></div><div><h3>{title}</h3><p>{copy}</p></div></div><button onClick={()=>{if(!playing&&index===steps.length-1)setIndex(0);play(!playing)}}>{playing?"Pause":"Play"} walkthrough</button></section>
 <section className="tour-end"><h2>Recognise your item?</h2><p>Ask about one detail only the owner would know. Once you’re confident, arrange the handover in your conversation and mark the item as recovered.</p><a href="#foundly-signin">Sign in to report an item ↑</a></section></div>;
}
