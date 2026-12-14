# Contaflow

Sitio web de Contaflow, hecho con [Astro](https://astro.build) y publicado en Cloudflare Workers.

Estas instrucciones están escritas para que las siga un agente de IA. Si eres una persona, abre el repositorio con tu agente y pídele, por ejemplo: «levanta el staging local» o «despliega el sitio en Cloudflare».

## Reglas para el agente

- Ejecuta los comandos desde la raíz del repositorio y revisa el resultado de cada paso antes de seguir. Si uno falla, detente y muestra el error.
- Pide confirmación antes de instalar programas en el computador o de desplegar en Cloudflare.
- No pidas, escribas ni guardes en el repositorio contraseñas ni tokens. Los inicios de sesión los completa la persona.
- Los servidores locales no terminan solos: ejecútalos en segundo plano.
- No cambies contenido ni metadatos del sitio salvo que la persona lo pida.
- No ejecutes `npm audit fix --force`: cambia la versión de Astro. Los avisos de `npm audit` no impiden trabajar.

## Estructura

| Qué | Dónde |
| --- | --- |
| Páginas comerciales | `src/pages/*.astro` |
| Blog | `src/content/blog/*.md` |
| Ayuda | `src/content/ayuda/*.md` |
| Redirecciones | `public/_redirects` |
| Configuración de Cloudflare | `wrangler.jsonc` |

## Desarrollo en Astro

Requiere Node.js 22.23.4 o superior (`node -v`). El staging local y el despliegue usan la misma versión.

```bash
npm install
npm run dev
```

El sitio queda en http://localhost:4321.

## Staging local

Sirve el sitio compilado en el computador de la persona, como lo haría Cloudflare (incluye las redirecciones y la página 404). Úsalo para revisar los cambios antes de desplegar. No necesita cuenta de Cloudflare.

1. Instala y compila:

   ```bash
   npm install
   SITE_URL=http://localhost:8787 npm run build
   ```

   En Windows (PowerShell):

   ```powershell
   npm install
   $env:SITE_URL="http://localhost:8787"
   npm run build
   ```

2. Levanta el servidor en segundo plano:

   ```bash
   npx --yes wrangler@latest dev --port 8787
   ```

3. Comprueba que responde (debe mostrar `200`):

   ```bash
   curl -s -o /dev/null -w '%{http_code}\n' http://localhost:8787/
   ```

El sitio queda en http://localhost:8787. Después de cada cambio, vuelve a compilar.

Esta compilación usa direcciones `localhost`: antes de desplegar, compila de nuevo como se indica abajo.

## Despliegue en Cloudflare

El sitio se publica como archivos estáticos. La persona necesita una cuenta de [Cloudflare](https://dash.cloudflare.com/sign-up); el plan gratuito es suficiente.

`SITE_URL` define la dirección que usan los canonical, el sitemap y el `robots.txt`. Sin ella apuntan a `https://www.contaflow.co`, así que debe ser la dirección del sitio de la persona: `https://contaflow.SUBDOMINIO.workers.dev`.

### Opción A: desde la terminal

1. Revisa si hay una sesión iniciada:

   ```bash
   npx --yes wrangler@latest whoami
   ```

   Si no la hay, ejecuta el siguiente comando y pide a la persona que autorice el acceso en el navegador:

   ```bash
   npx --yes wrangler@latest login
   ```

2. Primer despliegue:

   ```bash
   npm install
   npm run build
   npx --yes wrangler@latest deploy
   ```

   Si la cuenta todavía no tiene un subdominio `workers.dev`, la persona debe elegirlo.

3. Toma la dirección que muestra el despliegue y vuelve a compilar y desplegar con ella.

   macOS, Linux o WSL:

   ```bash
   SITE_URL=https://contaflow.SUBDOMINIO.workers.dev npm run build
   npx --yes wrangler@latest deploy
   ```

   Windows (PowerShell):

   ```powershell
   $env:SITE_URL="https://contaflow.SUBDOMINIO.workers.dev"
   npm run build
   npx --yes wrangler@latest deploy
   ```

4. Comprueba que `robots.txt` muestre la dirección correcta:

   ```bash
   curl -s https://contaflow.SUBDOMINIO.workers.dev/robots.txt
   ```

En los siguientes despliegues, compila siempre con `SITE_URL` (paso 3).

### Opción B: automático desde GitHub

Estos pasos los hace la persona en GitHub y en el panel de Cloudflare; el agente la guía.

1. Haz un fork de este repositorio en tu cuenta de GitHub.
2. En Cloudflare, entra a **Workers & Pages** y selecciona **Create application**.
3. Selecciona **GitHub**, autoriza el acceso y elige tu fork.
4. Configura el proyecto:

   | Campo | Valor |
   | --- | --- |
   | Nombre del Worker | `contaflow` (debe coincidir con `name` en `wrangler.jsonc`) |
   | Build command | `npm run build` |
   | Deploy command | `npx wrangler deploy` |

5. Selecciona **Save and Deploy**.
6. En el Worker, entra a **Settings > Build > Build variables and secrets**, agrega `SITE_URL` con la dirección del sitio y sube un commit para volver a desplegar.

Desde ahí, cada cambio en `main` se publica automáticamente.
