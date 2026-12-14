# Design guidelines de Contaflow

Lenguaje visual inspirado en shortscut.com: editorial, tipográfico y cálido. Se toma el sistema (escala, ritmo, componentes), no la marca: Contaflow conserva su nombre, su logo y su propio tono.

Los valores viven como tokens en `src/styles/global.css`. Si cambias algo aquí, cámbialo allá.

## Principios

1. **La tipografía es la imagen.** Titulares grandes, pesados y apretados hacen el trabajo que normalmente hacen las ilustraciones. Grandes, no gigantes: un titular nunca debe ocupar más de una pantalla.
2. **Poco color, bien usado.** Fondo crema, texto casi negro y un solo acento naranja para lo que importa: el punto del CTA y las cifras.
3. **Peso para la interfaz, aire para la lectura.** Titulares en 700, interfaz en 600 y texto de lectura (párrafos largos, descripciones) en 500.
4. **Plano.** Sin sombras ni degradados. Las superficies se separan con cambios de fondo: crema, gris cálido y negro.
5. **Contenedor centrado.** Nada a todo el ancho de la pantalla. Todo el contenido vive en un contenedor centrado de 1200 px. Solo los fondos de sección (gris y negro) van de borde a borde.
6. **Sin etiquetas decorativas.** Nada de chips, eyebrows, kickers, numeración de secciones ni encabezados en mono. El titular abre la sección por sí solo y las listas se entienden por su contenido.

## Color

| Token | Valor | Uso |
| --- | --- | --- |
| `--bg` | `#FEFCF6` | Fondo principal (crema) y header |
| `--surface` | `#EAE9E5` | Secciones alternas, botones, tarjetas sobre crema |
| `--card` | `#FCFCFC` | Tarjetas y campos sobre `--surface` |
| `--dark` | `#121211` | Banda de CTA (una por página como máximo) |
| `--ink` | `#0B0B0A` | Titulares y texto principal |
| `--muted` | `#6F6D67` | Texto de apoyo (contraste ≥ 4.5:1 sobre crema) |
| `--line` | `rgba(0,0,0,.1)` | Divisores |
| `--accent` | `#FF4500` | Punto del CTA y cifras |

Reglas:
- El acento nunca va en fondos grandes ni en texto de párrafo.
- No se ponen dos secciones con el mismo fondo una tras otra. Se alterna crema, gris y negro.
- Estados (por ejemplo, en tablas): texto con un punto de color delante. Verde `#1F9D55` para lo completado y acento para lo pendiente.

## Tipografía

- **Texto:** Inter Tight (Google Fonts) en 500, 600 y 700.
- Una sola familia. No se usa monoespaciada.

| Token | Tamaño (móvil → escritorio) | Interlineado | Tracking | Peso | Uso |
| --- | --- | --- | --- | --- | --- |
| `--fs-display` | 40 → 92 px (`clamp(2.5rem, 5.6vw, 5.75rem)`) | 0.92 | -0.045em | 700 | H1 del hero de la home y de producto, alineado a la izquierda. Máximo 21ch |
| `--fs-h1` | 40 → 80 px (`clamp(2.5rem, 5.2vw, 5rem)`) | 0.95 | -0.045em | 700 | H1 de páginas interiores. Máximo 16ch |
| `--fs-h2` | 36 → 68 px (`clamp(2.25rem, 4.6vw, 4.25rem)`) | 0.95 | -0.04em | 700 | Titulares de sección, CTA y footer |
| `--fs-h2-prose` | 24 → 32 px | 1.1 | -0.03em | 700 | H2 dentro de texto largo |
| `--fs-h3` | 20 → 24 px | 1.1 | -0.025em | 700 | Títulos de tarjeta |
| `--fs-lead` | 18 → 20 px | 1.35 | -0.01em | 500 | Bajada bajo un titular, en `--muted` |
| Lectura | 17 → 18 px | 1.6 | -0.005em | 500 | Párrafos de artículos y legales |
| `--fs-body` | 17 px | 1.4 | -0.01em | 600 | Interfaz, enlaces del footer |
| `--fs-small` | 15 px | 1.45 | -0.01em | 500–600 | Navegación, botones, texto de tarjeta |
| `--fs-xs` | 13 px | 1.3 | -0.01em | 500 | Línea legal del footer |

Reglas:
- Los titulares usan `text-wrap: balance`.
- Las bajadas bajo un titular centrado van centradas, con un máximo de 34em.
- La jerarquía entre dos niveles seguidos debe saltar al menos 1.5×. Por ejemplo, un H2 de sección de 68 px va con un H3 de tarjeta de 24 px.

## Espaciado y layout

- Contenedor: `--max` de 1200 px de ancho útil, centrado.
- Margen lateral (`--gutter`): de 16 px en móvil a 32 px en escritorio (`clamp(16px, 3vw, 32px)`).
- `--cw` es el ancho útil real del contenedor. Lo que escala con el layout, como el wordmark, se mide contra `--cw` y nunca contra `vw`.
- Escala: 4, 8, 12, 16, 24, 32, 48, 56, 72, 96, 128 px.
- Padding vertical de sección: 128 px en escritorio y 88 px en móvil. La banda de CTA usa 144 px y 96 px.
- Hero: 120 px arriba y 96 px abajo en escritorio, 72 px y 56 px en móvil.
- Encabezado de página interior: 112 px arriba y 72 px abajo. La sección que le sigue no suma padding superior.
- Separación entre tarjetas: 12 px (8 px entre logos en móvil).
- Texto largo: columna de 720 px como máximo.

## Componentes

**Header.** Fondo crema sólido y sticky, con 64 px de alto. Logo a la izquierda, enlaces centrados en 15 px separados 22 px, y el botón a la derecha. Por debajo de 900 px, un botón "Menú" abre la lista de enlaces en 28 px y 700.

**Hero.** Editorial y alineado a la izquierda, nunca centrado:
1. H1 en `--fs-display`, con un máximo de 21ch, para que un titular largo quede en tres o cuatro líneas y no en un bloque.
2. Una línea divisoria de 1 px y, debajo, la bajada a la izquierda (máximo 30em) con el botón a la derecha. En móvil van apilados.
3. En la home y en las páginas de producto, el visual del producto al ancho del contenedor: un marco `--surface` con una barra de título, tres cifras en acento y la tabla de facturas sin fila de encabezado.
4. Si la sección siguiente tiene el mismo fondo, no suma padding superior.

**Botón.** Fondo `--surface` (o `--card` sobre gris, o crema sobre negro), texto de 15 px en 600, radio de 4 px, padding de 13 × 16 px y un punto naranja de 6 px a la derecha. Hover: un tono más oscuro. No hay botones con fondo de color.

**Tarjeta.** Fondo `--surface` sobre crema, o `--card` sobre gris. Radio de 4 px, padding de 24 px, sin borde ni sombra. El título va arriba y la descripción abajo, separados por al menos 56 px (32 px en móvil). La descripción tiene un máximo de 34ch.

**Banda de CTA.** Fondo `--dark`, titular en crema, bajada en `#A8A6A0` y botón crema.

**Footer.** Titular de 36 a 60 px con el botón debajo. A la derecha, tres columnas de enlaces sin encabezado, con la primera más ancha. Al final, el wordmark de Contaflow al ancho del contenedor.

## Imágenes

- Visuales de producto (capturas de la app) dentro de un marco plano `--surface` con 12 px de padding, sin marcos de navegador ni sombras.
- Logos de terceros en gris, nunca a color.

## Movimiento

- Transiciones de 200 ms en hover (fondo de botones y color de enlaces).
- Sin animaciones de entrada que oculten contenido. Respetar `prefers-reduced-motion`.

## Lo que no se hace

- Chips, pills, tags o badges con borde o fondo redondeado.
- Numerar secciones (`(01)`, `01 —`, etc.).
- Eyebrows o kickers (texto pequeño encima del titular, como "Software contable en la nube").
- Sombras, degradados y esquinas de más de 6 px.
- Más de un color de acento.
- Titulares en peso regular o con tracking normal.
- Párrafos largos en 600 o 700.
- Contenido a todo el ancho de la pantalla.
- Header translúcido: sobre secciones oscuras se vuelve gris y esconde el botón.
