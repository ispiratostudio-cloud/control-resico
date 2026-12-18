# Control RESICO — sitio público

Calculadora gratuita de ISR RESICO 2026 y página de venta del kit **Control RESICO 2026**.
Se publica automáticamente en GitHub Pages con cada push a `main`. Solo se publican los `.html`, los `.js` y `og.png`.

- `index.html`: página de venta y calculadora.
- `tabla-resico-2026.html`: artículo SEO.
- `aviso-de-privacidad.html` y `terminos.html`: textos legales; los datos del vendedor salen de `config.js`.
- `app.js`: calculadora y relleno de datos (no hay JavaScript dentro del HTML, por la política de seguridad CSP).
- `config.js`: enlaces de compra (Payhip) y datos del vendedor. Vacíos = botón "Próximamente".
  La publicación falla si hay enlace de compra pero faltan `responsable`, `domicilio` o `correoSoporte`.

Si se cambia a un dominio propio, actualizar las URL de `canonical` y `og:` en los `.html`.
