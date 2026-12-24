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
window.setTimeout(finishIntro, 16500);







/* Retrato tipográfico: las palabras viajan desde fuera y reconstruyen la fotografía. */
(() => {
  const canvas = document.getElementById("textPortrait");
  const photo = document.querySelector(".intro-photo");
  const intro = document.getElementById("cinemaIntro");
  if (!canvas || !photo || !intro) return;

  const ctx = canvas.getContext("2d");
  const words = ["sorry", "lo siento", "pardon", "scusa", "ごめん", "미안해", "对不起", "perdón", "I'm sorry"];
  let particles = [];
  let started = false;
  let frameId = 0;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function makePortrait() {
    if (started || !photo.naturalWidth) return;
    started = true;

    // El lienzo conserva la proporción real de la foto y trabaja en alta resolución.
    const width = 1200;
    const height = Math.round(width * photo.naturalHeight / photo.naturalWidth);
    canvas.width = width;
    canvas.height = height;

    const sample = document.createElement("canvas");
    sample.width = width;
    sample.height = height;
    const sampleCtx = sample.getContext("2d", { willReadFrequently: true });
    sampleCtx.drawImage(photo, 0, 0, width, height);
    const pixels = sampleCtx.getImageData(0, 0, width, height).data;

    let index = 0;
    for (let y = 4; y < height; y += 8) {
      for (let x = 5; x < width; x += 15) {
        const p = (y * width + x) * 4;
        const alpha = pixels[p + 3] / 255;
        if (alpha < 0.12) continue;

        const red = pixels[p], green = pixels[p + 1], blue = pixels[p + 2];
        const luminance = (red * 0.299 + green * 0.587 + blue * 0.114) / 255;
        if (luminance < 0.025) continue;

        const pink = red > green * 1.10 && red > blue * 1.05;
        const shade = Math.round(38 + luminance * 205);
        const color = pink ? "rgb(255,145,194)" : `rgb(${shade},${shade},${shade})`;

        // Cada palabra comienza dispersa alrededor del retrato y termina en su píxel de origen.
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.max(width, height) * (0.28 + Math.random() * 0.72);
        particles.push({
          x, y,
          sx: x + Math.cos(angle) * distance,
          sy: y + Math.sin(angle) * distance,
          word: words[index++ % words.length],
          color,
          alpha: Math.min(1, alpha * (0.62 + luminance * 0.38)),
          size: 6.2 + Math.random() * 1.4,
          delay: Math.random() * 0.38
        });
      }
    }

    function draw(progress) {
      ctx.clearRect(0, 0, width, height);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (const particle of particles) {
        const local = Math.max(0, Math.min(1, (progress - particle.delay) / (1 - particle.delay)));
        const eased = 1 - Math.pow(1 - local, 3.2);
        const x = particle.sx + (particle.x - particle.sx) * eased;
        const y = particle.sy + (particle.y - particle.sy) * eased;

        // Las palabras ganan definición a medida que se acercan a su posición final.
        ctx.globalAlpha = particle.alpha * Math.min(1, progress * 2.8);
        ctx.fillStyle = particle.color;
        ctx.font = `600 ${particle.size}px Arial, "Noto Sans CJK JP", sans-serif`;
        ctx.fillText(particle.word, x, y);
      }
      ctx.globalAlpha = 1;
    }

    if (reduceMotion) {
      draw(1);
      photo.style.opacity = "0";
      canvas.style.opacity = "1";
      return;
    }

    const startAt = performance.now() + 2200;
    const duration = 7600;

    function animate(now) {
      if (intro.classList.contains("intro-done")) {
        cancelAnimationFrame(frameId);
        return;
      }
      const progress = Math.max(0, Math.min(1, (now - startAt) / duration));
      draw(progress);

      // La foto permanece nítida al principio; luego se disuelve cuando las palabras llegan.
      const dissolve = Math.max(0, Math.min(1, (progress - 0.16) / 0.62));
      photo.style.opacity = String(1 - dissolve);
      canvas.style.opacity = String(Math.min(1, Math.max(0, (progress - 0.04) / 0.38)));

      if (progress < 1) frameId = requestAnimationFrame(animate);
    }
    frameId = requestAnimationFrame(animate);
  }

  if (photo.complete && photo.naturalWidth) makePortrait();
  else photo.addEventListener("load", makePortrait, { once: true });
  photo.addEventListener("error", () => console.error("No se pudo cargar el retrato tipográfico."), { once: true });
})();