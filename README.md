# missú · web

Para verla, hacé doble clic en `index.html`. No hace falta instalar nada (el giro del tiramisú necesita internet para cargar GSAP; sin internet se ve el tiramisú quieto y todo lo demás anda igual).

## Qué cambiar en `config.js`

Abrilo con cualquier editor de texto (el Bloc de notas sirve), cambiá el valor y guardá. No borres comas, llaves `{ }` ni corchetes `[ ]`.

- **Precio**: en `producto`, `precio: 8500` (solo el número, sin `$` ni puntos). Se actualiza en toda la web, en el resumen del pedido y en el mensaje de WhatsApp.
- **Costo de envío**: en `envios`, `costoEnvio: null`. Con `null` se muestra "a coordinar". Si querés un costo fijo, poné el número: `costoEnvio: 2000`. Los viernes siempre es gratis (`diaGratis: 5`).
- **Zona de retiro**: en `envios`, `zonaRetiro: ""`. Si queda vacío, se muestra "Te paso la dirección por WhatsApp". Si ponés algo (`zonaRetiro: "Barrio Palihue"`), se muestra eso.
- **Formas de pago**: `pagos: ["Efectivo", "Transferencia"]`. Podés sumar otra, por ejemplo `"Mercado Pago"`.
- **Historias de clientes**: `historias: [...]`. Para sumar una, copiá la captura (vertical, 9:16) en `img/historias/` y agregá su ruta a la lista. Si la lista queda vacía, la sección no aparece.

También en `config.js`: la hora de cierre de pedidos (`horaCierre: 17`), días sin pedidos (`cerrados`), el WhatsApp, el Instagram y las fotos de la galería.

## Modo muestra

`modoMuestra: true` (o abrir la web con `?muestra` al final, por ejemplo `index.html?muestra`) hace que los botones de WhatsApp no manden nada: muestran cómo llegaría el mensaje. Sirve para el portfolio.

## Archivos

- `index.html`: la estructura, el título y la descripción para Google.
- `config.js`: los datos (lo único que hace falta tocar).
- `css/estilos.css`: colores, tipografías y diseño.
- `js/app.js`: arma la página con los datos, galería, historias, visor de fotos y modo muestra.
- `js/pedido.js`: el armado del pedido.
- `js/giro.js`: el tiramisú que gira con el scroll (dibuja los 100 cuadros de `img/giro/`; en el celu usa 50).

Cuando la web esté publicada, cambiá en `index.html` la imagen de `og:image` por la dirección completa (por ejemplo `https://missu.com.ar/img/logo-oliva.jpg`) para que se vea bien al compartir el link.
