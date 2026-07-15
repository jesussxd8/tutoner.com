# TuToner.com — rediseño 2026

Sitio web estático multipágina, responsive y sin dependencias externas. El diseño utiliza una identidad visual CMYK propia, fotografías reales de la tienda y animaciones progresivas que respetan las preferencias de movimiento del usuario.

## Archivos principales

- `index.html`: portada, asistente de compatibilidad, productos, galería, preguntas y contacto.
- `consumibles.html`: landing SEO para tinta, cartuchos y tóner.
- `impresoras.html`: landing SEO para impresoras.
- `recarga-cartuchos.html`: landing SEO para recarga de cartuchos.
- `contacto.html`: dirección, horario y vías de contacto.
- `legal/`: aviso legal, privacidad y cookies.
- `assets/css/styles.css`: diseño completo y responsive.
- `assets/js/main.js`: menú, animaciones, galería, formulario local y preferencias de accesibilidad.

## Publicación

1. Sube todo el contenido de esta carpeta a la raíz del dominio.
2. En Apache conserva `.htaccess`. En Netlify conserva `_headers` y `netlify.toml`.
3. Activa HTTPS antes de publicar.
4. Comprueba que la versión canónica será `https://tutonerlaspalmas.com/` sin `www`. Si vas a utilizar `www`, cambia las canonical, el sitemap y la redirección.
5. Envía `https://tutonerlaspalmas.com/sitemap.xml` en Google Search Console.
6. Revisa que los datos del perfil de Google Business coincidan exactamente con la web.

## Datos utilizados y comprobación pendiente

Información revisada el **15 de julio de 2026**:

- Dirección: Calle Carmen Llopis, 8, esquina Senador Castillo Olivares, 35003 Las Palmas de Gran Canaria.
- Teléfono principal: `928 290 576`.
- Correo: `tutonerlpa@gmail.com`.
- WhatsApp/móvil utilizado: `678 355 061`.
- Horario publicado: lunes a jueves 09:00–14:00 y 16:00–19:00; viernes 09:00–14:00 y 16:00–18:00; fin de semana cerrado.
- Facebook: `https://www.facebook.com/Tutonerlaspalmas`
- Instagram: `https://www.instagram.com/tutonerlaspalmas/`

Antes de publicar confirma el **móvil/WhatsApp y el horario**, porque las redes antiguas también muestran otros números históricos. No se han inventado datos ante fuentes contradictorias.

### Datos legales obligatorios

Faltan el **nombre o razón social del titular y su NIF/CIF**. Están marcados como `[COMPLETAR]` en:

- `legal/aviso-legal.html`
- `legal/privacidad.html`

Esas páginas llevan `noindex` hasta que se completen. Tras completarlas, cambia su meta robots a `index,follow` si deseas que Google las indexe.

## Fuentes públicas consultadas

- Web anterior: `https://tutonerlaspalmas.com/`
- Facebook: `https://www.facebook.com/Tutonerlaspalmas`
- Instagram: `https://www.instagram.com/tutonerlaspalmas/`
- Enlace de Google Business facilitado: `https://share.google/UDf7NY5UgIK9IKL8X`
- Directorio que reproduce datos de Google Business: `https://pillatoner.es/tutonercom/`

## Accesibilidad incluida

- Estructura semántica, un único `h1` por página y jerarquía de títulos.
- Enlace para saltar al contenido y foco visible.
- Menús y diálogos utilizables con teclado; cierre con `Escape`.
- Etiquetas, mensajes de error y regiones `aria-live` en el asistente.
- Textos alternativos descriptivos y botones de galería con nombres accesibles.
- Objetivos táctiles amplios en navegación, botones y controles.
- Compatibilidad con `prefers-reduced-motion` y `prefers-contrast`.
- Panel propio para texto grande, contraste reforzado y reducción de movimiento; usa `localStorage`, no cookies.
- Diseño probado sin desbordamiento horizontal en 320, 390, 768, 1024, 1440 y 1920 píxeles.

La conformidad legal WCAG solo puede certificarse mediante una auditoría humana completa sobre la versión finalmente publicada y su contenido definitivo.

## SEO local

- Metadatos únicos, canonical, Open Graph y Twitter Card.
- Schema.org `LocalBusiness`, `ComputerStore`, `WebSite` y `FAQPage`.
- Landings específicas para consumibles, impresoras y recargas.
- Contenido local natural para Las Palmas de Gran Canaria.
- `robots.txt`, `sitemap.xml`, página 404 y manifest.
- Imágenes WebP responsive, carga diferida y fotografía social 1200 × 630.

## Seguridad y privacidad

- Content Security Policy restrictiva, HSTS, `nosniff`, anti-iframe, Permissions Policy, COOP y CORP.
- Sin WordPress, base de datos, librerías externas, rastreadores, analítica ni mapas embebidos.
- El asistente no envía datos al servidor: construye el mensaje en el navegador y abre WhatsApp.
- Las preferencias visuales permanecen en el navegador mediante `localStorage`.

### Al editar el JSON-LD

La CSP incluye el hash del bloque JSON-LD de `index.html`. Si modificas ese bloque, recalcula su SHA-256 y actualiza el valor en `.htaccess`, `_headers` y `netlify.toml`. El JavaScript y el CSS son archivos externos y no necesitan hash.

## Comprobaciones realizadas

- Resolución de enlaces y archivos locales: correcta.
- IDs duplicados, imágenes sin texto alternativo y botones sin nombre: no detectados.
- Sintaxis JavaScript con `node --check`: correcta.
- Pruebas de interacción con navegador: menú móvil, formulario, WhatsApp, galería y panel de accesibilidad.
- Pruebas responsive y con texto ampliado: sin desbordamiento horizontal.
