# Deploy — rubenbecerra.tech

Runbook del sitio: qué hay montado, cómo se publica, cómo se verifica y cómo explicarlo en una
entrevista.

---

## 1. Resumen

| Pieza | Qué es |
|---|---|
| Repo | `github.com/rubenbecerra/portfolio` (rama `main`) |
| App | React 19 + TypeScript + Tailwind 4, construida con Vite 8 |
| Hosting | Cloudflare Pages (plan free) |
| Build | `npm ci` → `npm run build` (types + client build + route HTML) → `dist/` |
| Dominio | `rubenbecerra.tech` (zona DNS en Cloudflare) |
| Certificado | TLS automático de Cloudflare |
| Coste | 0 € |

```
git push  →  GitHub  →  webhook  →  Cloudflare Pages
                                      ├─ npm ci
                                      ├─ npm run build
                                      └─ dist/  →  CDN  →  rubenbecerra.tech
```

No hay servidor. El navegador descarga HTML, CSS y JS; React se ejecuta en el cliente. Cloudflare
solo reparte ficheros estáticos desde su red.

---

## 2. Cómo se publica

Cada push a `main` dispara el pipeline:

1. GitHub avisa a Cloudflare mediante la GitHub App.
2. Cloudflare clona el repo en un contenedor limpio.
3. `npm ci` instala exactamente las versiones del `package-lock.json`.
4. `npm run build` comprueba tipos y genera `dist/`.
5. `dist/` se publica de forma atómica y se sirve desde el CDN.
6. Si el build falla, el deploy anterior sigue activo.

Tarda alrededor de un minuto.

### Configuración del proyecto Pages

| Campo | Valor |
|---|---|
| Production branch | `main` |
| Framework preset | React (Vite) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | *(vacío)* |
| Environment variable | `NODE_VERSION=22` |

### Qué se sirve

- `dist/index.html` y **un HTML por ruta** (`dist/projects/dontbemean/security/index.html`, …).
  `scripts/generate-static.mjs` sustituye el bloque `<!-- seo:start -->` de la plantilla por el
  `title`, `description`, `canonical`, `og:*` y `twitter:*` de esa ruta. Así los enlaces
  compartidos y los crawlers que no ejecutan JavaScript ven la tarjeta correcta.
- `dist/404.html`: Cloudflare lo sirve con estado **404** para cualquier URL desconocida. No hay
  catch-all de SPA, así que no existen soft 404.
- `public/` se copia tal cual: `cv/`, `me.jpg`, `og.jpg`, `shots/`, `theme.js`, `favicon.svg`,
  `robots.txt`, `sitemap.xml`, `_headers`.
- `public/_headers`: HSTS, CSP, `X-Frame-Options`, `Permissions-Policy`, `Referrer-Policy`,
  `X-Content-Type-Options`, `Cross-Origin-Opener-Policy`, caché inmutable para `/assets/*` y una
  semana para `/shots/*`.
- `theme.js` aplica el tema guardado antes del primer pintado. Es un fichero aparte, no un script
  inline, para que la CSP pueda usar `script-src 'self'` sin `unsafe-inline`.

---

## 3. Primera vez (si hay que rehacerlo desde cero)

1. **Repo**: GitHub → `rubenbecerra/portfolio`, rama `main`.
2. **Pages**: Workers & Pages → Create → pestaña **Pages** → Connect to Git → elegir el repo.
   - Project name: cualquiera libre (el `*.pages.dev` es global; `portfolio` y `rubenbecerra` ya
     estaban ocupados).
   - Preset **React (Vite)**, build `npm run build`, output `dist`.
   - Variable `NODE_VERSION=22`.
3. **DNS**: el dominio debe estar como zona en Cloudflare (nameservers `*.ns.cloudflare.com` en el
   registrador). No es transferir el dominio, solo la gestión del DNS.
4. **Custom domains**: Pages → proyecto → Custom domains → añadir `rubenbecerra.tech` y
   `www.rubenbecerra.tech`. Con la zona en la misma cuenta, el CNAME se crea solo.
5. **www**: crear una Redirect Rule de `www.rubenbecerra.tech` → `https://rubenbecerra.tech` + path,
   301, preservando query.

---

## 4. Verificación

### Desde cualquier sitio

```powershell
curl.exe -I https://rubenbecerra.tech
curl.exe -I https://rubenbecerra.tech/projects/dontbemean/security/
curl.exe -I https://rubenbecerra.tech/cv/ruben-becerra-cv.pdf
curl.exe -I https://rubenbecerra.tech/og.jpg
curl.exe -I https://www.rubenbecerra.tech
```

Esperado: `200` en todas menos `www`, que debe dar `301` al dominio principal.

### Si tu PC no resuelve el dominio

Suele ser caché DNS del router. Comprobación y arreglo:

```powershell
nslookup rubenbecerra.tech 1.1.1.1
nslookup rubenbecerra.tech
ipconfig /flushdns
```

Si el segundo falla y el primero no, cambia el DNS del adaptador a `1.1.1.1` / `1.0.0.1` o
reinicia el router.

Para probar saltándose el DNS local:

```powershell
curl.exe -sI --resolve rubenbecerra.tech:443:104.21.78.130 https://rubenbecerra.tech/
```

### Checklist de release

- [ ] Portada carga con foto y toggle EN/ES.
- [ ] Recarga directa de `/projects/dontbemean/security/` devuelve 200 (sin la barra final, Pages
      responde 308 a la URL con barra; el `canonical` usa la barra).
- [ ] Una URL inexistente devuelve **404** (no 200) y muestra la página de error.
- [ ] `/projects/dontbemean/` responde con su `canonical` y su `og:title`, no con los de la home.
- [ ] Cabeceras: `curl.exe -I https://rubenbecerra.tech` incluye `strict-transport-security` y
      `content-security-policy`.
- [ ] CV descarga.
- [ ] Imágenes de las docs cargan (`/shots/*.jpg`).
- [ ] `robots.txt` y `sitemap.xml` responden.
- [ ] `http://` redirige a `https://`.
- [ ] `www` redirige al apex.
- [ ] Pegar la URL en un chat muestra la tarjeta social.

---

## 5. Operación diaria

- **Cambiar contenido**: editar `src/content/`, commit y push. No hace falta tocar Cloudflare.
- **Rollback**: Pages → Deployments → elegir un deploy anterior → promover.
- **Preview**: cualquier rama o PR puede generar un deploy de preview.
- **Coste**: plan free de Pages (builds y peticiones estáticas de sobra para un portfolio).

---

## 6. Problemas típicos

| Síntoma | Causa | Arreglo |
|---|---|---|
| Pide `npx wrangler deploy` | Es un **Worker**, no un Pages | Crear el proyecto en la pestaña Pages |
| El preset es VitePress | Preset equivocado | Elegir **React (Vite)** y revisar build/output |
| “Project name not available” | El `*.pages.dev` es global | Usar otro nombre; el dominio final no cambia |
| Sigue diciendo “transfer DNS” | La zona no está activa | Cambiar nameservers en el registrador y esperar |
| 404 al recargar una ruta | La ruta no se generó en el build | Añadirla a `src/seo/routes.ts` (sale de `src/content/`) |
| La tarjeta social es siempre la misma | El HTML es solo la plantilla | Comprobar que el deploy incluye los HTML por ruta y que el crawler no cachea |
| El navegador bloquea un recurso nuevo | La CSP solo permite `'self'` | Añadir el origen en `public/_headers` |

---

## 7. Cómo explicarlo en una entrevista

### Versión de 30 segundos

> «El portfolio es estático. Cada push a `main` dispara un build en Cloudflare Pages que instala
> dependencias, compila TypeScript, genera un HTML por ruta con su título, canonical y etiquetas
> sociales, y publica `dist/` en el CDN de forma atómica. El dominio está en Cloudflare, con TLS
> automático y CSP; las rutas profundas son ficheros reales y las desconocidas dan 404. No hay
> servidor que mantener.»

### Versión de 2 minutos

**Problema.** Publicar un portfolio bilingüe con documentación técnica sin pagar hosting ni
administrar un servidor, y con un ciclo de publicación que no dependa de subir ficheros a mano.

**Arquitectura.** SPA de React 19 + TypeScript + Tailwind, construida con Vite. El contenido vive en
ficheros tipados (`src/content/`) y el idioma y el tema son estado de cliente con `localStorage`.
El build produce HTML, JS y CSS con hash, fuentes, imágenes y el PDF del CV.

**Pipeline.** GitHub está conectado a Pages por la GitHub App. En cada push a `main`: clona,
`npm ci` (versiones exactas del lockfile), `npm run build` (`tsc -b && vite build`) y publica
`dist/`. Los assets van con hash y caché larga; el `index.html` se revalida. El deploy es atómico y
hay rollback por deploy.

**Decisiones.** Estático en vez de Next.js porque no hay datos por petición. Para que el SEO y las
tarjetas sociales no dependan de ejecutar JavaScript, el build genera un HTML por ruta a partir de
`src/content/` (un bundle aparte, `src/seo/routes.ts`, que Node consume sin arrancar React) e
inyecta título, descripción, canonical y `og:*` en cada fichero. Al existir esos ficheros, se
elimina el catch-all `/* /index.html 200`: lo desconocido cae en `404.html` con estado 404 real. La
CSP y el resto de cabeceras viven en `public/_headers`; el tema se aplica con `theme.js` externo
para no necesitar `unsafe-inline` en `script-src`. El dominio se movió a Cloudflare cambiando
nameservers en el registrador —no transfiriendo la propiedad— y el CNAME proxied da TLS y CDN.

**Resultado.** Publicar una corrección es un `git push`. Coste cero, sin servidor que parchear y con
el mismo patrón que los servicios Java: build reproducible, artefacto inmutable y rollback.

### Trade-offs que conviene admitir

- **Sin SSR del cuerpo**: el `<head>` es único por ruta, pero el contenido sigue renderizándose en
  el cliente. Google ejecuta JavaScript; un crawler que no lo haga verá el HTML vacío. Migrar a
  SSG de verdad sería el siguiente paso si el contenido creciera.
- **La imagen social es única** (`og.jpg`) para todas las rutas; cambian el título y la descripción.
  Una imagen por proyecto requeriría generarlas en el build.
- **Sin tests de frontend**: verificación manual y de humo. El backend sí tiene 409 tests y gate de
  cobertura. El generador de rutas sí falla el build si el sitemap y los ficheros no coinciden.
- **Contenido en código**: suficiente para tres proyectos; un CMS o MDX sería el siguiente paso.
- **Sin analytics**: se añadiría Cloudflare Web Analytics si hiciera falta.

### Preguntas probables

**¿Por qué no Next.js?**
> «No necesito SSR ni API routes. El SEO por ruta ya lo resuelvo en el build: genero un HTML por
> ruta desde el contenido, sin arrancar React en el servidor. Next.js me daría lo mismo con un
> runtime y más configuración. Si el cuerpo tuviera que venir renderizado, migraría a SSG.»

**¿Por qué Cloudflare Pages y no Vercel/Netlify?**
> «Ya uso Cloudflare para el dominio y el Tunnel de otro proyecto; tener DNS, CDN y hosting en el
> mismo sitio simplifica. El plan free cubre este tráfico.»

**¿Cómo haces rollback?**
> «Pages guarda cada deploy con sus assets. Desde Deployments promuevo uno anterior; no hay que
> reconstruir nada.»

**¿Cómo añades una entrada al blog?**
> «Un objeto en `src/content/posts.ts`, commit y push. La sección y el enlace del sidebar aparecen
> solos cuando el array deja de estar vacío.»

**¿Qué pasa si Cloudflare cae?**
> «El `pages.dev` y el dominio van por la misma red, así que caen juntos. Para un portfolio es
> aceptable; si fuera crítico, tendría el build replicado y DNS con failover, que aquí sería
> sobreingeniería.»

**¿Esto es CI/CD o solo hosting?**
> «Es CI/CD en la parte de entrega: build reproducible y despliegue automático desde `main`. No hay
> etapa de tests en el portfolio, y lo digo: en los servicios Java sí hay tests, cobertura y gate que
> bloquea merges.»

### Lo que no conviene decir

- «Monté un servidor»: no hay servidor; hay CDN y build.
- «Configuré Kubernetes/Terraform»: no en este proyecto.
- «Tengo tests E2E del portfolio»: no los hay.
- «Todo el SEO está resuelto»: el `<head>` es único por ruta, pero el cuerpo se renderiza en el
  cliente y la imagen social es la misma para todas las páginas.

### Conexión con backend

> «El patrón es el mismo que en los servicios: build reproducible, artefacto inmutable, promoción de
> ese artefacto y rollback. En el portfolio el artefacto es `dist/`; en el banco es una imagen Docker
> con digest fijado en GHCR. La diferencia es que aquí no hay runtime que operar, y por eso el diseño
> es más simple. Saber cuándo no hace falta un servidor también es criterio de ingeniería.»

Para la parte de backend del deploy (gastos compartidos): imágenes digest-pinned, CI con gate de
cobertura, Cloudflare Tunnel sin puertos abiertos, backups cifrados con restauración verificada y
systemd.
