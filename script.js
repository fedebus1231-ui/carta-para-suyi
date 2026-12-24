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
