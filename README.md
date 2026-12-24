# demo-tienda-ropa (Nativa)

Tienda de demostración de nuByte. HTML, CSS y JavaScript propios, sin librerías. Diseño: `nativa-direcciones/elegida` (reglas en `INSTRUCCIONES.md`).

- `index.html`: estilos, cabecera, puertas Mujer y Hombre, campaña, pie y bolsa. Se edita a mano.
- `tienda.js`: fotos por prenda, datos de respaldo, hoja de Google, vistas, comparador de talla, bolsa y mensaje de WhatsApp.
- `fotos/`: se generan con `python ../nativa-direcciones/estudio-armado/fotos.py`. No editar a mano.
- `catalogo-plantilla.csv`: columnas de la hoja que el dueño edita.

**Número de WhatsApp:** está en un solo lugar, el enlace `id="wa"` del pie de `index.html`.

**Activar la NAT-001 (polera verde neón), la única sin foto nueva:** crea sus fotos con `fotos.py` y quita las barras `//` de su línea en `FOTOS`, al inicio de `tienda.js`.

**Looks:** están en `LOOKS`, al inicio de `tienda.js`, con su foto en `FOTO_LOOK` en el mismo orden. Cada look es la ropa de una sola persona. Lo agotado sale solo del look.

**Color del filtro:** sale del dato `color` de cada prenda en `tienda.js`, no de la hoja.

**Enlaces:** `#mujer`, `#hombre`, `#tienda`, `#looks`, `#ayuda`, `#mujer/chompas`, `#p-negra` o `#NAT-002`.

**Sin usar en este diseño (no se cargan):** `calle/`, `looks/`, `perchero/`, `ropa/`, `fonts/`, `envivo/`, `favicon.svg`, `apple-touch-icon.png` y `og-nativa.jpg`.

Letras Hanken Grotesk y Bodoni Moda (solo el titular de campaña, con las letras justas de esa frase), licencia SIL OFL, guardadas en `fuentes/`. Si cambias el titular, hay que volver a crear `bodoni-titular.woff2`.
