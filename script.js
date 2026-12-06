/* Jhonarkss — interacciones y animaciones */
/* ===== TUS TRABAJOS =====
   Cambia título, categoría e imagen. Ejemplo:
   {t:"Miniatura gaming", c:"miniaturas", img:"img/1.png"}
   Categoría: miniaturas */
const works=[
  {t:"Miniatura 1",c:"miniaturas",img:"img/1.png"},
  {t:"Miniatura 2",c:"miniaturas",img:"img/2.png"},
  {t:"Miniatura 3",c:"miniaturas",img:"img/3.png"},
  {t:"Miniatura 4",c:"miniaturas",img:"img/4.png"},
  {t:"Miniatura 5",c:"miniaturas",img:"img/5.png"},
  {t:"Miniatura 6",c:"miniaturas",img:"img/6.png"},
  {t:"Miniatura 7",c:"miniaturas",img:"img/7.png"},
  {t:"Miniatura 8",c:"miniaturas",img:"img/8.png"},
  {t:"Miniatura 9",c:"miniaturas",img:"img/9.png"},
  {t:"Miniatura 10",c:"miniaturas",img:"img/10.png"}
];
const catNames={es:{miniaturas:"Miniatura"},en:{miniaturas:"Thumbnail"}};
let lang="es";const catName=new Proxy({},{get:(_,k)=>catNames[lang][k]});

const grid=document.getElementById("works");
works.forEach((w,i)=>{
  const el=document.createElement("div");el.className="work reveal blur-out";el.dataset.c=w.c;
  el.innerHTML=`<div class="img"><div class="ph" style="${w.img?`background-image:url('${w.img}')`:""}">${w.img?"":String(i+1).padStart(2,"0")}</div></div>
  <div class="info"><b>${w.t}</b><span class="cat">${catName[w.c]}</span></div>`;
  el.style.setProperty("--d",i%3);el.onclick=()=>openLb(i,el);grid.appendChild(el);
});
document.querySelectorAll("#filters button").forEach(b=>b.onclick=()=>{
  document.querySelectorAll("#filters button").forEach(x=>x.classList.remove("active"));b.classList.add("active");
  grid.querySelectorAll(".work").forEach(w=>w.classList.toggle("hidden",b.dataset.f!=="all"&&w.dataset.c!==b.dataset.f));
});

/* Visor 3D */
let cur=0,lbBusy=false,lbSrc=null,lbSrcI=-1;
const lb=document.getElementById("lb"),lbImg=document.getElementById("lbImg"),lbCap=document.getElementById("lbCap");
const EASE="cubic-bezier(.16,1,.3,1)";
function visible(){return works.map((w,i)=>i).filter(i=>!grid.children[i].classList.contains("hidden"));}
function fillLb(i){const w=works[i];lbImg.style.backgroundImage=w.img?`url('${w.img}')`:"none";lbImg.textContent=w.img?"":String(i+1).padStart(2,"0");
  const n=document.createElement("span");n.className="n";n.textContent=`${String(i+1).padStart(2,"0")} / ${String(works.length).padStart(2,"0")}`;lbCap.replaceChildren(n,document.createTextNode(`${w.t} — ${catName[w.c]}`));}
function rectOf(el){
  if(!el)return null;const t=el.querySelector(".ph")||el;const r=t.getBoundingClientRect();
  if(r.width<20||r.bottom<0||r.top>innerHeight)return null;
  if(worksWrap.contains(el)){const w=worksWrap.getBoundingClientRect();if(r.top>w.bottom-20)return null;}
  return r;}
function flyFrom(r,rx,ry){ // transform que coloca la imagen grande sobre el rectángulo r
  const b=lbImg.getBoundingClientRect();
  if(!r)return `translate3d(0px,80px,-500px) scale(.6) rotateX(${rx}deg) rotateY(${ry}deg)`;
  const dx=r.left+r.width/2-(b.left+b.width/2),dy=r.top+r.height/2-(b.top+b.height/2);
  return `translate3d(${dx}px,${dy}px,0px) scale(${r.width/b.width}) rotateX(${rx}deg) rotateY(${ry}deg)`;}
function shine(){lbImg.classList.remove("shine");void lbImg.offsetWidth;lbImg.classList.add("shine");}
function capIn(delay){lbCap.animate([{opacity:0,transform:"translateY(18px)",filter:"blur(8px)"},{opacity:1,transform:"none",filter:"blur(0)"}],{duration:700,delay,easing:EASE,fill:"backwards"});}
function openLb(i,src){
  if(lbBusy)return;cur=i;lbSrc=src||null;lbSrcI=i;fillLb(i);
  lb.classList.add("open");document.documentElement.classList.add("lb-on");
  if(reduce){lb.animate([{opacity:0},{opacity:1}],{duration:250});return;}
  lbBusy=true;
  lb.animate([{opacity:0},{opacity:1}],{duration:500,easing:"ease-out"});
  const from=flyFrom(rectOf(src),-14,src?-28:0);
  const an=lbImg.animate([
    {transform:from,boxShadow:"0 10px 30px rgba(0,0,0,.4)",borderRadius:"10px"},
    {transform:"translate3d(0px,-14px,70px) scale(1.01) rotateX(5deg) rotateY(12deg)",offset:.55,boxShadow:"0 80px 120px rgba(0,0,0,.7)"},
    {transform:"translate3d(0px,0px,0px) scale(1) rotateX(0deg) rotateY(0deg)",boxShadow:"0 40px 90px rgba(0,0,0,.6)",borderRadius:"6px"}
  ],{duration:1050,easing:EASE});
  setTimeout(shine,420);capIn(380);
  an.onfinish=an.oncancel=()=>{lbBusy=false;};
}
function step(d){
  if(lbBusy)return;const v=visible();const p=v.indexOf(cur);const n=v[(p+d+v.length)%v.length];
  if(reduce){cur=n;fillLb(n);return;}
  lbBusy=true;
  const out=lbImg.animate([
    {transform:"translate3d(0%,0px,0px) scale(1) rotateY(0deg)",opacity:1,filter:"blur(0px)"},
    {transform:`translate3d(${-d*45}%,0px,-200px) scale(.8) rotateY(${-d*75}deg)`,opacity:0,filter:"blur(6px)"}
  ],{duration:340,easing:"cubic-bezier(.6,0,.9,.4)",fill:"forwards"});
  out.onfinish=()=>{
    cur=n;fillLb(n);
    const inn=lbImg.animate([
      {transform:`translate3d(${d*45}%,0px,-200px) scale(.8) rotateY(${d*75}deg)`,opacity:0,filter:"blur(6px)"},
      {transform:"translate3d(0%,0px,0px) scale(1) rotateY(0deg)",opacity:1,filter:"blur(0px)"}
    ],{duration:700,easing:EASE});
    out.cancel();setTimeout(shine,250);capIn(120);
    inn.onfinish=inn.oncancel=()=>{lbBusy=false;};
  };
}
function closeLb(){
  if(!lb.classList.contains("open")||lbBusy)return;
  const done=()=>{lb.classList.remove("open");document.documentElement.classList.remove("lb-on");lbImg.classList.remove("shine");lbBusy=false;};
  if(reduce){done();return;}
  lbBusy=true;
  const target=(lbSrcI===cur&&rectOf(lbSrc))?lbSrc:grid.children[cur];
  const to=flyFrom(rectOf(target),10,rectOf(target)?22:0);
  lbImg.style.transform="none";
  const an=lbImg.animate([
    {transform:"translate3d(0px,0px,0px) scale(1) rotateX(0deg) rotateY(0deg)",opacity:1},
    {transform:"translate3d(0px,-10px,60px) scale(1.01) rotateX(-4deg) rotateY(-10deg)",offset:.3,opacity:1},
    {transform:to,opacity:rectOf(target)?1:0}
  ],{duration:720,easing:"cubic-bezier(.7,0,.2,1)",fill:"forwards"});
  lb.animate([{opacity:1},{opacity:1,offset:.45},{opacity:0}],{duration:720,easing:"ease-in",fill:"forwards"}).onfinish=function(){this.cancel();};
  an.onfinish=()=>{done();an.cancel();lbImg.style.transform="";};
}
/* inclinación con el mouse mientras está abierto */
lb.addEventListener("mousemove",e=>{if(lbBusy||reduce)return;const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
  lbImg.style.setProperty("--tx",(x*14).toFixed(2)+"deg");lbImg.style.setProperty("--ty",(-y*10).toFixed(2)+"deg");
  lbImg.style.setProperty("--gx",(50+x*100).toFixed(1)+"%");lbImg.style.setProperty("--gy",(50+y*100).toFixed(1)+"%");});
lb.addEventListener("mouseleave",()=>{lbImg.style.setProperty("--tx","0deg");lbImg.style.setProperty("--ty","0deg");});
lbClose.onclick=closeLb;lbPrev.onclick=()=>step(-1);lbNext.onclick=()=>step(1);
lb.onclick=e=>{if(e.target===lb)closeLb();};
addEventListener("keydown",e=>{if(!lb.classList.contains("open"))return;if(e.key==="Escape")closeLb();if(e.key==="ArrowRight")step(1);if(e.key==="ArrowLeft")step(-1);});

/* Franja de servicios */
const items=["Miniaturas","YouTube","Más clics","Retoque","Recortes","Composición"];
document.getElementById("band").innerHTML=[...items,...items].map(s=>`<span>${s}</span>`).join("");

/* Preguntas */
document.querySelectorAll(".q button").forEach(b=>b.onclick=()=>b.parentElement.classList.toggle("open"));

/* Copiar Discord */
document.querySelectorAll("[data-copy]").forEach(el=>el.onclick=()=>{navigator.clipboard?.writeText(el.dataset.copy);toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),1600);});

/* Menú */
burger.onclick=()=>{burger.classList.toggle("open");links.classList.toggle("open");};
links.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{burger.classList.remove("open");links.classList.remove("open");}));
const navLinks=[...links.querySelectorAll("a:not(.btn)")];
addEventListener("scroll",()=>{
  nav.classList.toggle("scrolled",scrollY>30);
  let id="";document.querySelectorAll("section[id]").forEach(s=>{if(scrollY>=s.offsetTop-160)id=s.id;});
  navLinks.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+id));
});

/* Idioma */
function setLang(l){
  lang=l;document.documentElement.lang=l;
  document.querySelectorAll("[data-en]").forEach(el=>{
    if(el.dataset.es===undefined)el.dataset.es=el.innerHTML;
    el.innerHTML=l==="en"?el.dataset.en:el.dataset.es;});
  grid.querySelectorAll(".work").forEach(w=>w.querySelector(".cat").textContent=catName[w.dataset.c]);
  langToggle.textContent=l==="en"?"ES":"EN";
  document.title=l==="en"?"Jhonarkss — YouTube thumbnails":"Jhonarkss — Miniaturas para YouTube";
  try{localStorage.setItem("lang",l)}catch(e){}
}
langToggle.onclick=()=>setLang(lang==="en"?"es":"en");

/* Bienvenida */
document.querySelectorAll(".lang-row").forEach(b=>b.onclick=()=>{
  setLang(b.dataset.lang);loader.classList.add("leaving");
  setTimeout(()=>loader.classList.add("hide"),430);
  setTimeout(enterSite,700);
});
let n=0;const iv=setInterval(()=>{n=Math.min(100,n+Math.random()*12);barFill.style.width=n+"%";if(n>=100){clearInterval(iv);setTimeout(()=>loader.classList.add("ready"),200);}},60);

/* Aparición */
let entered=false;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add(e.target.hasAttribute("data-split")?"go":"in");io.unobserve(e.target);}}),{threshold:.12});
function enterSite(){if(entered)return;entered=true;document.querySelectorAll(".reveal,[data-split]").forEach(el=>io.observe(el));}

/* ================= ANIMACIONES 3D ================= */
const canHover=matchMedia("(hover:hover)").matches;
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;

/* Texto letra por letra */
document.querySelectorAll("[data-en]").forEach(el=>{if(el.dataset.es===undefined)el.dataset.es=el.innerHTML;});
function splitEl(el){
  let i=0;
  (function walk(node){
    [...node.childNodes].forEach(c=>{
      if(c.nodeType===3){
        const frag=document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(part=>{
          if(!part)return;
          if(/^\s+$/.test(part)){frag.appendChild(document.createTextNode(" "));return;}
          const w=document.createElement("span");w.className="w";
          [...part].forEach(ch=>{const s=document.createElement("span");s.className="ch";s.style.setProperty("--i",i++);s.textContent=ch;w.appendChild(s);});
          frag.appendChild(w);
        });
        c.replaceWith(frag);
      }else if(c.nodeType===1&&c.tagName!=="BR")walk(c);
    });
  })(el);
}
document.querySelectorAll("[data-split]").forEach(splitEl);

/* Anillo de letras alrededor del logo */
const stage=document.getElementById("stage"),stageInner=document.getElementById("stageInner"),ring3d=document.getElementById("ring3d");
function buildRing(){if(!ring3d)return;
  const base=lang==="en"?"JHONARKSS GRAPHICS ✦ GRAPHIC DESIGN ✦ ":"JHONARKSS GRAPHICS ✦ DISEÑO GRÁFICO ✦ ";
  const chars=[...(base+base)],R=stage.offsetWidth*.47,per=2*Math.PI*R/chars.length;
  ring3d.style.fontSize=Math.min(30,per/.62)+"px";
  ring3d.innerHTML=chars.map((c,i)=>`<span class="${c==="✦"?"r":""}" style="transform:rotateY(${i*360/chars.length}deg) translateZ(${R}px)">${c===" "?"&nbsp;":c}</span>`).join("");
}
buildRing();

/* Al cambiar idioma: volver a animar textos y anillo */
const _setLang=setLang;
setLang=function(l){
  _setLang(l);
  document.querySelectorAll("[data-split]").forEach(el=>{
    const was=el.classList.contains("go");splitEl(el);
    if(was){el.classList.remove("go");void el.offsetWidth;el.classList.add("go");}
  });
  buildRing();wrapRolls();
};

/* Franja roja */
document.getElementById("band2").innerHTML=Array(2).fill(["Photoshop","CapCut","Jhonarkss Graphics","Miniaturas a medida"]).flat().concat(Array(2).fill(["Photoshop","CapCut","Jhonarkss Graphics","Miniaturas a medida"]).flat()).map(s=>`<span>${s}</span>`).join("");

/* Carrusel 3D */
const c3d=document.getElementById("c3d"),c3dInner=document.getElementById("c3dInner"),N=works.length,stepA=360/N;
const cards=works.map((w,i)=>{
  const c=document.createElement("div");c.className="c3d-card";
  c.innerHTML=`<div class="ph" style="${w.img?`background-image:url('${w.img}')`:`background-image:linear-gradient(145deg,hsl(0 0% ${12+(i%3)*7}%),#0a0a0a)`}">${w.img?"":String(i+1).padStart(2,"0")}</div><span class="cap">${w.t}</span>`;
  c.addEventListener("click",()=>{if(moved<6)openLb(i,c);});
  c3dInner.appendChild(c);return c;
});
let cw=300,R3=0,rot=0,vel=0,dragging=false,lastX=0,moved=0;
function layoutC3d(){
  cw=innerWidth<600?200:300;c3d.style.setProperty("--cw",cw+"px");
  R3=(cw/2)/Math.tan(Math.PI/N)+(innerWidth<600?20:50);
  cards.forEach((c,i)=>c.style.transform=`rotateY(${i*stepA}deg) translateZ(${R3}px)`);
  buildRing();
}
layoutC3d();addEventListener("resize",layoutC3d);
c3d.addEventListener("pointerdown",e=>{dragging=true;moved=0;lastX=e.clientX;c3d.classList.add("dragging");});
addEventListener("pointermove",e=>{if(!dragging)return;const dx=e.clientX-lastX;lastX=e.clientX;moved+=Math.abs(dx);rot+=dx*.28;vel=dx*.28;});
addEventListener("pointerup",()=>{dragging=false;c3d.classList.remove("dragging");});

/* Inclinación 3D con brillo en la cuadrícula */
if(canHover)grid.querySelectorAll(".work").forEach(w=>{
  const img=w.querySelector(".img");
  w.addEventListener("pointermove",e=>{const r=img.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    img.style.transform=`perspective(800px) rotateX(${(.5-y)*16}deg) rotateY(${(x-.5)*18}deg) scale(1.03)`;
    img.style.setProperty("--gx",x*100+"%");img.style.setProperty("--gy",y*100+"%");});
  w.addEventListener("pointerleave",()=>img.style.transform="");
});

/* Proceso: escalonado */
document.querySelectorAll(".step").forEach((s,i)=>s.style.setProperty("--d",i));

/* Servicios: tarjeta que sigue al mouse */
const pv=document.getElementById("preview");let pvOn=false,px=0,py=0,pxs=0,pys=0;
function wrapRolls(){document.querySelectorAll(".service h3").forEach(h=>{if(!h.querySelector(".roll"))h.innerHTML=`<span class="roll">${h.innerHTML}</span>`;});}
wrapRolls();

/* Botones magnéticos */
if(canHover)document.querySelectorAll(".btn,.lang-toggle").forEach(b=>{
  b.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`;});
  b.addEventListener("pointerleave",()=>b.style.transform="");
});

/* 50% que cuenta desde 0 */
new IntersectionObserver((es,o)=>es.forEach(e=>{if(!e.isIntersecting)return;o.disconnect();
  e.target.querySelectorAll(".half strong").forEach(s=>{const t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/1400);s.textContent=Math.round(50*(1-Math.pow(1-p,3)))+"%";if(p<1)requestAnimationFrame(f);})(t0);});
}),{threshold:.5}).observe(document.querySelector(".pay-split"));

/* Avatar 3D */
(()=>{const st=document.getElementById("avatarStage"),av=document.getElementById("avatar3d");if(!st||reduce)return;
  addEventListener("pointermove",e=>{const r=st.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
    const x=Math.max(-1,Math.min(1,(e.clientX-(r.left+r.width/2))/(innerWidth/2))),y=Math.max(-1,Math.min(1,(e.clientY-(r.top+r.height/2))/(innerHeight/2)));
    av.style.transform=`rotateY(${x*24}deg) rotateX(${-y*18}deg)`;});})();

/* Contacto en relieve */
const ch2=document.querySelector(".contact h2");let contactVis=false;
new IntersectionObserver(es=>es.forEach(e=>contactVis=e.isIntersecting)).observe(ch2);

/* Ver más / Ver menos en los trabajos */
const worksWrap=document.getElementById("worksWrap"),moreBtn=document.getElementById("moreBtn");
let worksOpen=false;
function moreLabel(){
  moreBtn.querySelector("span").textContent=worksOpen?(lang==="en"?"Show less":"Ver menos"):(lang==="en"?"Show more":"Ver más");
  moreBtn.classList.toggle("open",worksOpen);moreBtn.setAttribute("aria-expanded",worksOpen);
}
function sizeWorks(){
  const first=grid.querySelector(".work");if(!first)return;
  const gap=parseFloat(getComputedStyle(grid).rowGap)||22;
  const collapsed=(first.offsetHeight+gap)*1.55;
  const full=grid.scrollHeight+20;
  if(full<=collapsed+60){worksWrap.classList.add("open");worksWrap.style.maxHeight="none";moreBtn.parentElement.hidden=true;return;}
  moreBtn.parentElement.hidden=false;
  worksWrap.classList.toggle("open",worksOpen);
  worksWrap.style.maxHeight=(worksOpen?full:collapsed)+"px";
}
moreBtn.addEventListener("click",()=>{
  worksOpen=!worksOpen;sizeWorks();moreLabel();
  if(!worksOpen){const y=worksWrap.getBoundingClientRect().top+scrollY-140;scrollTo({top:y,behavior:"smooth"});}
});
addEventListener("resize",sizeWorks);
sizeWorks();moreLabel();
const _setLang2=setLang;setLang=function(l){_setLang2(l);moreLabel();};

/* Desenfoque al salir por arriba */
const blurEls=[...document.querySelectorAll(".blur-out")];
function blurOnScroll(){
  if(reduce)return;
  const top=innerHeight*.22,range=innerHeight*.35;
  blurEls.forEach(el=>{
    const r=el.getBoundingClientRect();
    const p=Math.max(0,Math.min(1,(top-(r.bottom-Math.min(r.height,innerHeight)*.5))/range));
    if(p>0){el.style.filter=`blur(${(p*12).toFixed(1)}px)`;el.style.opacity=(1-p*.75).toFixed(2);}
    else if(el.style.filter){el.style.filter="";el.style.opacity="";}
  });
}

/* Bucle principal */
let mx=0,my=0,sx=0,sy=0,lastY=scrollY,sk=0;
addEventListener("pointermove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;px=e.clientX;py=e.clientY;});
const bands=document.getElementById("bands"),prog=document.getElementById("progress");
function loop(t){
  t/=1000;
  sx+=(mx-sx)*.06;sy+=(my-sy)*.06;
  if(!reduce&&stageInner)stageInner.style.transform=`rotateX(${-sy*18+Math.sin(t*.8)*2.5}deg) rotateY(${sx*26+Math.cos(t*.6)*4}deg)`;
  // carrusel
  if(!dragging){rot+=(reduce?0:.1)+vel;vel*=.94;}
  c3dInner.style.transform=`translateZ(${-R3}px) rotateX(-7deg) rotateY(${rot}deg)`;
  cards.forEach((c,i)=>{const a=((i*stepA+rot)%360+360)%360,k=(Math.cos(a*Math.PI/180)+1)/2;c.style.filter=`brightness(${.3+.7*k})`;});
  // franjas + progreso
  const v=scrollY-lastY;lastY=scrollY;sk+=(Math.max(-14,Math.min(14,v*.5))-sk)*.1;
  bands.style.setProperty("--sk",sk.toFixed(2)+"deg");
  blurOnScroll();
  prog.style.transform=`scaleX(${scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)})`;
  // tarjeta de servicios
  if(pvOn||pv.classList.contains("on")){const dx=px-pxs;pxs+=dx*.15;pys+=(py-pys)*.15;
    pv.style.transform=`translate(${pxs}px,${pys}px) translate(-50%,-50%) perspective(800px) rotateY(${Math.max(-30,Math.min(30,dx*.4))}deg) rotate(${Math.max(-10,Math.min(10,dx*.08))}deg)`;}
  // contacto
  if(contactVis&&canHover){const s=[];for(let i=1;i<=14;i++)s.push(`${(-sx*2.4*i).toFixed(1)}px ${(-sy*2.4*i+i*.7).toFixed(1)}px 0 hsl(40 6% ${85-i*1.6}%)`);
    ch2.style.textShadow=s.join(",");ch2.style.transform=`perspective(1000px) rotateX(${sy*-12}deg) rotateY(${sx*16}deg)`;}
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

/* Métodos de pago: escalonado y giro al tocar */
document.querySelectorAll(".pay-card,.pay-tile").forEach((c,i)=>{
  c.style.setProperty("--d",i);
  c.addEventListener("click",()=>{if(!canHover)c.classList.toggle("flip");});
});

/* Métodos de pago: inclinación 3D, brillo y onda al pasar el mouse */
document.querySelectorAll(".pay-tile").forEach(t=>{
  const shine=document.createElement("span");shine.className="pt-shine";t.appendChild(shine);
  t.addEventListener("pointerenter",()=>{if(reduce)return;
    const w=document.createElement("span");w.className="pt-wave";t.appendChild(w);setTimeout(()=>w.remove(),900);
    t.classList.remove("swept");void t.offsetWidth;t.classList.add("swept");});
  t.addEventListener("pointermove",e=>{if(reduce)return;const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    t.style.setProperty("--ry",((x-.5)*34).toFixed(1)+"deg");t.style.setProperty("--rx",((.5-y)*34).toFixed(1)+"deg");
    t.style.setProperty("--mx",(x*100).toFixed(0)+"%");t.style.setProperty("--my",(y*100).toFixed(0)+"%");});
  t.addEventListener("pointerleave",()=>{t.style.setProperty("--rx","0deg");t.style.setProperty("--ry","0deg");});
});

/* ================= CURSOR "HERRAMIENTA DE DISEÑO" ================= */
if(canHover){
  document.documentElement.classList.add("has-cursor");
  const cur=document.getElementById("cur"),rd=cur.querySelector(".rd"),sel=document.getElementById("sel"),tag=sel.querySelector(".tag");
  const tagB=document.createElement("b"),tagS=document.createElement("span");tag.replaceChildren(tagB,tagS);
  const PICK='a,button,.work,.c3d-card,.service,.social,.pay-tile,[data-cursor]';
  const DARK='.dark,.bands,#lb,.c3d,.service';
  let cx=0,cy=0,tx=0,ty=0,shown=false,target=null,label="",b={x:0,y:0,w:0,h:0};
  const labelOf=t=>(t.dataset.cursor||(t.querySelector(".name,h3,.cap,b")||t).textContent).trim().replace(/\s+/g," ").replace(/[→↗⧉↑↓]/g,"").trim().slice(0,24)||"capa";
  addEventListener("pointermove",e=>{
    tx=e.clientX;ty=e.clientY;
    if(!shown){cx=tx;cy=ty;shown=true;cur.classList.add("on");}
    const el=e.target.closest?e.target:document.body;
    let t=el.closest(PICK);
    if(t&&t.classList.contains("service"))t=null;
    if(t&&t.classList.contains("c3d")&&!el.closest(".c3d-card"))t=null;
    if(t!==target){
      if(t){const r=t.getBoundingClientRect();if(!target)b={x:r.left-6,y:r.top-6,w:r.width+12,h:r.height+12};label=labelOf(t);}
      target=t;sel.classList.toggle("on",!!t);cur.classList.toggle("sel",!!t);
    }
    const dark=!!el.closest(DARK);cur.classList.toggle("inv",dark);sel.classList.toggle("inv",dark);
    cur.classList.toggle("drag",!!el.closest(".c3d")&&!t);
  });
  document.documentElement.addEventListener("mouseleave",()=>{cur.classList.remove("on");sel.classList.remove("on");shown=false;target=null;cur.classList.remove("sel");});
  addEventListener("pointerdown",e=>{
    cur.classList.add("down");
    const s=document.createElement("div");s.className="stamp";s.style.setProperty("--x",e.clientX+"px");s.style.setProperty("--y",e.clientY+"px");
    document.body.appendChild(s);setTimeout(()=>s.remove(),700);
  });
  addEventListener("pointerup",()=>cur.classList.remove("down"));
  (function cursorLoop(){
    cx+=(tx-cx)*.38;cy+=(ty-cy)*.38;
    cur.style.transform=`translate(${cx}px,${cy}px)`;
    rd.textContent=cur.classList.contains("drag")?(lang==="en"?"DRAG ↔":"ARRASTRA ↔"):`X ${String(Math.round(tx)).padStart(4,"0")}  Y ${String(Math.round(ty)).padStart(4,"0")}`;
    if(target){
      if(!target.isConnected){target=null;sel.classList.remove("on");cur.classList.remove("sel");}
      else{
        const r=target.getBoundingClientRect(),p=6;
        b.x+=(r.left-p-b.x)*.25;b.y+=(r.top-p-b.y)*.25;b.w+=(r.width+p*2-b.w)*.25;b.h+=(r.height+p*2-b.h)*.25;
        sel.style.transform=`translate(${b.x}px,${b.y}px)`;sel.style.width=b.w+"px";sel.style.height=b.h+"px";
        sel.classList.toggle("low",r.top<40);
        tagB.textContent=labelOf(target);tagS.textContent=`${Math.round(r.width)} × ${Math.round(r.height)}`;
      }
    }
    requestAnimationFrame(cursorLoop);
  })();
}

/* ===== Seguridad / extras ===== */
/* Logos de pago: si una imagen falta, se muestra el icono de respaldo (sin código en el HTML) */
document.querySelectorAll(".pay-tile img").forEach(img=>{
  const drop=()=>img.remove();
  if(img.complete&&img.naturalWidth===0)drop();else img.addEventListener("error",drop,{once:true});
});
/* Email armado con JavaScript para que los robots de spam no lo lean del HTML */
document.querySelectorAll("[data-mu][data-md]").forEach(a=>{
  const m=a.dataset.mu+"@"+a.dataset.md;a.href="mailto:"+m;
  const t=a.querySelector(".mail-txt");if(t)t.textContent=m;
});

/* Inicio: herramientas 3D y avatar que siguen el mouse */
document.querySelectorAll(".tool3d img").forEach(img=>{
  const ok=()=>img.closest(".tile").classList.add("has-img"),bad=()=>img.remove();
  if(img.complete){img.naturalWidth?ok():bad();}else{img.addEventListener("load",ok,{once:true});img.addEventListener("error",bad,{once:true});}
});
(()=>{if(reduce)return;const hero=document.getElementById("inicio"),tiles=[...document.querySelectorAll(".tool3d .tile")],av=document.getElementById("heroAvatar");
  hero.addEventListener("pointermove",e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
    tiles.forEach((t,i)=>{t.style.setProperty("--tx",(x*26).toFixed(1)+"deg");t.style.setProperty("--ty",(-y*22).toFixed(1)+"deg");});
    if(av)av.style.setProperty("--ax",(x*18).toFixed(1)+"deg"),av.style.setProperty("--ay",(-y*14).toFixed(1)+"deg");});
  hero.addEventListener("pointerleave",()=>{tiles.forEach(t=>{t.style.setProperty("--tx","0deg");t.style.setProperty("--ty","0deg");});});
})();