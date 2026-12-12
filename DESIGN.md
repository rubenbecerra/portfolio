# Dirección visual — «Studio»

> Decisiones cerradas. La web es oscura, profesional y sobria, con un solo acento morado.
> Este archivo manda cuando haya duda en una revisión de UI.

## 1. Concepto

Portfolio de ingeniero backend, no de diseñador. La página se lee como una ficha profesional:
una columna, jerarquía clara, aire, y la información técnica en mono. Nada de paneles de métricas
en el hero ni de frases de marketing: los números aparecen donde son evidencia (dentro de cada
proyecto), no como decoración.

Referencia de estructura: portfolios de ingeniero tipo `cdelgado.guiberteau.tech`. Lo que cambia
es la temperatura y el acento: grafito cálido + morado, en lugar de zinc frío + azul cielo.

## 2. Paleta

| Token | Hex | Uso |
|---|---|---|
| `canvas` | `#0A0A0B` | Fondo. |
| `surface` | `#111113` | Bloques elevados (reservado). |
| `ink` | `#EDEDEF` | Texto principal. |
| `muted` | `#9B9BA3` | Descripciones y texto secundario. |
| `faint` | `#7D7D86` | Metadatos, tags, labels. Elegido para superar 4.5:1. |
| `line` | `#232327` | Reglas y bordes. |
| `line-strong` | `#2E2E33` | Hover de bordes, separadores de primer nivel. |
| `accent` | `#B18CFF` | Único acento: enlaces, números de sección, foco. |
| `live` | `#7CC08A` | Solo el punto de estado «live». |

Reglas: el acento nunca se usa como fondo de bloques grandes; el botón principal es tinta sobre
canvas. Sin degradados, sin sombras, sin glassmorphism (solo el blur del header sticky).

### Tema claro

El tema claro es una inversión de temperatura, no un filtro. El acento se oscurece para mantener
contraste sobre fondo claro.

| Token | Hex |
|---|---|
| `canvas` | `#F6F6F3` |
| `surface` | `#FFFFFF` |
| `ink` | `#101114` |
| `muted` | `#55565E` |
| `faint` | `#6B6C74` |
| `line` | `#DEDED8` |
| `line-strong` | `#C6C7C0` |
| `accent` | `#6D3EE0` |
| `live` | `#1F7A4D` |

## 3. Tipografía

- **Instrument Sans Variable** (400/500): titulares, cuerpo, botones.
  - `h1`: `clamp(36px, 6.2vw, 68px)`, `line-height: 1`, tracking `-0.04em`, peso 500.
  - Cuerpo: 14.5–19 px, `leading-relaxed`, máximo ~60 caracteres por línea.
- **IBM Plex Mono** (400/500): labels de stack, estados, años, tags, números de sección, footer.
  - 10.5–11 px. Sin MAYÚSCULAS forzadas.
  - Cifras con `.tnum` (tabular-nums).

## 4. Layout

- Ancho máximo 1200 px. Sidebar de 176 px en desktop; en móvil desaparece y la navegación vive
  en el header.
- Sidebar sticky con la navegación Intro, Projects, Education y Contact (Writing aparece cuando hay posts) y la disponibilidad al pie.
- Hero en panel: avatar con foto circular, nombre, definición, chips del stack y CTAs.
- Secciones: título con número en morado + contador, y el contenido en paneles.
- Proyectos: una tarjeta por proyecto, con chips de tags y enlace al final.
- Educación y Contact; Writing solo si hay posts.
- Hub de proyecto en `/projects/<slug>`: hero con estado, botones (abrir app / pedir walkthrough),
  tabla «at a glance» y tarjetas de documentación.
- Cada apartado tiene su propia página en `/projects/<slug>/<page>`: sidebar de navegación, tablas,
  bloques de código, notas y anterior/siguiente. dontbemean tiene 11; banking y customers, una página
  profunda cada uno.
- El roadmap usa tarjetas con la etiqueta «Próximamente» para lo diseñado y no desplegado; el texto
  lo declara explícitamente.
- Bordes de 1 px, radio 16 px, `surface` sobre `canvas`, sin sombras.
- Footer: tres metadatos en mono.

## 5. Movimiento

Mínimo: transiciones de color de 120 ms en enlaces y botones. Sin animaciones de entrada,
sin scroll-reveal, sin parallax. Todo respeta `prefers-reduced-motion`.

## 6. Copy

- Definición del hero: dos partes, la primera en `ink` y el resto en `muted`.
  - EN: «Software engineer focused on Java backend and applied AI. I build REST services with Spring Boot,
    from schema and security to the tests and CI that keep them shippable. I also build LLM pipelines
    with structured output, evals and cost controls.»
  - ES: «Ingeniero de software centrado en backend Java e IA aplicada. Construyo servicios REST con Spring Boot,
    desde el esquema y la seguridad hasta los tests y el CI que los mantienen desplegables. También construyo
    pipelines de LLM con salida estructurada, evals y control de coste.»
- Nada de «passionate», «crafting delightful experiences» ni adjetivos sin dato.
- Los límites se declaran; no se inventan años, métricas ni experiencia laboral.
- Disponibilidad: «Open to backend and full-stack roles · Badajoz, Spain · remote, hybrid or
  on-site · relocation».
- Cierre de contacto: «Hiring for a Java backend role? I reply fast.»
- CTAs: «See projects», «Email», «Download CV», «Open project», «See the code».

## 7. i18n

- `en` por defecto, `es` a un clic. Toggle de texto `EN / ES` en el header, sin banderas.
- Tema oscuro por defecto, tema claro a un clic (`ThemeProvider`, `data-theme` en `<html>`,
  `localStorage['portfolio.theme']`). Un script inline en `index.html` aplica el tema antes del
  primer pintado para evitar el flash.
- `LanguageProvider` con contexto, `localStorage` (`portfolio.lang`) y `<html lang>` sincronizado.
- Contenido en `src/content/*` con `Localized<T> = { en: T; es: T }`. TypeScript obliga a traducir
  todas las claves.

## 8. Accesibilidad

- Semántica: `header`, `nav`, `main`, `section` con `aria-labelledby`, `footer`.
- Skip link al contenido.
- Foco visible 2 px morado con offset 3 px.
- Contraste ≥ 4.5:1 en texto (por eso `faint` es `#7D7D86`, no más oscuro).
- Toggle de idioma con `aria-pressed` y nombres accesibles en su propio idioma.
- Enlaces externos con `rel="noreferrer"`.
- Verificado a 390 px y con teclado.

## 9. Historial de decisiones

- Se descartó el hero con panel de métricas (409 tests / cobertura junto a la ubicación): no tiene
  sentido ahí y el usuario lo rechazó. Las métricas viven dentro de cada proyecto.
- Se descartaron cuatro direcciones previas (phosphor, carbón, blueprint, ámbar) por alejarse
  demasiado del tono profesional. Se conservan en `designs/` solo como referencia.
- Acento final: morado `#B18CFF` (mismo que el frontend de gastos compartidos, coherencia entre
  proyectos). En tema claro baja a `#6D3EE0` por contraste.
- Se añadió tema claro manteniendo el oscuro como principal; el header lleva GitHub, LinkedIn y
  CV descargable junto al selector de idioma y el de tema.
- Se añadió una capa de paneles (hero, proyectos, education, writing, contact) con sidebar de
  navegación, a petición del autor: el contenido no debe quedar «suelto» sobre el fondo.
- Se añadieron páginas de proyecto (`/projects/<slug>`) con contenido largo bilingüe, TOC, tabla de
  datos y roadmap; las tarjetas del home enlazan al caso completo y mantienen el enlace externo.
- La primera versión dejaba todo el proyecto en un solo scroll; se rehízo como documentación de una
  página por apartado, con sidebar y navegación, para igualar la referencia.
- El avatar pasó de monograma a foto real (`public/me.jpg`, recorte cuadrado 480×480 con la cabeza
  centrada para el círculo).
- Se eliminó la frase «infra consulting / developer tooling»: era una copia de la web de referencia
  y no representa al autor.
