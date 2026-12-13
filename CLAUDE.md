# Landing de Desarrollo Sin Fronteras: contexto del proyecto

Este archivo guarda lo que no se ve leyendo el código: para qué existe el sitio, cómo se
trabaja, por qué se tomó cada decisión, qué pasó hasta ahora y qué falta. Lo pidió Tolma el
13/12/2026 para que quien retome el trabajo (Claude incluido) decida con el contexto completo.

Cómo leer las marcas: sin marca = verificado el 13/12/2026 contra el código, el historial de
git o Vercel. **(notas)** = viene de notas de sesiones anteriores o de lo que contó Tolma; no
se volvió a verificar.

**Este repositorio es público.** Acá no van claves, datos de clientes ni nada que no pueda
leer cualquiera.

## Qué es

El sitio de Desarrollo Sin Fronteras (DSF), el estudio de desarrollo de Tolma. Es una sola
página que presenta el servicio de desarrollo web llave en mano, los productos propios y un
formulario de contacto.

Los tres productos que muestra, cada uno con enlace a su sitio:

- LegalIA (`legaliapp.com`)
- ConsorcioTrust (`consorciotrust.com`)
- POSTGAME (`playpostgame.com`)

## Cómo trabajamos

1. Tolma decide; Claude hace el trabajo operativo. Producción no cambia sin su sí.
2. `main` es producción: cada push lo publica Vercel. No hay ramas de prueba permanentes. Para
   un cambio visible, lo prudente es rama, vista previa de Vercel y el sí de Tolma.
3. Los textos comerciales, los precios y qué productos se muestran los define Tolma. No
   cambiarlos por iniciativa propia.
4. Las claves van solo en las variables de entorno de Vercel.
5. Mensajes de commit con prefijo convencional (`feat:`, `fix:`, `docs:`, `chore:`).
6. No instalar dependencias nuevas sin el sí de Tolma.

## Dónde vive cada cosa

- Código: GitHub `ganech88/desarrollosinfronteras`, público, rama `main`.
- Hosting: Vercel, proyecto `desarrollosinfronteras`, Node 24.x. Dominios:
  `desarrollosinfronteras.com` y `desarrollosinfronteras.vercel.app`.
- No tiene base de datos.
- Correo del formulario: Resend, desde `/api/contact`.
- Copia en la computadora de Tolma **(notas)**: `C:\Desarrollo Sin Fronteras\landing-page`.
  Tiene git; puede estar atrasada o adelantada respecto de `main`, así que conviene comparar
  antes de trabajar ahí.

## Stack

Next.js 16 (App Router, TypeScript), React 19, Tailwind 4, Framer Motion, lucide-react y
Vercel Analytics. Fuentes Inter y Space Grotesk cargadas desde Google Fonts en
`src/app/layout.tsx`.

## Variables de entorno (solo nombres)

- `RESEND_API_KEY`: obligatoria. Sin ella el formulario responde 503.
- `CONTACT_FROM`: remitente del aviso. Opcional.
- `CONTACT_TO`: casilla que recibe las consultas. Opcional.

## Mapa del código

- `src/app/page.tsx`: arma la página con las secciones.
- `src/components/`: `nav`, `hero`, `services`, `products`, `pricing`, `about`, `contact`,
  `footer` y `whatsapp-button`.
- `src/app/api/contact/route.ts`: recibe el formulario y manda el correo por Resend.
- `.agents/` y `skills-lock.json`: habilidades de apoyo para agentes de código (diseño de
  interfaz y buenas prácticas de React). No son parte del sitio y `.vercelignore` las deja
  fuera del despliegue.

## Decisiones y motivos

- **Tema oscuro con dorado y ámbar** (14/04/2026): la identidad de la marca.
- **Los productos propios como prueba de trabajo** (07/2026): en vez de un portfolio genérico,
  el sitio muestra productos reales funcionando, con enlace al sitio de cada uno.
- **"Desarrollo web llave en mano" como servicio destacado**, con planes de precio publicados
  (09/2026), para que la oferta sea concreta.
- **Formulario propio con Resend**, sin servicio de formularios de terceros.
- **Protección contra spam sin captcha** (30/07/2026): campo trampa oculto, tiempo mínimo de 3
  segundos, validación de formato y largo, y descarte de mensajes con enlaces de más. A un bot
  se le responde "ok" sin enviar nada, para no darle pistas.
- **Capturas de los productos generadas por un servicio externo** (`image.thum.io`) a partir
  de cada sitio en vivo: no hay que subir imágenes nuevas cuando un producto cambia.
- **(notas)** El Cripto Bot se quitó de la landing a pedido de Tolma.

## Trampas conocidas

- Las capturas de productos dependen de un servicio externo. Si deja de responder, las
  tarjetas quedan sin imagen.
- El `README.md` es el de la plantilla de Next.js: no describe el proyecto.
- El formulario no guarda las consultas en ningún lado: si el correo falla, la consulta se
  pierde.
- **(notas)** Desde un entorno de trabajo aislado, `next build` puede fallar por no llegar a
  Google Fonts. Lo valida el despliegue de Vercel.

## Histórico

- 14/04/2026: migración de la landing a Next.js 16 con TypeScript, configuración de Vercel,
  rediseño a tema oscuro con dorado y logo destacado en el inicio.
- 01/07/2026: se muestran LegalIA y ConsorcioTrust y se suma el servicio llave en mano.
- 04/07/2026: POSTGAME como tercer producto; formulario conectado a Resend. **(notas)** Ese
  mes se conectó el dominio propio.
- 05/07/2026: las tarjetas de producto enlazan a sus sitios.
- 30/07/2026: protección contra spam en el formulario.
- 16/09/2026: capturas de productos, planes de precio, botón de WhatsApp, Vercel Analytics y
  un posicionamiento más claro. Último commit de código: `0d5ff6a`.
- 13/12/2026: se agrega este archivo.

## Pendientes

Al 13/12/2026 no hay nada pedido por Tolma para este sitio. Lo que queda a la vista:

- Reemplazar el `README.md` de plantilla por uno propio.
- Confirmar que la copia local de Tolma no tenga cambios sin subir.

## Cómo mantener este archivo

Actualizarlo en el mismo commit que cambie algo de lo que cuenta: una decisión nueva con su
motivo, un pendiente que se cierra, una trampa que aparece. Poner la fecha y sacar la marca
**(notas)** cuando algo se verifique.
