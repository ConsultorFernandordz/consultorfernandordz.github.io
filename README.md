# Consultoría Estratégica 360° — Fernando Rodríguez (v2)

Sitio estático para GitHub Pages: HTML, CSS y JavaScript sin dependencias.

## Estructura
```
/
├── index.html                          Inicio
├── sobre-mi/                           Historia, credenciales, metodología
├── servicios/                          6 servicios + planes
│   └── planeacion-estrategica/         Página completa del servicio principal (SEO)
├── casos/                              Casos de éxito
├── blog/                               Artículos (enlazan a Blogspot por ahora)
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
`click_cta_diagnostico`, `click_booking`, `click_plan`, `click_servicio`, `click_whatsapp`, `click_email`, `click_articulo`, `click_quiz`, `quiz_complete`, `form_start`, `generate_lead`, `form_error`.
Marca `generate_lead` como conversión clave en GA4.

## Mantenimiento
Las imágenes PNG antiguas de la raíz ya no se usan y pueden borrarse.
