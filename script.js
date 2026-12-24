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
window.setTimeout(finishIntro,10300);




// Genera un retrato formado por palabras cortas en varios idiomas.
(() => {
  const canvas=document.getElementById("textPortrait");
  const photo=document.querySelector(".intro-photo");
  if(!canvas||!photo)return;
  const ctx=canvas.getContext("2d",{willReadFrequently:true});
  const words=["sorry","perdón","pardon","scusa","ごめん","미안해","对不起","sorry","lo siento"];
  function build(){
    if(!photo.naturalWidth)return;
    const w=840,h=Math.round(w*photo.naturalHeight/photo.naturalWidth);
    canvas.width=w;canvas.height=h;
    const sample=document.createElement("canvas");sample.width=w;sample.height=h;
    const sctx=sample.getContext("2d",{willReadFrequently:true});
    sctx.drawImage(photo,0,0,w,h);
    const data=sctx.getImageData(0,0,w,h).data;
    ctx.clearRect(0,0,w,h);ctx.textAlign="center";ctx.textBaseline="middle";
    let n=0;
    for(let y=4;y<h;y+=8){
      for(let x=10;x<w;x+=25){
        const p=(y*w+x)*4,a=data[p+3]/255;
        if(a<.2)continue;
        const r=data[p],g=data[p+1],b=data[p+2];
        const lum=(r*.299+g*.587+b*.114)/255;
        if(lum<.075)continue;
        const pink=r>g*1.16&&r>b*1.08;
        ctx.globalAlpha=Math.min(.98,a*(.48+lum*.58));
        ctx.fillStyle=pink?"#f58bb8":`rgb(${Math.round(r*.9+22)},${Math.round(g*.9+22)},${Math.round(b*.9+22)})`;
        ctx.font="600 7px Arial,sans-serif";
        ctx.fillText(words[n++%words.length],x,y,24);
      }
    }
    ctx.globalAlpha=1;
  }
  if(photo.complete&&photo.naturalWidth)build();
  else photo.addEventListener("load",build,{once:true});
  window.addEventListener("resize",build);
})();
