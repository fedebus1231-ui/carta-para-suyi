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


// Retrato tipográfico: las palabras forman la misma fotografía.
(() => {
  const canvas = document.getElementById("textPortrait");
  const photo = document.querySelector(".intro-photo");
  if (!canvas || !photo) return;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const phrases = ["sorry", "lo siento", "désolé", "scusa", "ごめん", "미안해", "对不起", "verzeih"];
  function buildTextPortrait() {
    if (!photo.complete || !photo.naturalWidth) return;
    const width = 700, height = Math.round(width * photo.naturalHeight / photo.naturalWidth);
    canvas.width = width; canvas.height = height;
    const sample = document.createElement("canvas");
    sample.width = width; sample.height = height;
    const sampleCtx = sample.getContext("2d", { willReadFrequently: true });
    sampleCtx.drawImage(photo, 0, 0, width, height);
    const pixels = sampleCtx.getImageData(0, 0, width, height).data;
    ctx.clearRect(0, 0, width, height);
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    let index = 0;
    for (let y = 4; y < height; y += 9) {
      for (let x = 5; x < width; x += 12) {
        const p = (y * width + x) * 4;
        const alpha = pixels[p + 3] / 255;
        const r = pixels[p], g = pixels[p + 1], b = pixels[p + 2];
        if (alpha < .18) continue;
        const light = (r * .299 + g * .587 + b * .114) / 255;
        if (light < .12) continue;
        const word = phrases[index++ % phrases.length];
        const pink = r > g * 1.18 && r > b * 1.08;
        ctx.globalAlpha = Math.min(.95, alpha * (.42 + light * .68));
        ctx.fillStyle = pink ? "#f27eae" : `rgb(${Math.round(r*.88+30)},${Math.round(g*.88+30)},${Math.round(b*.88+30)})`;
        ctx.font = "600 6px Arial, sans-serif";
        ctx.fillText(word, x, y, 17);
      }
    }
    ctx.globalAlpha = 1;
  }
  if (photo.complete) buildTextPortrait();
  else photo.addEventListener("load", buildTextPortrait, { once: true });
  window.addEventListener("resize", buildTextPortrait);
})();
