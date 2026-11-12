/* =========================================================
   missú · app.js
   Llena la página con los datos de config.js y maneja
   nav, galería, visor de fotos, botón flotante y modo muestra.
   ========================================================= */
(function () {
  "use strict";

  const C = window.CONFIG;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const plata = (n) => "$" + Math.round(Number(n)).toLocaleString("es-AR");
  const pad = (n) => String(n).padStart(2, "0");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Modo muestra: ?muestra en la URL o config.modoMuestra = true
  const muestra = C.modoMuestra === true || new URLSearchParams(location.search).has("muestra");

  const waLink = (texto) => "https://wa.me/" + C.negocio.whatsapp + (texto ? "?text=" + encodeURIComponent(texto) : "");

  /* ---------------------------------------------- datos desde config */
  $$("[data-precio]").forEach((el) => { el.textContent = plata(C.producto.precio); });
  $$("[data-medidas]").forEach((el) => { el.textContent = C.producto.medidas; });
  $$("[data-descripcion]").forEach((el) => { el.textContent = C.producto.descripcion; });
  $$("[data-hora-cierre]").forEach((el) => { el.textContent = C.pedidos.horaCierre; });
  $$("[data-wa-consulta]").forEach((a) => { a.href = waLink(C.mensajeConsulta); });
  $$("[data-wa-eventos]").forEach((a) => { a.href = waLink(C.mensajeEventos || C.mensajeConsulta); });
  $$("[data-ig]").forEach((a) => { a.href = C.negocio.instagram.url; });
  $$("[data-ig-usuario]").forEach((el) => { el.textContent = C.negocio.instagram.usuario; });
  $$("[data-tel]").forEach((el) => { el.textContent = C.negocio.telefonoVisible; });

  const costo = C.envios.costoEnvio;
  const costoTexto = typeof costo === "number" ? (costo > 0 ? plata(costo) : "gratis") : "a coordinar";
  $("#envios-retiro").textContent = C.envios.zonaRetiro ? "Retiro en " + C.envios.zonaRetiro + "." : "Te pasamos la dirección por WhatsApp.";

  // Datos para Google, con el precio de config
  (function () {
    const tag = $("#datos-estructurados");
    try {
      const d = JSON.parse(tag.textContent);
      d.telephone = "+" + C.negocio.whatsapp;
      d.priceRange = plata(C.producto.precio);
      d.sameAs = [C.negocio.instagram.url];
      d.makesOffer.price = String(C.producto.precio);
      d.makesOffer.itemOffered.description = C.producto.descripcion + " " + C.producto.medidas + ".";
      tag.textContent = JSON.stringify(d);
    } catch (e) { /* si falla, queda el que está en el HTML */ }
  })();

  /* ---------------------------------------------- nav: línea abajo al bajar */
  const nav = $(".nav");
  const pintarNav = () => nav.classList.toggle("con-borde", window.scrollY > 8);
  window.addEventListener("scroll", pintarNav, { passive: true });
  pintarNav();

  /* ---------------------------------------------- fotos de "La porción" y "Así llegan los pedidos" */
  const fotoPorcion = $("[data-foto-porcion]");
  if (C.fotoPorcion && fotoPorcion) { fotoPorcion.src = C.fotoPorcion.src; fotoPorcion.alt = C.fotoPorcion.alt; }
  $("#llega-fotos").innerHTML = (C.fotosPedidos || []).map((f) => `
    <figure class="llega__foto"><img src="${esc(f.src)}" alt="${esc(f.alt)}" width="1050" height="1400" loading="lazy" decoding="async"></figure>`).join("");

  /* ---------------------------------------------- galería + visor */
  const fotos = C.fotos || [];
  const galeria = $("#galeria");
  galeria.innerHTML = fotos.map((f, i) => `
    <li><button type="button" data-foto="${i}" aria-label="Ver grande: ${esc(f.alt)}">
      <img src="${esc(f.src)}" alt="${esc(f.alt)}" width="1050" height="1400" loading="lazy" decoding="async">
    </button></li>`).join("");

  // El visor muestra las fotos de la galería
  const visor = $("#visor");
  const vImg = $("img", visor);
  const vCap = $("figcaption", visor);
  const LISTAS = {
    fotos: { items: fotos, nombre: "Foto", caption: (f) => f.alt }
  };
  let lista = LISTAS.fotos;
  let actual = 0;
  let quienAbrioVisor = null;

  function mostrar(i) {
    const items = lista.items;
    actual = (i + items.length) % items.length;
    vImg.src = items[actual].src;
    vImg.alt = items[actual].alt;
    vCap.textContent = lista.caption(items[actual]) + " (" + (actual + 1) + " de " + items.length + ")";
  }
  function abrirVisor(cual, i) {
    lista = LISTAS[cual];
    quienAbrioVisor = document.activeElement;
    visor.setAttribute("aria-label", lista.nombre + " ampliada");
    $(".visor__nav--izq", visor).setAttribute("aria-label", lista.nombre + " anterior");
    $(".visor__nav--der", visor).setAttribute("aria-label", lista.nombre + " siguiente");
    mostrar(i);
    visor.hidden = false;
    document.documentElement.style.overflow = "hidden";
    $(".visor__x", visor).focus();
  }
  function cerrarVisor() {
    visor.hidden = true;
    document.documentElement.style.overflow = "";
    if (quienAbrioVisor && quienAbrioVisor.focus) quienAbrioVisor.focus();
  }
  galeria.addEventListener("click", (e) => {
    const b = e.target.closest("[data-foto]");
    if (b) abrirVisor("fotos", Number(b.dataset.foto));
  });
  $(".visor__x", visor).addEventListener("click", cerrarVisor);
  $(".visor__nav--izq", visor).addEventListener("click", () => mostrar(actual - 1));
  $(".visor__nav--der", visor).addEventListener("click", () => mostrar(actual + 1));
  visor.addEventListener("click", (e) => { if (e.target === visor) cerrarVisor(); });
  document.addEventListener("keydown", (e) => {
    if (visor.hidden) return;
    if (e.key === "Escape") cerrarVisor();
    else if (e.key === "ArrowLeft") mostrar(actual - 1);
    else if (e.key === "ArrowRight") mostrar(actual + 1);
    else if (e.key === "Tab") {
      const b = $$("button", visor), primero = b[0], ultimo = b[b.length - 1];
      if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
    }
  });
  // deslizar con el dedo para pasar de foto
  (function () {
    let x0 = null;
    visor.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    visor.addEventListener("touchend", (e) => {
      if (x0 == null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) mostrar(actual + (dx < 0 ? 1 : -1));
      x0 = null;
    }, { passive: true });
  })();

  /* ---------------------------------------------- vista previa de WhatsApp (modo muestra) */
  const horaAhora = () => { const d = new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  function vistaPreviaWhatsApp(texto, titulo) {
    const viejo = $(".wa-root");
    if (viejo) viejo.remove();
    const quienAbrio = document.activeElement;
    const root = document.createElement("div");
    root.className = "wa-root";
    root.innerHTML = `
      <div class="wa-fondo"></div>
      <div class="wa-caja" role="dialog" aria-modal="true" aria-labelledby="wa-titulo">
        <div class="wa-caja__cabeza">
          <h2 id="wa-titulo">${esc(titulo || "Así nos llega tu mensaje")}</h2>
          <button class="wa-x" type="button" aria-label="Cerrar"><svg aria-hidden="true"><use href="#i-x"/></svg></button>
        </div>
        <div class="wa-tel">
          <div class="wa-tel__barra">
            <span class="wa-tel__avatar"><img class="vasito-ico" src="img/vasito.png" alt="" width="157" height="157"></span>
            <div><b>${esc(C.negocio.nombre)} · tiramisú</b><small>${esc(C.negocio.telefonoVisible)}</small></div>
          </div>
          <div class="wa-tel__chat">
            <div class="wa-burbuja"><p>${esc(texto)}</p>
              <span class="wa-meta">${horaAhora()} <svg viewBox="0 0 18 12" aria-hidden="true"><path d="M1 6.5l3 3 6-7M7 9.5l1 1 6-8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
            </div>
          </div>
        </div>
        <p class="wa-nota">Es una muestra: no se envía nada. En la web real se abre WhatsApp con este mensaje listo para mandar.</p>
        <button class="btn btn--marron wa-ok" type="button">Entendido</button>
      </div>`;
    document.body.appendChild(root);
    document.documentElement.style.overflow = "hidden";
    const cerrar = () => {
      root.remove();
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", teclas);
      if (quienAbrio && quienAbrio.focus) quienAbrio.focus();
    };
    const teclas = (e) => {
      if (e.key === "Escape") cerrar();
      if (e.key === "Tab") {
        const b = $$("button", root), primero = b[0], ultimo = b[b.length - 1];
        if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
        else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
      }
    };
    document.addEventListener("keydown", teclas);
    $(".wa-fondo", root).addEventListener("click", cerrar);
    $(".wa-x", root).addEventListener("click", cerrar);
    $(".wa-ok", root).addEventListener("click", cerrar);
    if (window.gsap && !reduce.matches) gsap.from($(".wa-caja", root), { y: 24, autoAlpha: 0, duration: 0.4, ease: "power3.out" });
    $(".wa-ok", root).focus();
  }

  // Abre WhatsApp con el texto, o muestra la vista previa en modo muestra
  function abrirWhatsApp(texto, titulo) {
    if (muestra) { vistaPreviaWhatsApp(texto, titulo); return; }
    const url = waLink(texto);
    const w = window.open(url, "_blank", "noopener");
    if (!w) location.href = url;
  }

  // En modo muestra, cualquier link a wa.me muestra la vista previa en vez de abrir WhatsApp
  if (muestra) {
    $("#muestra-aviso").hidden = false;
    document.addEventListener("click", (e) => {
      const a = e.target.closest && e.target.closest('a[href^="https://wa.me/"]');
      if (!a) return;
      e.preventDefault();
      e.stopPropagation();
      let texto = "";
      try { texto = new URL(a.href).searchParams.get("text") || ""; } catch (err) { /* nada */ }
      vistaPreviaWhatsApp(texto || C.mensajeConsulta);
    }, true);
  }

  /* ---------------------------------------------- botón flotante */
  // Aparece al bajar y se esconde en el hero (que ya tiene su botón) y cuando ya estás en Pedí.
  (function () {
    const flot = $(".flotante");
    const pedir = $("#pedir");
    const hero = $(".hero");
    let enPedir = false, enHero = true;
    const pintar = () => flot.classList.toggle("oculto", enPedir || enHero || window.scrollY < 240);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([en]) => { enPedir = en.isIntersecting; pintar(); }, { threshold: 0.08 }).observe(pedir);
      new IntersectionObserver(([en]) => { enHero = en.isIntersecting; pintar(); }, { rootMargin: "0px 0px -35% 0px" }).observe(hero);
    } else enHero = false;
    window.addEventListener("scroll", pintar, { passive: true });
    pintar();
  })();

  /* ---------------------------------------------- entrada de "Así llegan los pedidos" */
  // Las fotos se abren con un leve zoom out, una después de la otra.
  if (window.gsap && window.ScrollTrigger && !reduce.matches) {
    gsap.registerPlugin(ScrollTrigger);
    $$(".llega__foto").forEach((foto, i) => {
      gsap.timeline({ scrollTrigger: { trigger: foto, start: "top 82%", once: true }, delay: i * 0.15 })
        .fromTo(foto, { clipPath: "inset(14% 14% 14% 14% round 6px)" }, { clipPath: "inset(0% 0% 0% 0% round 6px)", duration: 1.1, ease: "power3.inOut" })
        .fromTo($("img", foto), { scale: 1.18 }, { scale: 1, duration: 1.5, ease: "power2.out" }, 0);
    });
  }

  /* ---------------------------------------------- compartido con pedido.js y giro.js */
  window.MISSU = { C, muestra, plata, pad, esc, waLink, abrirWhatsApp, vistaPreviaWhatsApp, reduce };
})();

/* Pedido en una hoja encima de la página: la abren todos los "Pedir" (y cualquier link a #pedir) */
(function () {
  var hoja = document.getElementById("pedido-caja");
  var btn = document.getElementById("pedir-abrir");
  if (!hoja) return;
  var panel = hoja.querySelector(".hoja__panel");
  var cuerpo = hoja.querySelector(".hoja__cuerpo");
  var quienAbrio = null;

  function abrir() {
    if (!hoja.hidden) return;
    quienAbrio = document.activeElement;
    hoja.hidden = false;
    document.documentElement.classList.add("con-hoja");
    if (btn) btn.setAttribute("aria-expanded", "true");
    cuerpo.scrollTop = 0;
    panel.focus({ preventScroll: true });
    document.addEventListener("keydown", teclas);
  }
  function cerrar() {
    if (hoja.hidden) return;
    hoja.hidden = true;
    document.documentElement.classList.remove("con-hoja");
    if (btn) btn.setAttribute("aria-expanded", "false");
    document.removeEventListener("keydown", teclas);
    if (location.hash === "#pedir") history.replaceState(null, "", location.pathname + location.search);
    if (quienAbrio && quienAbrio.focus) quienAbrio.focus({ preventScroll: true });
  }
  function teclas(e) {
    if (document.querySelector(".wa-root")) return; // la vista previa de WhatsApp está arriba y maneja sus teclas
    if (e.key === "Escape") { cerrar(); return; }
    if (e.key !== "Tab") return;
    var foco = Array.prototype.filter.call(
      panel.querySelectorAll("button, input, a[href], output"),
      function (el) { return !el.disabled && el.type !== "hidden" && el.offsetParent !== null && el.tagName !== "OUTPUT"; }
    );
    var primero = foco[0], ultimo = foco[foco.length - 1];
    if (e.shiftKey && (document.activeElement === primero || document.activeElement === panel)) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
  }

  hoja.addEventListener("click", function (e) { if (e.target.closest("[data-cerrar-pedido]")) cerrar(); });
  if (btn) btn.addEventListener("click", abrir);
  document.querySelectorAll('a[href="#pedir"]').forEach(function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); abrir(); });
  });
  if (location.hash === "#pedir") abrir();
})();
