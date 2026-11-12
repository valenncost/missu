/* =========================================================
   missú · pedido.js
   El armado del pedido: cantidad, día, envío o retiro,
   datos, resumen y mensaje de WhatsApp (o vista previa en modo muestra).
   No guarda nada.
   ========================================================= */
(function () {
  "use strict";

  const M = window.MISSU;
  if (!M) return;
  const { C, plata, pad, esc } = M;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  const form = $("#pedido");
  const precio = Number(C.producto.precio) || 0;
  const max = Number(C.pedidos.maxPorciones) || 30;
  const cierre = Number(C.pedidos.horaCierre) || 17;
  const diasAdelante = Number(C.pedidos.diasAdelante) || 7;
  const cerrados = C.pedidos.cerrados || [];
  const costoEnvio = C.envios.costoEnvio;
  const diaGratis = C.envios.diaGratis;

  const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  const mayus = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const corta = (d) => `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`;

  const estado = { cantidad: 1, fecha: null };

  /* ---------------------------------------------- cantidad */
  const num = $("#cantidad");
  const cantInput = $("#cant-input");
  const [btnMenos, btnMas] = $$("[data-cant]", form);
  function pintarCantidad() {
    num.textContent = estado.cantidad;
    cantInput.value = estado.cantidad;
    $("#cantidad-txt").textContent = estado.cantidad === 1 ? "porción" : "porciones";
    btnMenos.disabled = estado.cantidad <= 1;
    btnMas.disabled = estado.cantidad >= max;
  }
  $$("[data-cant]", form).forEach((b) => b.addEventListener("click", () => {
    estado.cantidad = Math.min(max, Math.max(1, estado.cantidad + Number(b.dataset.cant)));
    pintarCantidad();
    resumen();
  }));

  /* ---------------------------------------------- días */
  const cajaDias = $("#dias");
  let fechas = [];
  function armarDias() {
    const ahora = new Date();
    const hoy = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());
    const hoyCerrado = ahora.getHours() >= cierre;
    const elegido = estado.fecha ? iso(estado.fecha) : null;
    fechas = [];
    let html = "";
    for (let i = 0; i <= diasAdelante; i++) {
      const d = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + i);
      fechas.push(d);
      const nombre = i === 0 ? "Hoy" : i === 1 ? "Mañana" : mayus(DIAS[d.getDay()]);
      const sub = (i < 2 ? DIAS[d.getDay()].slice(0, 3) + " " : "") + corta(d);
      const gratis = d.getDay() === diaGratis ? `<em>Envío gratis</em>` : "";
      if (i === 0 && hoyCerrado) {
        html += `<label class="dia dia--cerrado"><input type="radio" name="dia" value="${i}" disabled><span><b>Hoy ya cerraron los pedidos</b><small>Elegí otro día. Seguinos en Instagram para enterarte de todo.</small></span></label>`;
        continue;
      }
      const cerradoEseDia = cerrados.indexOf(iso(d)) !== -1;
      html += `<label class="dia"><input type="radio" name="dia" value="${i}"${cerradoEseDia ? " disabled" : ""}><span><b>${nombre}</b><small>${cerradoEseDia ? "No tomo pedidos" : sub}</small>${cerradoEseDia ? "" : gratis}</span></label>`;
    }
    cajaDias.innerHTML = html;
    // mantener lo elegido si sigue disponible; si no, el primer día libre
    const radios = $$('input[name="dia"]', cajaDias);
    let marcado = radios.find((r) => !r.disabled && iso(fechas[r.value]) === elegido) || radios.find((r) => !r.disabled);
    if (marcado) { marcado.checked = true; estado.fecha = fechas[marcado.value]; }
    const nota = $("#dia-nota");
    if (elegido && estado.fecha && iso(estado.fecha) !== elegido) {
      nota.textContent = "Cambié el día: el que habías elegido ya no está disponible.";
      nota.hidden = false;
    }
  }
  cajaDias.addEventListener("change", (e) => {
    if (e.target.name !== "dia") return;
    estado.fecha = fechas[e.target.value];
    $("#dia-nota").hidden = true;
    resumen();
  });

  /* ---------------------------------------------- envío o retiro */
  const envioDatos = $("#envio-datos");
  const retiroDatos = $("#retiro-datos");
  retiroDatos.textContent = C.envios.zonaRetiro ? "Retirás en " + C.envios.zonaRetiro + "." : "Te pasamos la dirección por WhatsApp.";
  const entrega = () => ($('input[name="entrega"]:checked', form) || {}).value || "envio";
  form.addEventListener("change", (e) => {
    if (e.target.name === "entrega") {
      const esEnvio = entrega() === "envio";
      envioDatos.hidden = !esEnvio;
      retiroDatos.hidden = esEnvio;
      resumen();
    }
  });

  // Cuánto sale el envío el día elegido: 0 = gratis, número = costo, null = a coordinar
  function envioDelDia() {
    if (entrega() !== "envio") return 0;
    if (estado.fecha && estado.fecha.getDay() === diaGratis) return 0;
    return typeof costoEnvio === "number" ? costoEnvio : null;
  }
  const textoEnvio = (v) => (v === null ? "a coordinar" : v === 0 ? "Gratis" : plata(v));

  /* ---------------------------------------------- formas de pago */
  $("#pagos").innerHTML = (C.pagos || []).map((p, i) =>
    `<label class="opcion"><input type="radio" name="pago" value="${esc(p)}"${i === 0 ? " checked" : ""}><span>${esc(p)}</span></label>`).join("");

  /* ---------------------------------------------- resumen */
  function resumen() {
    const sub = estado.cantidad * precio;
    const env = envioDelDia();
    $("#res-porciones").textContent = `${estado.cantidad} ${estado.cantidad === 1 ? "porción" : "porciones"} × ${plata(precio)}`;
    $("#res-subtotal").textContent = plata(sub);
    $("#res-envio").textContent = entrega() === "retiro" ? "Retirás vos" : textoEnvio(env);
    $("#envio-costo").textContent = textoEnvio(env) + (env === 0 && entrega() === "envio" ? " (es viernes)" : "");
    $("#res-total").textContent = plata(sub + (env || 0));
    const nota = $("#res-nota");
    nota.hidden = env !== null;
    nota.textContent = "Más el envío, que lo coordinamos por WhatsApp.";
  }

  /* ---------------------------------------------- validar */
  const campos = {
    nombre: { el: $("#nombre"), error: $("#nombre-error"), activo: () => true },
    direccion: { el: $("#direccion"), error: $("#direccion-error"), activo: () => entrega() === "envio" },
    barrio: { el: $("#barrio"), error: $("#barrio-error"), activo: () => entrega() === "envio" }
  };
  Object.values(campos).forEach((c) => c.el.addEventListener("input", () => {
    if (c.el.value.trim()) { c.el.removeAttribute("aria-invalid"); c.error.hidden = true; }
  }));

  function validar() {
    let primero = null;
    // orden de la pantalla: dirección, barrio, nombre
    ["direccion", "barrio", "nombre"].forEach((k) => {
      const c = campos[k];
      const mal = c.activo() && !c.el.value.trim();
      if (mal) c.el.setAttribute("aria-invalid", "true"); else c.el.removeAttribute("aria-invalid");
      c.error.hidden = !mal;
      if (mal && !primero) primero = c.el;
    });
    if (!estado.fecha) primero = primero || $('input[name="dia"]:not(:disabled)', cajaDias);
    return primero;
  }

  /* ---------------------------------------------- mensaje */
  function mensaje() {
    const n = estado.cantidad;
    const sub = n * precio;
    const env = envioDelDia();
    const d = estado.fecha;
    const lineas = [
      "¡Hola! Quiero hacer un pedido 🍮",
      `🧾 ${n} ${n === 1 ? "porción" : "porciones"} de tiramisú (${plata(sub)})`,
      `📅 ${mayus(DIAS[d.getDay()])} ${corta(d)}`
    ];
    if (entrega() === "envio") {
      const extra = env === null ? "envío a coordinar" : env === 0 ? "gratis" : "envío " + plata(env);
      lineas.push(`🛵 Envío a: ${campos.direccion.el.value.trim()}, ${campos.barrio.el.value.trim()} (${extra})`);
      if (env > 0) lineas.push(`💰 Total: ${plata(sub + env)}`);
    } else {
      lineas.push(`🛍️ Retiro (take away)${C.envios.zonaRetiro ? " en " + C.envios.zonaRetiro : ""}`);
    }
    const pago = ($('input[name="pago"]:checked', form) || {}).value;
    if (pago) lineas.push(`💳 Pago: ${pago}`);
    lineas.push(`👤 Nombre: ${campos.nombre.el.value.trim()}`);
    return lineas.join("\n");
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    // por si la página quedó abierta y pasó la hora de cierre
    const antes = estado.fecha && iso(estado.fecha);
    armarDias();
    if (antes && estado.fecha && iso(estado.fecha) !== antes) {
      resumen();
      $('input[name="dia"]:checked', cajaDias).focus();
      return;
    }
    const mal = validar();
    if (mal) { mal.focus(); return; }
    M.abrirWhatsApp(mensaje(), "Así nos llega tu pedido");
  });

  /* ---------------------------------------------- arranque */
  pintarCantidad();
  armarDias();
  resumen();
  // a las 17 h "hoy" se cierra solo, sin recargar (y a la medianoche cambian los días)
  const firma = () => { const a = new Date(); return iso(a) + (a.getHours() >= cierre); };
  let ultimaFirma = firma();
  setInterval(() => {
    if (firma() === ultimaFirma) return;
    ultimaFirma = firma();
    armarDias();
    resumen();
  }, 60 * 1000);
})();
