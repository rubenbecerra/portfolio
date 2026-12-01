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
| Build | `npm ci` → `npm run build` (`tsc -b && vite build`) → `dist/` |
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

- `dist/index.html`, JS y CSS con hash en el nombre.
- `public/` se copia tal cual: `cv/`, `me.jpg`, `og.jpg`, `shots/`, `favicon.svg`, `robots.txt`,
  `sitemap.xml`.
- `public/_redirects` con `/* /index.html 200` hace que las rutas de React funcionen al recargar.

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
curl.exe -I https://rubenbecerra.tech/projects/dontbemean/security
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
- [ ] Recarga directa de `/projects/dontbemean/security` devuelve 200.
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
| 404 al recargar una ruta | Falta el fallback SPA | Comprobar que `dist/_redirects` existe |
| La tarjeta social es siempre la misma | El OG es estático | Requiere prerender/SSR por ruta |

---

## 7. Cómo explicarlo en una entrevista

### Versión de 30 segundos

> «El portfolio es una SPA estática. Cada push a `main` dispara un build en Cloudflare Pages que
> instala dependencias, compila TypeScript, genera `dist/` y lo publica en el CDN de forma atómica.
> El dominio está en Cloudflare, con TLS automático y un CNAME al proyecto; las rutas profundas
> funcionan con un fallback a `index.html`. No hay servidor que mantener.»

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

**Decisiones.** Estático en vez de Next.js porque no hay SSR ni datos por petición: el SEO depende
de título, descripción, canonical y JSON-LD, que están en el HTML. El fallback `/* /index.html 200`
es lo que hace que las rutas profundas no den 404. El dominio se movió a Cloudflare cambiando
nameservers en el registrador —no transfiriendo la propiedad— y el CNAME proxied da TLS y CDN.

**Resultado.** Publicar una corrección es un `git push`. Coste cero, sin servidor que parchear y con
el mismo patrón que los servicios Java: build reproducible, artefacto inmutable y rollback.

### Trade-offs que conviene admitir

- **Sin SSR**: la tarjeta social es la misma para todas las rutas. Una por proyecto requeriría
  prerender o SSR.
- **El 404 devuelve 200** con el shell de la SPA (la página sí dice 404). Es el precio del fallback.
- **Sin tests de frontend**: verificación manual y de humo. El backend sí tiene 409 tests y gate de
  cobertura.
- **Contenido en código**: suficiente para tres proyectos; un CMS o MDX sería el siguiente paso.
- **Sin analytics**: se añadiría Cloudflare Web Analytics si hiciera falta.

### Preguntas probables

**¿Por qué no Next.js?**
> «No necesito SSR ni API routes. Next.js me daría prerender por ruta, pero a cambio de un runtime y
> más configuración. Si el blog creciera o quisiera OG por proyecto, migraría a SSG.»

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
- «El SEO está resuelto por proyecto»: el OG es único.

### Conexión con backend

> «El patrón es el mismo que en los servicios: build reproducible, artefacto inmutable, promoción de
> ese artefacto y rollback. En el portfolio el artefacto es `dist/`; en el banco es una imagen Docker
> con digest fijado en GHCR. La diferencia es que aquí no hay runtime que operar, y por eso el diseño
> es más simple. Saber cuándo no hace falta un servidor también es criterio de ingeniería.»

Para la parte de backend del deploy (gastos compartidos): imágenes digest-pinned, CI con gate de
cobertura, Cloudflare Tunnel sin puertos abiertos, backups cifrados con restauración verificada y
systemd.
