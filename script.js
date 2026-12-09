const openButton=document.getElementById("openLetter");
const backButton=document.getElementById("backToCover");
const letterWrap=document.getElementById("letterWrap");
function openLetter(){
  document.body.classList.add("open");
  window.setTimeout(()=>{
    letterWrap.classList.add("visible");
    letterWrap.setAttribute("aria-hidden","false");
    letterWrap.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});
  },420);
}
function closeLetter(){
  letterWrap.classList.remove("visible");
  letterWrap.setAttribute("aria-hidden","true");
  document.body.classList.remove("open");
  window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
}
openButton.addEventListener("click",openLetter);
backButton.addEventListener("click",closeLetter);
