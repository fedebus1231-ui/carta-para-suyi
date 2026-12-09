const openButton=document.getElementById("openLetter");
const backButton=document.getElementById("backToCover");
const letterWrap=document.getElementById("letterWrap");
let opening=false;
let closing=false;

function openLetter(){
  if(opening || document.body.classList.contains("open")) return;
  opening=true;
  document.body.classList.add("open");

  // Dejamos que se complete la apertura del sobre antes de mostrar la carta.
  window.setTimeout(()=>{
    letterWrap.classList.add("visible");
    letterWrap.classList.remove("closing");
    letterWrap.setAttribute("aria-hidden","false");
    letterWrap.scrollIntoView({
      behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",
      block:"start"
    });
    opening=false;
  },650);
}

function closeLetter(){
  if(closing) return;
  closing=true;
  letterWrap.classList.remove("visible");
  letterWrap.classList.add("closing");

  window.setTimeout(()=>{
    letterWrap.classList.remove("closing");
    letterWrap.setAttribute("aria-hidden","true");
    document.body.classList.remove("open");
    window.scrollTo({
      top:0,
      behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"
    });
    openButton.focus({preventScroll:true});
    closing=false;
  },350);
}

openButton.addEventListener("click",openLetter);
backButton.addEventListener("click",closeLetter);
