// Datos del sitio. Se llenan antes de activar la venta.
// - Si linkCompra está vacío, el botón de compra muestra "Próximamente" (no se simula ninguna venta).
// - La publicación se detiene si hay linkCompra pero faltan responsable o correoSoporte
//   (los pide la ley para vender en línea y para el aviso de privacidad).
window.FACTORY_CONFIG = {
  linkCompra: "",        // URL del checkout del producto en Creem
  linkGratis: "",        // URL de un producto gratuito (opcional)
  precio: "$149 MXN",    // precio final con IVA incluido
  responsable: "",       // nombre completo o razón social de quien vende
  domicilio: "",         // domicilio para avisos y reclamaciones (ciudad y estado como mínimo)
  correoSoporte: ""      // correo para dudas, garantía y derechos ARCO
};
