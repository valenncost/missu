# CAMBIOS-1: historias y nuevo hero con el tiramisú girando

Hacé todo en orden: A, B, C y D. **Este archivo reemplaza cualquier versión anterior de CAMBIOS-1 y CAMBIOS-2.** No hagas el empaquetado 3D ni sigas mejorando el 3D hecho con código.

## A. Sección de historias de clientes

En `img/historias/` hay 5 historias reales de Instagram, ya recortadas: `historia-1.jpg` a `historia-5.jpg`, verticales 9:16. Muestran el usuario de cada cliente, que dio permiso.

1. Agregá a `config.js` un array `historias` con las 5 rutas, así se pueden sumar más después.
2. Creá una sección nueva **entre "Así te llega" y "Pedí"**:
   - Título: **"En sus historias"**. Bajada: "Lo que suben los que ya probaron." Nada cursi.
   - Las historias van como tarjetas verticales (9:16, bordes redondeados, sombra suave) en un carrusel horizontal con scroll-snap que se desliza con el dedo.
   - En el celu se ve una tarjeta y media, para que se note que hay más. En la compu, 4 o 5 una al lado de la otra.
   - Arriba de cada tarjeta, una barrita fina tipo historia de Instagram (solo decorativa).
   - Al tocar una, se abre en grande (lightbox) con flechas, swipe y cerrar.
   - Debajo, un link "Seguí a @missu.bahia" que va a https://instagram.com/missu.bahia.
   - `loading="lazy"` y `alt="Historia de un cliente con tiramisú de missú"`.
3. Si `historias` está vacío, la sección no se muestra.

## B. Nuevo hero: secuencia de imágenes que gira con el scroll

En `img/giro/` hay **100 cuadros** de un render del tiramisú con texturas reales: `giro-000.webp` a `giro-099.webp`, 848×560, con fondo transparente. Es una vuelta completa.

Reemplazá la escena Three.js del hero por esta secuencia, al estilo de las páginas de producto de Apple:

1. Un `<canvas>` en el hero dibuja el cuadro que corresponde al scroll. Usá ScrollTrigger con `pin: true`, `scrub: 0.5` y un `end` de aprox. 2.5 alturas de pantalla.
   - El progreso 0→1 recorre los cuadros 0→99.
   - Dibujá con `drawImage` centrado y contenido (que entre entero), respetando `devicePixelRatio` (máximo 2).
2. **Precarga**: cargá primero el cuadro 0 y mostralo ya. Después el resto en segundo plano.
   - En el celu (ancho < 700 px) usá **uno de cada dos** cuadros (50 en total) para que cargue rápido.
   - Si el usuario scrollea antes de que cargue un cuadro, mostrá el más cercano que ya esté cargado.
3. **Mientras gira**, a medida que avanza el scroll aparecen y se van, con fade, tres textos cortos al costado (en el celu, abajo del tiramisú):
   - "Vainillas mojadas en café"
   - "Crema de mascarpone"
   - "Cacao amargo arriba"

   Al final aparece "$8.500 la porción" y el botón "Pedir por WhatsApp".
4. **Sombra**: abajo del tiramisú, pegada a la base, una elipse con degradé radial suave hecha en CSS. Chica, clara y difusa.
5. **Layout**:
   - **Compu**: texto a la izquierda (logo grande, "Tiramisú artesanal en Bahía Blanca", el chip de precio y el botón) y el tiramisú a la derecha, **entero y centrado verticalmente**.
   - **Celu**: el texto arriba y el tiramisú abajo, **sin superponerse**.
6. Borrá `js/tiramisu3d.js` y cualquier referencia a Three.js, porque ya no se usa.
7. **Fallback**: con `prefers-reduced-motion` o si falla la carga, mostrá solo `img/giro/giro-000.webp`, quieto.

## C. "Así te llega"

Como ya no hay empaquetado 3D, hacé que la sección "Así te llega" tenga una entrada linda con GSAP:

- La foto `packaging/cajitas-1.jpg` aparece con un leve zoom out y un clip-path que se abre.
- Al lado, tres puntos cortos que entran uno por uno: "Cajita compostable", "Faja con el logo" y "Cuchara de madera".

## D. Probalo

- Probá el scroll completo a 390 px y en desktop: el tiramisú tiene que girar suave, entero y sin parpadeos.
- Revisá que no haya scroll horizontal ni errores en la consola.
- Decime en 4 líneas qué cambiaste.
