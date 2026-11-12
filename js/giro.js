/* =========================================================
   missú · giro.js
   El tiramisú del hero gira con el scroll: una secuencia de
   100 cuadros (img/giro/) dibujada en un <canvas>, como en
   las páginas de producto de Apple.
   Si hay "menos movimiento" o algo no carga, queda la foto quieta.
   ========================================================= */
(function () {
  "use strict";

  const M = window.MISSU;
  const hero = document.querySelector(".hero");
  const canvas = document.getElementById("giro");
  const sombra = document.querySelector(".giro__sombra");
  if (!M || !hero || !canvas) return;
  if (M.reduce.matches || !window.gsap || !window.ScrollTrigger) return; // queda la foto quieta

  const TOTAL = 100;
  const ANCHO = 848, ALTO = 560;
  const ruta = (i) => "img/giro/giro-" + String(i).padStart(3, "0") + ".webp";

  // Dónde apoya el tiramisú en cada cuadro (medido sobre los 100 cuadros, en px de 848 × 560).
  // Sirve para que la sombra quede pegada a la base mientras gira.
  const BASE = [464,458,451,465,475,482,488,494,500,504,508,512,515,518,519,520,521,521,520,518,515,512,509,505,501,497,493,494,498,502,505,507,509,510,510,510,509,507,505,502,498,494,489,484,478,472,465,458,451,458,464,471,477,484,491,498,504,510,515,520,524,528,531,534,535,536,537,536,535,534,531,528,524,521,517,513,509,517,524,527,531,533,535,536,536,536,535,533,531,528,524,520,515,510,504,498,491,484,477,471];
  const CX = [425,436,447,445,442,440,436,433,429,425,421,418,414,410,407,404,402,399,398,396,395,394,395,395,402,425,447,454,455,455,455,454,452,450,448,445,442,439,436,432,428,425,421,417,414,410,407,404,402,414,425,436,447,446,443,440,436,433,429,425,421,418,414,410,407,404,402,399,398,396,395,394,395,395,402,425,447,455,455,455,455,454,452,450,448,445,442,439,436,432,428,425,421,417,414,410,407,404,402,413];
  const PIE = [727,725,720,738,754,767,777,785,789,791,790,785,778,768,754,738,719,698,673,646,616,584,549,512,486,487,486,512,548,584,615,645,673,698,719,738,754,768,778,786,790,791,790,786,777,768,754,738,720,725,727,725,720,737,753,767,778,785,789,791,790,785,778,768,754,738,719,698,673,646,616,584,549,512,486,487,486,511,548,583,615,645,672,698,719,738,754,768,777,786,790,791,790,786,777,768,754,738,720,724];

  // En el celu, uno de cada dos cuadros (50) para que cargue rápido
  const paso = window.innerWidth < 700 ? 2 : 1;
  const cuadros = [];
  for (let i = 0; i < TOTAL; i += paso) cuadros.push(i);
  const n = cuadros.length;
  const imagenes = new Array(n).fill(null); // las que ya están listas para dibujar

  const ctx = canvas.getContext("2d");
  let dibujado = -1;   // índice (en "cuadros") del que está en pantalla
  let objetivo = 0;    // el que corresponde al scroll

  function cargar(k) {
    return new Promise((ok) => {
      const img = new Image();
      img.decoding = "async";
      img.src = ruta(cuadros[k]);
      const listo = () => { imagenes[k] = img; ok(true); };
      img.onerror = () => ok(false);
      if (img.decode) img.decode().then(listo, () => (img.complete && img.naturalWidth ? listo() : ok(false)));
      else img.onload = listo;
    });
  }

  // El cuadro cargado más cercano al que pide el scroll
  function masCercano(k) {
    for (let d = 0; d < n; d++) {
      if (k - d >= 0 && imagenes[k - d]) return k - d;
      if (k + d < n && imagenes[k + d]) return k + d;
    }
    return -1;
  }

  function dibujar(forzar) {
    const k = masCercano(objetivo);
    if (k < 0 || (k === dibujado && !forzar)) return;
    const w = canvas.width, h = canvas.height;
    // centrado y contenido: entra entero
    const s = Math.min(w / ANCHO, h / ALTO);
    const dw = ANCHO * s, dh = ALTO * s;
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(imagenes[k], (w - dw) / 2, (h - dh) / 2, dw, dh);
    dibujado = k;
    if (sombra) {
      const c = cuadros[k];
      sombra.style.setProperty("--x", (CX[c] / ANCHO * 100).toFixed(2) + "%");
      sombra.style.setProperty("--y", (BASE[c] / ALTO * 100).toFixed(2) + "%");
      sombra.style.setProperty("--ancho", (PIE[c] / ANCHO * 100).toFixed(2) + "%");
    }
  }

  // El canvas en píxeles reales de la pantalla (máximo 2x)
  function medir() {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      dibujar(true);
    }
  }

  // Orden de carga: primero salteados (cada 16, 8, 4, 2) y después el resto,
  // así si el usuario baja rápido siempre hay uno parecido para mostrar.
  function ordenDeCarga() {
    const orden = [], visto = new Set([0]);
    [16, 8, 4, 2, 1].forEach((s) => {
      for (let k = 0; k < n; k += s) if (!visto.has(k)) { visto.add(k); orden.push(k); }
    });
    return orden;
  }
  function cargarElResto() {
    const cola = ordenDeCarga();
    const siguiente = () => {
      const k = cola.shift();
      if (k === undefined) return;
      cargar(k).then(() => {
        // si este queda más cerca de lo que pide el scroll, lo muestro
        if (Math.abs(k - objetivo) < Math.abs(dibujado - objetivo)) dibujar();
        siguiente();
      });
    };
    for (let i = 0; i < 6; i++) siguiente();
  }

  /* ---------------------------------------------- arranque */
  cargar(0).then((ok) => {
    if (!ok) return; // falló: queda la foto quieta
    document.documentElement.classList.add("con-giro");
    medir();
    dibujar(true);
    if ("ResizeObserver" in window) new ResizeObserver(medir).observe(canvas);
    else window.addEventListener("resize", medir);
    armarScroll();
    // El resto de los cuadros baja después de que cargó la página, para no frenar lo primero que se ve
    const despues = () => ("requestIdleCallback" in window ? requestIdleCallback(cargarElResto, { timeout: 1500 }) : setTimeout(cargarElResto, 300));
    if (document.readyState === "complete") despues(); else window.addEventListener("load", despues, { once: true });
  });

  /* ---------------------------------------------- scroll */
  function armarScroll() {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const estado = { f: 0 };
    const acciones = hero.querySelector(".relato__acciones");
    const capas = gsap.utils.toArray(".relato__capa", hero);
    const pista = hero.querySelector(".hero__pista");
    const entra = { autoAlpha: 1, y: 0, duration: 0.06, ease: "power2.out" };
    const sale = { autoAlpha: 0, y: -14, duration: 0.05, ease: "power2.in" };

    gsap.set(capas, { autoAlpha: 0, y: 16 });

    // La línea de tiempo dura 1: el giro va de 0 a 1 y los textos se ubican sobre eso
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: () => "+=" + Math.round(window.innerHeight * 2.5),
        pin: true,
        scrub: 0.5,
        invalidateOnRefresh: true
      }
    });
    tl.to(estado, {
      f: n - 1, duration: 1, ease: "none",
      onUpdate: () => { objetivo = Math.round(estado.f); dibujar(); }
    }, 0);
    if (pista) tl.to(pista, { autoAlpha: 0, duration: 0.04 }, 0);
    tl.to(acciones, sale, 0.05);
    tl.to(capas[0], entra, 0.12).to(capas[0], sale, 0.32);
    tl.to(capas[1], entra, 0.39).to(capas[1], sale, 0.58);
    tl.to(capas[2], entra, 0.65).to(capas[2], sale, 0.82);
    tl.fromTo(acciones, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.08, ease: "power2.out", immediateRender: false }, 0.88);
  }
})();
