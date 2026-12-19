# Consultoría Estratégica 360° — Fernando Rodríguez (v2)

Sitio estático para GitHub Pages: HTML, CSS y JavaScript sin dependencias.

## Estructura
```
/
├── index.html                          Inicio
├── sobre-mi/                           Historia, credenciales, metodología
├── servicios/                          6 servicios + planes
│   ├── planeacion-estrategica/         Programa insignia (SEO)
│   ├── eficiencia-operacional/         Página completa (SEO)
│   └── arquitectura-organizacional/    Página completa (SEO)
├── casos/                              Casos de éxito
├── blog/                               Artículos (enlazan a Blogspot; los nuevos se agregan solos vía assets/blog-feed.js)
├── cursos/                             Cursos en video (playlist de YouTube; las clases nuevas aparecen solas en el reproductor)
├── autodiagnostico/                    Test de 10 preguntas (lead magnet)
├── contacto/                           Formulario + agenda + FAQ
├── aviso-de-privacidad/                Plantilla (revisar con abogado)
├── 404.html
├── robots.txt / sitemap.xml
└── assets/
    ├── styles.css
    ├── main.js                         ← CONFIGURACIÓN al inicio del archivo
    └── img/                            Imágenes WebP optimizadas + og-image.png
```

## Configuración (assets/main.js, bloque CONFIG)
| Campo | Qué poner |
|---|---|
| `GA4_ID` | ID de medición de Google Analytics 4 (`G-XXXXXXXXXX`) |
| `CLARITY_ID` | ID de proyecto de Microsoft Clarity |
| `WHATSAPP` | Número con lada internacional, sin espacios (`5218112345678`). Mientras esté vacío, el botón de WhatsApp no aparece |
| `EMAIL` | Correo que recibe los formularios |
| `BOOKING_URL` | Enlace de Appointlet |

## Formulario
Usa FormSubmit (gratis, sin cuenta). **El primer envío dispara un correo de activación**: hay que confirmarlo una vez para empezar a recibir los leads. Si el envío falla, el visitante puede mandar sus datos por correo o WhatsApp con un clic.

## Eventos de analítica
`click_cta_diagnostico`, `click_booking`, `scroll_75`, `click_plan`, `click_servicio`, `click_whatsapp`, `click_email`, `click_articulo`, `click_quiz`, `quiz_complete`, `form_start`, `generate_lead`, `form_error`.
Marca `generate_lead` como conversión clave en GA4.

## Mantenimiento
Las imágenes PNG antiguas de la raíz ya no se usan y pueden borrarse.

## v3 — cambios de la auditoría (dic 2026)
- Los CTA principales abren la agenda directamente (`data-booking` toma la URL de `CONFIG.BOOKING_URL`).
- El autodiagnóstico ofrece un informe por correo al terminar: envía nombre, correo, resultado y respuestas por FormSubmit (`generate_lead` con `source: quiz`).
- Se quitó el gtag duplicado del HTML: GA4 se carga solo desde `main.js`.
- Contraste del texto secundario subido a nivel WCAG AA.

## Pendientes que requieren acción del dueño
1. **Dominio propio.** Comprar el dominio, crear un archivo `CNAME` con el dominio, configurarlo en Settings → Pages y reemplazar `https://consultorfernandordz.github.io` en canonical, Open Graph, schema y `sitemap.xml`.
2. **Correo corporativo** en ese dominio y actualizar `EMAIL` en `main.js` (FormSubmit pedirá activarlo de nuevo).
3. **Microsoft Clarity:** crear el proyecto y pegar el ID en `CLARITY_ID`.
4. **Search Console y Perfil de Empresa en Google.**
5. **Testimonios verificables:** pedir permiso a clientes para nombre, cargo y foto (o video) y sustituir las citas anónimas.
6. **Blog en el dominio:** hoy los artículos viven en Blogspot; moverlos aquí para que sumen autoridad al sitio.
7. **Plantilla del informe del autodiagnóstico** (3 acciones por nivel) para responder los leads que llegan por ahí.
