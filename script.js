const openButton=document.getElementById("openLetter");const backButton=document.getElementById("backToCover");const letterSection=document.getElementById("letterSection");function openLetter(){document.body.classList.add("open");letterSection.classList.add("visible");letterSection.setAttribute("aria-hidden","false");window.setTimeout(()=>letterSection.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"}),80)}function closeLetter(){letterSection.classList.remove("visible");letterSection.setAttribute("aria-hidden","true");document.body.classList.remove("open");window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});openButton.focus({preventScroll:true})}openButton.addEventListener("click",openLetter);backButton.addEventListener("click",closeLetter);

// Entrada progresiva de la portada, respetando la preferencia de movimiento reducido.
requestAnimationFrame(() => document.body.classList.add("page-ready"));


// Control de la secuencia cinematográfica y opción para omitirla.
const intro=document.getElementById("cinemaIntro");
const skipIntro=document.getElementById("skipIntro");
let introClosed=false;
function finishIntro(){
  if(introClosed)return;
  introClosed=true;
  document.body.classList.add("intro-done");
  intro?.setAttribute("aria-hidden","true");
}
skipIntro?.addEventListener("click",finishIntro);
window.setTimeout(finishIntro, 14000);






// Construcción y transición controlada por JavaScript para evitar conflictos CSS.
(() => {
  const canvas=document.getElementById("textPortrait");
  const photo=document.querySelector(".intro-photo");
  const intro=document.getElementById("cinemaIntro");
  if(!canvas||!photo||!intro)return;
  const ctx=canvas.getContext("2d",{willReadFrequently:true});
  const words=["sorry","perdón","pardon","scusa","ごめん","미안해","对不起","lo siento","sorry"];
  let started=false;
  function buildPortrait(){
    if(started||!photo.naturalWidth)return;
    started=true;
    const w=840,h=Math.round(w*photo.naturalHeight/photo.naturalWidth);
    canvas.width=w;canvas.height=h;
    const sample=document.createElement("canvas");sample.width=w;sample.height=h;
    const sctx=sample.getContext("2d",{willReadFrequently:true});
    sctx.drawImage(photo,0,0,w,h);
    const pixels=sctx.getImageData(0,0,w,h).data;
    ctx.clearRect(0,0,w,h);ctx.textAlign="center";ctx.textBaseline="middle";
    let n=0;
    for(let y=4;y<h;y+=7){
      for(let x=8;x<w;x+=21){
        const p=(y*w+x)*4,a=pixels[p+3]/255;
        if(a<.2)continue;
        const r=pixels[p],g=pixels[p+1],b=pixels[p+2];
        const lum=(r*.299+g*.587+b*.114)/255;
        if(lum<.06)continue;
        const pink=r>g*1.14&&r>b*1.07;
        ctx.globalAlpha=Math.min(1,a*(.5+lum*.55));
        ctx.fillStyle=pink?"#f58bb8":`rgb(${Math.round(r*.9+22)},${Math.round(g*.9+22)},${Math.round(b*.9+22)})`;
        ctx.font="600 7px Arial,sans-serif";
        ctx.fillText(words[n++%words.length],x,y,21);
      }
    }
    ctx.globalAlpha=1;
    // La foto se mantiene limpia unos instantes y luego se convierte en texto.
    const begin=performance.now()+2200,duration=5200;
    function frame(now){
      const t=Math.max(0,Math.min(1,(now-begin)/duration));
      const eased=t*t*(3-2*t);
      photo.style.opacity=String(1-eased);
      canvas.style.opacity=String(eased);
      if(t<1&&!intro.classList.contains("intro-done"))requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  if(photo.complete&&photo.naturalWidth)buildPortrait();
  else photo.addEventListener("load",buildPortrait,{once:true});
  photo.addEventListener("error",()=>console.error("No se pudo cargar assets/suyai-portrait.webp"),{once:true});
})();
