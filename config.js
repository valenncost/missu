/*
  ============================================================
  missú · DATOS DE LA WEB
  ============================================================
  Acá está todo lo que se puede cambiar sin tocar el diseño.
  Cambiá lo que está entre comillas (o los números) y guardá.
  Ojo: no borres las comas ni las llaves { } [ ].
*/
window.CONFIG = {

  /* ---------- MODO MUESTRA ----------
     true  = el botón de WhatsApp NO manda nada: muestra una vista previa del mensaje.
             (Sirve para mostrar la web en el portfolio sin que la gente escriba de verdad.)
     false = funciona normal y abre WhatsApp.
     También se activa sola si la dirección termina en ?muestra  */
  modoMuestra: false,

  /* ---------- EL NEGOCIO ---------- */
  negocio: {
    nombre: "missú",
    ciudad: "Bahía Blanca",
    provincia: "Buenos Aires",
    whatsapp: "5492915055056",               // sin +, sin espacios ni guiones
    telefonoVisible: "+54 9 291 505-5056",   // como se lee en pantalla
    instagram: { usuario: "@missu.bahia", url: "https://instagram.com/missu.bahia" }
  },

  /* ---------- EL TIRAMISÚ ---------- */
  producto: {
    precio: 8500,                            // solo el número, sin $ ni puntos
    medidas: "7,5 × 10,5 × 5,5 cm",          // ancho × largo × alto
    descripcion: "Vainillas mojadas en café, crema, mascarpone y cacao espolvoreado."
  },

  /* ---------- PEDIDOS ---------- */
  pedidos: {
    horaCierre: 17,        // hasta qué hora tomás pedidos para el mismo día (17 = 5 de la tarde)
    diasAdelante: 7,       // cuántos días para adelante se puede elegir, además de hoy
    maxPorciones: 30,      // tope de porciones por pedido desde la web
    cerrados: []           // días sin pedidos (vacaciones, feriados), así: ["2026-12-25", "2027-01-01"]
  },

  /* ---------- ENVÍOS Y RETIRO ---------- */
  envios: {
    costoEnvio: null,      // costo del envío (de sábado a jueves). null = se muestra "a coordinar". Ejemplo: 2000
    diaGratis: 5,          // día con envío gratis: 0 = domingo, 1 = lunes … 5 = viernes, 6 = sábado
    zonaRetiro: ""         // dónde se retira. Si queda vacío, se muestra "Te pasamos la dirección por WhatsApp"
  },

  /* ---------- FORMAS DE PAGO ---------- */
  pagos: ["Efectivo", "Transferencia"],

  /* ---------- MENSAJE DE WHATSAPP ----------
     El que se manda desde los botones sueltos (arriba de todo, abajo de todo).
     El del pedido se arma solo con lo que elige la persona. */
  mensajeConsulta: "¡Hola! Quiero pedir tiramisú 🍮",
  mensajeEventos: "¡Hola! Quería consultar por un pedido personalizado / para un evento 🍮",

  /* ---------- FOTOS ----------
     Todas están en img/. Para cambiar una, copiala en img/ y cambiá el nombre acá.
     "alt" es la descripción para quien no ve la foto (y para Google). */

  // La foto de "La porción", al lado de las medidas
  fotoPorcion: { src: "img/lateral-1.webp", alt: "Porción de tiramisú de costado, con las capas a la vista" },

  // Galería "De cerca" (se abren en grande al tocarlas). Para sumar una, agregá un renglón.
  fotos: [
    { src: "img/capas-detalle.webp", alt: "Primer plano de las capas: vainillas mojadas en café, crema de mascarpone y cacao" },
    { src: "img/arriba-1.webp",      alt: "Porción de tiramisú vista desde arriba, cubierta de cacao" }
  ],

  // "Así llegan los pedidos"
  fotosPedidos: [
    { src: "img/cajitas-1.webp", alt: "Varias cajitas de missú sobre una mesa de madera, cada una con su faja y cuchara" },
    { src: "img/cajitas-2.webp", alt: "Pedidos de missú listos para entregar: cajitas con faja y cuchara" }
  ]
};
