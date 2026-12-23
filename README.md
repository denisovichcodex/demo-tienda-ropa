# demo-tienda-ropa (Nativa)

Tienda de demostración de nuByte. HTML, CSS y JavaScript propios, sin librerías.

- `index.html`: se arma con `python ../nativa-direcciones/definitiva/pagina.py` (estilos en `estilo.css` de esa carpeta). No editar a mano, menos el número.
- `tienda.js`: catálogo, hoja de Google, mezclador, tallas, bolsa y mensaje de WhatsApp.
- `catalogo-plantilla.csv`: columnas de la hoja que el dueño edita.
- `envivo/`: modo para lives, apagado.

**Número de WhatsApp:** está en un solo lugar, el enlace `id="wa"` del pie. Cámbialo en `pagina.py` y vuelve a armar la página.

**Looks y descuento:** lista `PB` y `DESC` en `tienda.js`. Una prenda en oferta no recibe además el descuento del look.

Letras Anybody e Instrument Sans, licencia SIL OFL, guardadas en `fonts/`.
