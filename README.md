# demo-tienda-ropa (Nativa)

Tienda de demostración de nuByte. HTML, CSS y JavaScript propios, sin librerías. Diseño: `nativa-direcciones/estudio`.

- `index.html`: estilos, cabecera, portada, pie y bolsa. Se edita a mano.
- `tienda.js`: fotos por prenda, datos de respaldo, hoja de Google, vistas, comparador de talla, bolsa y mensaje de WhatsApp.
- `fotos/`: se generan con `python ../nativa-direcciones/estudio-armado/fotos.py`. No editar a mano.
- `catalogo-plantilla.csv`: columnas de la hoja que el dueño edita.

**Número de WhatsApp:** está en un solo lugar, el enlace `id="wa"` del pie de `index.html`.

**Activar la NAT-001 (polera verde neón), la única sin foto nueva:** crea sus fotos con `fotos.py` y quita las barras `//` de su línea en `FOTOS`, al inicio de `tienda.js`.

**Enlaces:** `#mujer`, `#hombre`, `#tienda`, `#p-negra` o `#NAT-002`.

**Sin usar en este diseño (no se cargan):** `calle/`, `looks/`, `perchero/`, `ropa/`, `fonts/`, `envivo/`, `favicon.svg`, `apple-touch-icon.png` y `og-nativa.jpg`.

Letra Hanken Grotesk, licencia SIL OFL, guardada en `fuentes/`.
