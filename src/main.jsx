import React,{useEffect,useMemo,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import './style.css';
gsap.registerPlugin(ScrollTrigger);
const PHONE='06 202 0627', TEL='tel:+39062020627';
const MENU={
 'Fritti e bruschette':[['Supplì classico','il più chiesto'],['Fiori di zucca',''],['Olive ascolane',''],['Patate fritte a sfoglia',''],['Polpette di cicoria',''],['Bruschetta salsiccia e stracchino','']],
 'Pizze':[['Prosciutto e fichi','la nostra'],['Romana','sottile e croccante'],['Margherita',''],['4 stagioni',''],['Capricciosa',''],['Ortolana',''],['Lardo di Colonnata',''],['Salmone',''],['Impasto integrale','a richiesta']],
 'Cucina':[['Carbonara',''],['Polpo alla griglia',''],['Tagliata di pollo','verdure grigliate'],['Arrosto di maiale ai porcini','patate al forno'],['Polpette di bollito','']],
 'Dolci e birre':[['Tiramisù',''],['Millefoglie',''],['Birre alla spina e in bottiglia','anche la rossa'],['Vino',''] ]};
function status(now=new Date()){
 const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Rome',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(now);
 const g=t=>p.find(x=>x.type===t).value; const day=g('weekday'), mins=(+g('hour')%24)*60+ +g('minute');
 if(day==='Mon') return {open:false,label:'Chiuso oggi · riapriamo martedì alle 19:30'};
 if(mins>=1170&&mins<1380) return {open:true,label:'Aperti ora · fino alle 23:00'};
 if(mins<1170) return {open:false,label:'Apriamo stasera alle 19:30'};
 return {open:false,label:day==='Sun'?'Chiuso · riapriamo martedì alle 19:30':'Chiuso · riapriamo domani alle 19:30'};
}
function useStatus(){const[s,set]=useState(status);useEffect(()=>{const i=setInterval(()=>set(status()),60000);return()=>clearInterval(i)},[]);return s}
function App(){
 const [route,setRoute]=useState(location.hash||'#');
 const [tab,setTab]=useState('Pizze'); const [nav,setNav]=useState(false); const st=useStatus(); const root=useRef();
 useEffect(()=>{const f=()=>{setRoute(location.hash||'#');setNav(false)};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);
 useEffect(()=>{ if(['#','#menu','#prenota','#privacy',''].includes(route)){const el=document.querySelector(route==='#'||route===''?'body':route); if(route.length>1) el?.scrollIntoView({behavior:'instant'}); else scrollTo(0,0);} },[route]);
 useEffect(()=>{
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches; if(reduced) return;
  const lenis=new Lenis({duration:1.05}); let raf; const loop=t=>{lenis.raf(t);raf=requestAnimationFrame(loop)}; raf=requestAnimationFrame(loop);
  const ctx=gsap.context(()=>{
   gsap.utils.toArray('.reveal').forEach(el=>gsap.fromTo(el,{clipPath:'inset(0 0 100% 0)',y:28},{clipPath:'inset(0 0 0% 0)',y:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%'}}));
   gsap.to('.hero-img',{yPercent:10,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
   gsap.fromTo('.hero h1 span',{yPercent:110},{yPercent:0,duration:1,stagger:.12,ease:'power4.out',delay:.15});
  },root);
  return()=>{cancelAnimationFrame(raf);lenis.destroy();ctx.revert()};
 },[route]);
 if(!['#','#menu','#prenota','#privacy',''].includes(route)) return <main className="nf"><p className="kicker">Pizza &amp; Fichi</p><h1>Questa pagina non c'è.</h1><p>La pizza però sì, in Via Alenda 26.</p><a className="btn" href="#">Torna alla home</a></main>;
 return <div ref={root}>
  <a className="skip" href="#menu">Vai al menù</a>
  <header><a className="brand" href="#" aria-label="Pizza e Fichi, home">Pizza <em>&amp;</em> Fichi</a>
   <button className="burger" aria-expanded={nav} aria-label="Apri il menù di navigazione" onClick={()=>setNav(!nav)}>{nav?'Chiudi':'Menù'}</button>
   <nav className={nav?'open':''} aria-label="Navigazione principale">
    <a href="#menu">Menù</a><a href="#dove">Dove siamo</a><a href="#prenota">Prenota</a>
    <a className="navcall" href={TEL}>Chiama {PHONE}</a></nav></header>

  <section className="hero">
   <div className="hero-copy">
    <p className="kicker">Via Alenda 26 · Torre Angela, Roma</p>
    <h1><span className="line"><span>Sottile,</span></span><span className="line"><span>croccante,</span></span><span className="line"><span><em>romana.</em></span></span></h1>
    <p className="lede">La pizza bassa che scrocchia, i supplì, e quella con prosciutto e fichi che ci ha dato il nome.</p>
    <p className={`status ${st.open?'on':''}`} role="status"><i aria-hidden="true"/>{st.label}</p>
    <div className="cta"><a className="btn" href="#prenota">Prenota un tavolo</a><a className="btn ghost" href="#menu">Guarda il menù</a></div>
   </div>
   <figure className="hero-fig"><img className="hero-img" src="img/fichi.jpg" alt="Pizza con prosciutto crudo e fichi appena sfornata" width="1400" height="933"/><figcaption>Prosciutto e fichi, la pizza della casa.</figcaption></figure>
  </section>

  <div className="marquee" aria-hidden="true"><div>{Array(2).fill('Supplì classico · Pizza romana · Fiori di zucca · Prosciutto e fichi · Carbonara · Tiramisù · ').join('')}</div></div>

  <section className="split">
   <figure className="reveal"><img src="img/fiori.jpg" alt="Pizza bianca con fiori di zucca sul tavolo, con due birre" loading="lazy" width="1400" height="933"/></figure>
   <div><p className="kicker">La sera, in quartiere</p><h2>Si cena fuori, si sta in compagnia.</h2>
   <p>Tavoli dentro e all'aperto, famiglie e tavolate. Il fine settimana si riempie presto: una telefonata prima è sempre una buona idea.</p>
   <a className="textlink" href={TEL}>Prenota al {PHONE} →</a></div>
  </section>

  <section id="menu" className="menu">
   <div className="menu-head"><div><p className="kicker">Menù</p><h2>Cosa si mangia</h2></div>
   <p>Le proposte cambiano con la stagione. Chiedi in sala cosa c'è stasera.</p></div>
   <div className="tabs" role="tablist" aria-label="Categorie del menù">
    {Object.keys(MENU).map(k=><button key={k} role="tab" aria-selected={tab===k} className={tab===k?'sel':''} onClick={()=>setTab(k)}>{k}</button>)}
   </div>
   <ul className="dishes" key={tab}>{MENU[tab].map(([n,d])=><li key={n}><span>{n}</span>{d&&<small>{d}</small>}</li>)}</ul>
   <div className="menu-photos">
    <figure className="reveal"><img src="img/bianca.jpg" alt="Pizza bianca con zucchine, mozzarella e alici" loading="lazy" width="1400" height="933"/></figure>
    <figure className="reveal"><img src="img/pasta.jpg" alt="Pasta con verdure verdi, guanciale croccante e pecorino" loading="lazy" width="1400" height="933"/></figure>
    <figure className="reveal"><img src="img/cucina.jpg" alt="Costine con patate fritte servite su tagliere di legno" loading="lazy" width="1400" height="933"/></figure>
   </div>
  </section>

  <section id="dove" className="where">
   <div><p className="kicker">Dove siamo</p><h2>Via Alenda 26,<br/>00133 Roma</h2>
   <p>Torre Angela, vicino a Giardinetti.</p>
   <a className="btn ghost light" href="https://www.google.com/maps/search/?api=1&query=Pizza+%26+Fichi+Via+Alenda+26+00133+Roma" target="_blank" rel="noreferrer">Apri in Google Maps</a></div>
   <dl className="hours">
    <div><dt>Martedì – Domenica</dt><dd>19:30 – 23:00</dd></div>
    <div><dt>Lunedì</dt><dd>Chiuso</dd></div>
    <div><dt>Telefono</dt><dd><a href={TEL}>{PHONE}</a></dd></div>
    <div><dt>Stato</dt><dd>{st.label}</dd></div>
   </dl>
  </section>

  <Reserve/>
  <footer>
   <p className="brand">Pizza <em>&amp;</em> Fichi</p>
   <p>Via Alenda 26, 00133 Roma · <a href={TEL}>{PHONE}</a> · <a href="https://www.facebook.com/PizzaeFichiRoma" target="_blank" rel="noreferrer">Facebook</a></p>
   <p className="fine"><a href="#privacy">Privacy e cookie</a> · Martedì–Domenica 19:30–23:00, lunedì chiuso</p>
   {route==='#privacy'&&<div className="privacy" id="privacy"><h2>Privacy e cookie</h2><p>Questo sito non usa cookie di profilazione e non raccoglie dati: il modulo di prenotazione prepara solo un messaggio sul tuo telefono, che invii tu. I link esterni (mappe, Facebook) seguono le regole dei rispettivi servizi.</p></div>}
  </footer>
  <a className="mobile-cta" href={TEL}>Chiama per prenotare</a>
 </div>;
}
function Reserve(){
 const [f,setF]=useState({nome:'',data:'',ora:'20:00',persone:'2',note:''});
 const [err,setErr]=useState({}); const [done,setDone]=useState(false); const [copied,setCopied]=useState(false);
 const msg=useMemo(()=>`Ciao Pizza & Fichi, sono ${f.nome||'…'}. Vorrei prenotare un tavolo per ${f.persone} persone ${f.data?`il ${new Date(f.data+'T12:00').toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'})}`:''} alle ${f.ora}.${f.note?` Note: ${f.note}`:''}`,[f]);
 const set=(k,v)=>{setF({...f,[k]:v});setErr({...err,[k]:undefined});setDone(false)};
 const submit=e=>{e.preventDefault();const er={};
  if(f.nome.trim().length<2)er.nome='Scrivi il tuo nome, così sappiamo a chi tenere il tavolo.';
  if(!f.data)er.data='Scegli il giorno della cena.';
  else{const d=new Date(f.data+'T12:00'); if(d.getDay()===1)er.data='Il lunedì siamo chiusi: scegli un altro giorno.'; else if(d<new Date(new Date().toDateString()))er.data='Questa data è passata: scegline una da oggi in poi.';}
  if(!f.ora)er.ora='Scegli un orario tra le 19:30 e le 23:00.';
  setErr(er); if(!Object.keys(er).length)setDone(true);};
 const field=(id,label,node)=><div className="field"><label htmlFor={id}>{label}</label>{node}{err[id]&&<p className="error" role="alert">{err[id]}</p>}</div>;
 return <section id="prenota" className="reserve">
  <div><p className="kicker">Prenota</p><h2>Il tavolo si tiene con una telefonata.</h2>
  <p>Chiamaci al <a href={TEL}><strong>{PHONE}</strong></a>, oppure prepara qui il messaggio e leggicelo al telefono, o copialo dove preferisci.</p>
  <div className="preview" aria-live="polite"><span>Anteprima del messaggio</span><p>{msg}</p></div></div>
  {done?<div className="thanks" role="status"><div className="check" aria-hidden="true">✓</div><h3>Messaggio pronto, {f.nome.split(' ')[0]}.</h3>
    <p>Ora chiamaci per confermare: la prenotazione vale quando te la confermiamo al telefono.</p>
    <a className="btn" href={TEL}>Chiama {PHONE}</a>
    <button className="btn ghost" onClick={async()=>{try{await navigator.clipboard.writeText(msg);setCopied(true)}catch{setCopied(false)}}}>{copied?'Copiato ✓':'Copia il messaggio'}</button>
    <button className="textlink" onClick={()=>setDone(false)}>Modifica i dati</button></div>
  :<form onSubmit={submit} noValidate>
   {field('nome','Nome',<input id="nome" autoComplete="name" value={f.nome} onChange={e=>set('nome',e.target.value)} aria-invalid={!!err.nome}/>)}
   <div className="row">
   {field('data','Giorno',<input id="data" type="date" value={f.data} onChange={e=>set('data',e.target.value)} aria-invalid={!!err.data}/>)}
   {field('ora','Ora',<select id="ora" value={f.ora} onChange={e=>set('ora',e.target.value)}>{['19:30','20:00','20:30','21:00','21:30','22:00'].map(o=><option key={o}>{o}</option>)}</select>)}
   {field('persone','Persone',<select id="persone" value={f.persone} onChange={e=>set('persone',e.target.value)}>{[1,2,3,4,5,6,7,8].map(n=><option key={n} value={n}>{n}</option>)}<option value="9 o più">9+</option></select>)}
   </div>
   {field('note','Note (facoltative)',<textarea id="note" rows="2" placeholder="Seggiolone, tavolo fuori, una torta…" value={f.note} onChange={e=>set('note',e.target.value)}/>)}
   <button className="btn big" type="submit">Prepara la prenotazione</button>
   <p className="fine">Nessun dato viene inviato da questa pagina.</p>
  </form>}
 </section>;
}
createRoot(document.getElementById('root')).render(<App/>);
