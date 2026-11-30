# ALPINE A110 GTS
  M5 · Pixel Perfect · Tailwind · Vite · React

## Cómo probarlo

```bash
npm install
npm run dev
```
**En la página:**
- El botón del sol/luna de la navbar cambia entre modo claro y oscuro. La primera vez se usa el tema del sistema y luego se recuerda tu elección.
- Los botones de la navbar llevan al detalle de cada elemento y lo resaltan.
- Las flechas y los indicadores bajo la foto cambian la imagen del carrusel.
- En pantallas de 1280px o más, la parte principal ocupa justo la primera pantalla. Debajo, el apartado «Al detalle» amplía cada card con una foto grande y su descripción. En pantallas más pequeñas las cards pasan debajo del carrusel, y por debajo de 1024px el menú se abre con el botón de hamburguesa.

## Contraste

Comprobado con la fórmula de contraste de WCAG 2.1 (mínimo 4,5:1 en texto normal y 3:1 en texto grande y bordes de controles).

| Combinación | Claro | Oscuro |
|---|---|---|
| Texto sobre navbar, cards y footer | blanco / alpine · 7,41 | plata / alpine-oscuro · 9,29 |
| Texto secundario (85 %) | blanco 85 % / alpine · 5,83 | plata 85 % / alpine-oscuro · 7,13 |
| Título y logo sobre la tarjeta | alpine-oscuro / bwt · 5,72 | alpine-noche / bwt-oscuro · 4,71 |
| Bordes de botones y cards | bwt / alpine · 3,19 | bwt-oscuro / alpine-oscuro · 3,40 |
| Título «Al detalle» (texto grande) | grafito / celeste · 6,34 | plata / celeste-oscuro · 5,28 |
| Frase y botón «Reserva una prueba» de la navbar (texto pequeño) | grafito / bwt · 7,64 | grafito / bwt-oscuro · 4,55 |

## Uso de IA

- He utilizado Claude Opus 5.5 para hacer todo el proyecto pero por partes, primero le he pedido la cabecera y la he revisado pidiendo ajustes sobre su base.
- Diseño del carrusel de imágenes.
- Estructura principal con el carrusel y las cards a un lado.
- Generación del pie de página.
- Animación del bonus: Claude me mostró ejemplos de animaciones y le pedí su implementación.
- Correcciones de la primera evaluación: composición de escritorio desde 1280px, utilidades propias con @utility, tokens semánticos para el tema y revisión de contraste.
- Tipografía (Michroma y Saira como alternativas libres a la de Alpine), propuesta de valor y botón de reserva de prueba.
- Apartado «Al detalle»: maquetación y redacción de los textos a partir de la información de Alpine.

## Autopsia

- Tras ver el primer diseño de la cabecera le he dicho que no me gusta y le he especificado más lo que quiero, ajustando los colores de fondo y texto.
- No me ha gustado el estilo original de las pestañas de la barra y le he pedido un cambio a una estética más "botonera".
- Orden de las imágenes que me sugiere la IA dejaban una de las fotos principales muy atrás en el carrusel, le pedí una prioridad diferente a mi gusto.
- Primer diseño del carrusel rechazado porque las imágenes eran demasiado grandes y web demasiado dominada por el color secundario.
- Eliminación del texto con el nombre de la marca en el nombre del coche porque justo al lado hay un logo con nombre.
- Layout principal reformado porque generaba algo de scroll y generaba un espacio de color secundario muy grande. Le he pedido que lo repita con instrucciones cada vez más detalladas hasta que he conseguido lo que quería.
- Añadir una animación del carrusel a la animación de aparición de cards y carrusel que la IA propuso en un primer momento con objetivo de dar un visionado rápido del contenido al usuario.
- He rechazado la duración de barrido de la IA por ser demasiado rápida.
- Rechazado el diseño intermedio del apartado de detalle porque se cortaban las imágenes: ahora la foto va arriba y los datos debajo hasta 1280px, y solo a partir de ahí se ponen lado a lado.
