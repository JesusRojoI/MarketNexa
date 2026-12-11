# MarketNexa

Réplica funcional de Inkfinch para **MarketNexa Studio**, construida con Next.js (App Router), React y TypeScript.

- Sitio: `https://marketnexa.com.mx`
- Entorno local: `http://localhost:4014`
- Correo de contacto: `consulta@marketnexa.com.mx`
- Pasarela de pagos: **Etomin**
- Idiomas: español (ES) e inglés (EN)
- Diseño: paleta aubergine, crema, coral y oro; tipografías Fraunces, Space Grotesk e IBM Plex Mono.

## Requisitos

- Node.js 20 o superior
- Una cuenta de Etomin (usuario y contraseña)
- Una API key de Resend con el dominio `marketnexa.com.mx` verificado

## Instalación

```bash
npm install
cp env.example .env.local   # ajusta tus credenciales
npm run dev                 # http://localhost:4014
```

Para producción:

```bash
npm run build
npm start            # http://localhost:4014
```

## Variables de entorno

```env
PORT=4014
NEXT_PUBLIC_SITE_URL=http://localhost:4014
NEXT_PUBLIC_CONTACT_EMAIL=consulta@marketnexa.com.mx
NEXT_PUBLIC_CONTACT_PHONE=+52 1 55 5639 4476

# Etomin
ETOMIN_BASE_URL=https://pagos.etomin.com/api/v1
ETOMIN_USER=
ETOMIN_PASSWORD=

# Correo transaccional (Resend)
RESEND_API_KEY=
EMAIL_FROM=MarketNexa <consulta@marketnexa.com.mx>
ADMIN_EMAIL=consulta@marketnexa.com.mx
```

Sin `ETOMIN_USER` y `ETOMIN_PASSWORD`, el checkout muestra un aviso de pasarela no configurada y no realiza cargos. Sin `RESEND_API_KEY`, los correos se omiten sin bloquear el flujo de compra o contacto.

## Rutas

| Ruta | Descripción |
| --- | --- |
| `/` | Portada: hero, statement, portafolio, catálogo con filtros, estudio, método, estimador y CTA |
| `/servicios` | Catálogo de 12 servicios + proyecto personalizado |
| `/servicio/[slug]` | Ficha de cada servicio (12 páginas estáticas) |
| `/carrito` | Carrito con cantidades, subtotal, IVA y total |
| `/checkout` | Datos de contacto, facturación y tarjeta; cobro con Etomin |
| `/personalizado` | Pago de una propuesta con folio y monto |
| `/contacto` | Formulario de contacto con aviso de privacidad |
| `/success` | Confirmación de compra |
| `/aviso-de-privacidad` | Política de privacidad (12 secciones) |
| `/terminos-y-condiciones` | Términos y condiciones (17 secciones) |
| `/politica-de-reembolsos` | Cancelaciones y reembolsos (13 secciones) |

## API

- `POST /api/contact` — valida el formulario, ignora bots mediante honeypot y envía el mensaje al estudio y al cliente.
- `POST /api/payment` — autentica con Etomin, tokeniza la tarjeta y ejecuta el cargo. La tarjeta nunca se registra en el cliente ni en logs.

Los correos transaccionales se envían al cliente y una copia `[FWD]` a `ADMIN_EMAIL`.

## Estructura

```
src/
  app/           Rutas, API y estilos globales
  components/    Header, footer, carrito, formularios, fichas y utilidades
  dictionaries/  Textos ES/EN
  lib/           Productos, sitio, Etomin, correo, i18n y textos legales
public/          Imágenes, logotipos y sellos de pago
```

## Notas

- Los títulos y las descripciones individuales de los 12 servicios se conservan tal como aparecen en el sitio original; el resto del contenido está parafraseado.
- El directorio de arte, la paleta, el logotipo y los componentes visuales son propios de MarketNexa.
- Los datos fiscales y la razón social son marcadores de posición editables en `src/lib/site.ts` y `src/lib/legal.ts`.
