# missú — web del emprendimiento de tiramisú (proyecto de Cono)

Armá desde cero la web de **missú**, un emprendimiento de tiramisú artesanal de Bahía Blanca.
Es un trabajo real de la agencia Cono y tiene que quedar a nivel portfolio, impecable en el celu.
La pieza central es **un tiramisú 3D hecho con código que se mueve con el scroll**.

Antes de diseñar, usá la skill **frontend-design** y las skills de **GSAP** que están instaladas.

---

## Reglas

- Trabajá **solo dentro de esta carpeta** (`CONO/demos/tiramisu`).
- Podés **leer** `../barberia/` como referencia de estructura y del modo muestra de WhatsApp, pero no la modifiques.
- No hagas `git push` ni publiques nada.
- El sitio es estático: HTML, CSS y JS puro, sin build. Tiene que abrir con doble clic en `index.html`.
- **Three.js r160** desde cdnjs (`https://cdnjs.cloudflare.com/ajax/libs/three.js/r160/three.min.js` o la versión module de jsdelivr si hace falta), y GSAP 3.13 con ScrollTrigger desde cdnjs. Las fuentes, de Google Fonts.
- Todos los datos editables van en **`config.js`**, con comentarios en castellano simple.
- Escribí los textos en castellano rioplatense con voseo. **Nada cursi**: frases cortas y directas, sin "amor en cada bocado", sin "experiencia única". Habla ella, en primera persona singular ("hago", "te lo llevo").

## Estructura

```
index.html
config.js
css/estilos.css
js/app.js        (render desde config + interacciones)
js/pedido.js     (el armado del pedido)
js/tiramisu3d.js (la escena 3D)
img/fotos/       (ya están: lateral-1..4, capas-cerca, capas-detalle, arriba-1, arriba-2)
img/packaging/   (ya están: cajitas-1, cajitas-2)
referencias/     (flyer-precio.png y instagram.png, solo para mirar marca y textos)
README.md
```

## Datos del negocio

- Nombre: **missú**, siempre en minúscula y con tilde. Debajo, "TIRAMISÚ".
- Tiramisú artesanal hecho en casa, en **Bahía Blanca**.
- Producto: **una sola cosa, la porción de tiramisú: $8.500**. Mide 7,5 × 10,5 × 5,5 cm y viene en una cajita con cuchara de madera.
- **Envíos a todo Bahía Blanca, todos los días.** Los viernes el envío es gratis; los otros días tiene costo. Poné el costo en config como `costoEnvio: null`; si es null, se muestra "a coordinar".
- También se puede **retirar (take away)**. La zona de retiro va en config como `zonaRetiro: ""`; si está vacía, se muestra "Te paso la dirección por WhatsApp".
- **Pedidos hasta las 17 h** para el mismo día.
- Formas de pago en config: `pagos: ["Efectivo", "Transferencia"]`.
- WhatsApp: **+54 9 291 505-5056**, en config como `5492915055056`.
- Instagram: **@missu.bahia** (https://instagram.com/missu.bahia).

## Marca

Mirá `referencias/flyer-precio.png` y `referencias/instagram.png`.

- **Verde oliva** `#6B6E4E`, aproximado: tomalo del flyer.
- **Crema** `#F5F1E8` de fondo.
- **Terracota** `#A0512D` para el precio y los acentos.
- **Gris cálido** `#7A7A74` del packaging.
- El logo es la palabra "missú" en una serif redondeada (en el flyer aparece como "tira**missú**") con un vasito de tiramisú arriba y dos hojitas. **Recrealo en SVG**: wordmark con una fuente parecida de Google Fonts (por ejemplo Fraunces o Young Serif), más un vasito simple de líneas y las hojitas.
- Tipografía: la misma serif para los títulos y una sans limpia para el texto (por ejemplo DM Sans).
- El clima tiene que ser cálido, artesanal y prolijo, con mucho aire. Nada infantil ni de pastelería genérica.

## Secciones (en este orden)

1. **Nav**: logo; links Tiramisú, Pedir, Envíos; botón "Pedir" en terracota.
2. **Hero con el tiramisú 3D** (lo más importante):
   - Escena Three.js con una porción de tiramisú rectangular modelada con código, sin modelos externos:
     - capas alternadas de vainilla embebida en café (marrón con textura porosa, hecha con ruido en un canvas) y crema mascarpone (crema clara, levemente irregular);
     - arriba, una capa de cacao en polvo (textura granulada oscura);
     - bordes apenas irregulares para que no parezca un ladrillo perfecto;
     - luz cálida de costado y sombra suave abajo.
   - **Con el scroll** (ScrollTrigger con `scrub`):
     1. gira lento mostrando el costado con las capas;
     2. las capas se **separan verticalmente**, como una explosión de capas, y aparece al lado de cada una una etiqueta corta: "Cacao amargo", "Mascarpone", "Vainillas con café";
     3. vuelven a juntarse y cae una lluvia de partículas de cacao.
   - Mientras tanto, el texto del hero: "missú", "Tiramisú artesanal en Bahía Blanca", el chip "$8.500 la porción" y el botón "Pedir por WhatsApp".
   - En el celu, la escena tiene que andar fluida: limitá el pixel ratio a 2, usá geometrías simples y frená el render cuando la sección no se ve.
   - **Fallback**: si WebGL no está disponible o hay `prefers-reduced-motion`, mostrá `img/fotos/lateral-1.jpg` en lugar del 3D.
3. **La porción**: una foto real grande (`capas-cerca.jpg`) y los datos en limpio: "$8.500", "7,5 × 10,5 × 5,5 cm", "Viene en cajita con cuchara". Podés hacer un dibujo de líneas de la cajita con las medidas, como el del flyer.
4. **Fotos**: galería con las fotos reales. En el celu, carrusel con scroll-snap; en la compu, grilla. Lightbox simple.
5. **Así te llega**: `packaging/cajitas-1.jpg` con un texto corto: "Cajita compostable, faja y cuchara de madera."
6. **Pedí**: armado del pedido, grande para el dedo:
   - **cantidad** de porciones con botones − y +;
   - **día**: hoy, mañana o los próximos 7 días. Si ahora son más de las 17 h, "hoy" sale deshabilitado con el texto "Hoy ya cerré pedidos";
   - **envío o retiro**: si es envío, pide dirección y barrio, y muestra "Gratis" si el día elegido es viernes, o el costo (o "a coordinar") si no;
   - **nombre** y **forma de pago**;
   - **resumen** con el total: cantidad × $8.500, más el envío si tiene costo conocido;
   - botón "Pedir por WhatsApp", que abre `wa.me/5492915055056` con el mensaje armado:
     > ¡Hola! Quiero hacer un pedido 🍮
     > 🧾 3 porciones de tiramisú ($25.500)
     > 📅 Viernes 23/10
     > 🛵 Envío a: Alsina 123, Centro (gratis)
     > 💳 Pago: Transferencia
     > 👤 Nombre: Juan
   - No guarda nada.
   - **Modo muestra**, igual que la barbería: con `?muestra` o `config.modoMuestra: true` no abre WhatsApp. Muestra una vista previa del mensaje estilo WhatsApp con el título "Así me llega tu pedido", e intercepta también los otros links de wa.me del sitio.
7. **Envíos y retiro**: tres datos cortos con íconos: "Envíos a todo Bahía Blanca", "Viernes, envío gratis", "Pedidos hasta las 17 h".
8. **Footer**: logo, Instagram, WhatsApp, "© 2026 missú", y un crédito discreto: "Web hecha por Cono", con link a https://instagram.com/cono.agency.

Además, un **botón flotante** terracota que lleva a la sección Pedí. No abre WhatsApp directo.

## Calidad

- Mobile first, probado a 360, 390 y 430 px, sin scroll horizontal.
- Imágenes con `loading="lazy"`, salvo la del fallback del hero.
- Si GSAP o Three.js no cargan, la página se ve completa igual.
- Accesibilidad: foco visible, labels, `aria-live` en el total y contraste correcto.
- SEO básico:
  - title "missú · Tiramisú artesanal en Bahía Blanca" y meta description;
  - Open Graph con `img/fotos/lateral-1.jpg`;
  - favicon con el vasito en SVG;
  - JSON-LD de tipo `Bakery` con el precio y el área de envío.
- Sin errores en la consola.

## Al terminar

1. Probá el pedido completo, en modo normal y con `?muestra`, y probá el 3D en un viewport de celu.
2. Escribí `README.md`, corto: qué cambiar en config (precio, costo de envío, zona de retiro, pagos).
3. Decime en 5 líneas qué hiciste y cómo abrirlo.
