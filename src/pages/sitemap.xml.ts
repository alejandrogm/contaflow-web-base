import type { APIRoute } from 'astro';

const urls: [string, string][] = [
  ['/', '2024-06-03'],
  ['/agenda-una-demo', '2024-06-03'],
  ['/contabilidad', '2024-06-03'],
  ['/contacto', '2024-06-03'],
  ['/facturacion-electronica', '2024-06-03'],
  ['/funcionalidades', '2024-06-03'],
  ['/integraciones', '2024-06-03'],
  ['/mexico', '2024-06-03'],
  ['/nomina-electronica', '2024-06-03'],
  ['/nosotros', '2024-06-03'],
  ['/precios', '2024-06-03'],
  ['/privacidad', '2024-06-03'],
  ['/recursos', '2024-06-03'],
  ['/terminos', '2024-06-03'],
  ['/ayuda', '2024-06-03'],
  ['/ayuda/conectar-el-banco', '2024-06-03'],
  ['/ayuda/configurar-resolucion-dian', '2024-06-03'],
  ['/ayuda/crear-un-producto', '2024-06-03'],
  ['/ayuda/emitir-una-factura', '2024-06-03'],
  ['/ayuda/exportar-reportes', '2024-06-03'],
  ['/ayuda/generar-la-nomina', '2024-06-03'],
  ['/ayuda/registrar-un-cliente', '2024-06-03'],
  ['/blog', '2024-06-03'],
  ['/blog/calendario-tributario-2023', '2024-06-03'],
  ['/blog/calendario-tributario-2024', '2024-01-10'],
  ['/blog/cesantias', '2023-01-31'],
  ['/blog/como-liquidar-la-nomina', '2023-03-21'],
  ['/blog/conciliacion-bancaria', '2023-04-26'],
  ['/blog/consejos-para-emprendedores', '2022-09-20'],
  ['/blog/contabilidad-en-la-nube', '2024-02-20'],
  ['/blog/declaracion-de-renta-personas-juridicas', '2023-03-29'],
  ['/blog/documento-soporte', '2023-05-10'],
  ['/blog/estados-financieros-basicos', '2023-03-07'],
  ['/blog/facturacion-electronica-como-funciona', '2023-09-05'],
  ['/blog/facturacion-electronica-mexico', '2024-05-22'],
  ['/blog/flujo-de-caja', '2023-08-23'],
  ['/blog/guia-del-iva', '2024-06-03'],
  ['/blog/informacion-exogena', '2023-02-07'],
  ['/blog/mejor-software-contable', '2023-01-24'],
  ['/blog/nota-credito', '2023-07-19'],
  ['/blog/organizar-las-finanzas-de-tu-pyme', '2023-10-04'],
  ['/blog/prima-de-servicios', '2023-06-14'],
  ['/blog/que-es-el-cfdi', '2024-05-08'],
  ['/blog/que-es-el-iva', '2023-04-18'],
  ['/blog/que-es-el-rut', '2022-10-12'],
  ['/blog/que-es-la-contabilidad', '2022-11-08'],
  ['/blog/que-es-la-facturacion-electronica', '2023-02-14'],
  ['/blog/regimen-simple-de-tributacion', '2023-02-28'],
  ['/blog/retencion-en-la-fuente', '2023-06-02'],
  ['/blog/software-facturacion-para-contadores', '2023-11-15'],
];

export const GET: APIRoute = ({ site }) => {
  const body = urls
    .map(([path, lastmod]) => `  <url><loc>${new URL(path, site).href.replace(/\/$/, path === '/' ? '/' : '')}</loc><lastmod>${lastmod}</lastmod></url>`)
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
