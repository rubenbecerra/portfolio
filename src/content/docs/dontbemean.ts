import type { Localized } from '../../i18n/types'
import type { ProjectDoc } from './types'

export const dontbemeanDoc: Localized<ProjectDoc> = {
  en: {
    lede: 'A full-stack app for splitting shared expenses with friends: groups, invitations, expenses, balances and partial settlements. Live in production behind a Cloudflare Tunnel, deployed from CI, with the money invariants enforced by PostgreSQL.',
    glance: [
      { label: 'Product', value: 'Shared expenses · groups · balances · settlements' },
      { label: 'Backend', value: 'Java 21 · Spring Boot 3.5 · PostgreSQL · Flyway' },
      { label: 'Frontend', value: 'React 19 · TypeScript · Tailwind CSS' },
      { label: 'Auth', value: 'JWT in HttpOnly cookies · Google OAuth2 · CSRF' },
      { label: 'Delivery', value: 'Docker · GitHub Actions · Cloudflare Tunnel' },
      { label: 'Quality', value: '409 tests · 90% instruction / 80% branch gate' },
    ],
    pages: [
      {
        id: 'overview',
        title: 'Overview',
        lede: 'What the app does, who it is for, and what is actually live today.',
        blocks: [
          {
            kind: 'p',
            text: 'dontbemean is for groups that share costs — flatmates, trips, dinners — and do not want a spreadsheet to find out who owes what. You create a group, add the members by name and share the invite link so each person can claim their slot once, then you add expenses as they happen and the app keeps the balance.',
          },
          {
            kind: 'image',
            src: '/shots/groups.jpg',
            alt: 'dontbemean groups screen with the net balance and one group, Lisbon weekend',
            caption: 'The groups screen: net balance across groups and the ones you belong to.',
          },
          {
            kind: 'p',
            text: 'The product decision that shapes everything else: the app never assumes everyone settles in one go. It shows the current balance and lets people settle partially, as money actually moves.',
          },
          { kind: 'h', text: 'What is live' },
          {
            kind: 'ul',
            items: [
              'The app itself, in production at dontbemean.app, served from a single origin.',
              'Local accounts and Google sign-in sharing the same session model.',
              'Groups and members, claimed once through the group invite link.',
              'Expenses with equal, exact and percentage splits.',
              'Derived balances and partial settlements.',
            ],
          },
          { kind: 'h', text: 'What is not live yet' },
          {
            kind: 'ul',
            items: [
              'AI receipt assistant: read a receipt or a sentence and draft the expense. Designed, not shipped.',
              'PayPal payments: redirect to PayPal to settle a debt and record it on return. Designed, not shipped.',
              'Email notifications and weekly reminders. Same: designed, not shipped.',
            ],
          },
          { kind: 'h', text: 'Known limits' },
          {
            kind: 'ul',
            items: [
              'Single currency: EUR. No exchange rates.',
              'No upper bound on amountCents yet; a sane maximum is on the hardening list.',
              'No in-app payments today. A settlement records money that already moved outside (cash, Bizum, transfer); the PayPal flow is designed, not shipped.',
            ],
          },
          {
            kind: 'note',
            text: 'Every claim on these pages maps to something in the running system or to an explicit limit. There is no roadmap item presented as a feature.',
          },
        ],
      },
      {
        id: 'features',
        title: 'Features',
        lede: 'The product surface, screen by screen, and the rule behind each one.',
        blocks: [
          { kind: 'h', text: 'Groups and invitations' },
          {
            kind: 'p',
            text: "A group is the unit of isolation: expenses, balances and members never cross its boundary. The organiser creates it and adds the rest by name. The group has one permanent invite link, and each person can claim a member slot once: opening the link shows who is still unclaimed, and claiming consumes that slot, so two accounts cannot end up as the same member.",
          },
          { kind: 'h', text: 'Expenses and splits' },
          {
            kind: 'table',
            head: ['Mode', 'What you enter', 'What the system checks'],
            rows: [
              ['Equal', 'Who participates', 'Shares are computed from the total'],
              ['Exact', 'An amount per person', 'The amounts add up to the total'],
              ['Percentage', 'A share in basis points per person', 'The weights add up to 10000'],
            ],
          },
          {
            kind: 'p',
            text: 'The client never sends the resulting shares: it sends the mode and the participants, and the server recalculates. A buggy or malicious client cannot invent balances. Equal splits use the largest-remainder method with a deterministic tie-break, so the cents always add up.',
          },
          {
            kind: 'image',
            src: '/shots/add-expense.jpg',
            alt: 'Add expense dialog with description, amount, payer and the Equal, Exact and Percent modes',
            caption: 'Adding an expense: one amount, who paid, and the split mode.',
            narrow: true,
          },
          {
            kind: 'p',
            text: 'All three modes end in the same place: a set of shares whose sum must equal the expense total. That invariant is checked by the database at commit time, not only by the service, and it also runs on updates.',
          },
          { kind: 'h', text: 'Balances and settlements' },
          {
            kind: 'p',
            text: 'Balances are derived from expenses and settlements; the app does not store a mutable "owes" number. Settlements are recorded as payments, including partial ones, so the history matches what actually happened. The app also proposes at most n−1 transfers to settle the group, deterministically, and stores none of them.',
          },
          {
            kind: 'image',
            src: '/shots/expenses.jpg',
            alt: 'Group screen with three expenses showing who paid and which split mode was used',
            caption: 'Every expense keeps its payer and its mode: equal, exact or percent.',
          },
          {
            kind: 'image',
            src: '/shots/balances.jpg',
            alt: 'Balances tab with each member net amount and suggested payments between them',
            caption: 'Balances sum to zero, and the suggested payments settle the group in three transfers.',
          },
          { kind: 'h', text: 'Errors and UI contract' },
          {
            kind: 'ul',
            items: [
              'API errors are RFC 7807 Problem Details, so the UI can show the server reason instead of a generic toast.',
              'A claimed name returns a visible conflict, not a silent failure.',
              'Rate-limited requests return 429 with a retry hint.',
            ],
          },
        ],
      },
      {
        id: 'architecture',
        title: 'Architecture',
        lede: 'One deployable API and one SPA, behind one origin. Why not microservices.',
        blocks: [
          {
            kind: 'table',
            head: ['Piece', 'Technology', 'Where it runs'],
            rows: [
              ['Frontend', 'React 19 · TypeScript · Tailwind CSS', 'Static build, same origin as the API'],
              ['API', 'Java 21 · Spring Boot 3.5', 'Docker container on the home server'],
              ['Database', 'PostgreSQL · Flyway migrations', 'Docker container, private network'],
              ['Delivery', 'GitHub Actions · GHCR', 'CI builds, server only pulls'],
            ],
          },
          { kind: 'h', text: 'Modules' },
          {
            kind: 'p',
            text: 'A modular monolith with hexagonal boundaries per module: auth (accounts, sessions, Google linking), group (groups, members, invitations), expense (expenses, splits, balances), settlement (suggested transfers and recorded payments) and shared (money, idempotency, errors). The domain does not know about HTTP or JPA.',
          },
          {
            kind: 'code',
            caption: 'The package layout, from the repository',
            text: `auth/        accounts, sessions, Google linking
group/       groups, members, invitations
expense/     expenses, splits, balances
settlement/  suggested transfers, payments
shared/      money, idempotency, errors`,
          },
          { kind: 'h', text: 'Why a monolith' },
          {
            kind: 'p',
            text: 'Splitting an expense touches the expense, its shares and the resulting balances. Those writes want one transaction. With microservices you would need a saga to keep the sum-of-shares invariant, and a saga is a worse guarantee than a commit. The domain is small enough that the monolith is not a compromise; it is the correct tool.',
          },
          { kind: 'h', text: 'Why one origin' },
          {
            kind: 'p',
            text: 'The SPA and the API are served behind the same reverse proxy. That removes CORS from the equation and makes HttpOnly cookies and CSRF tokens behave the same way in development and production.',
          },
          { kind: 'h', text: 'Runtime' },
          {
            kind: 'ul',
            items: [
              'Virtual threads for request handling.',
              'Flyway owns the schema, including the triggers that enforce invariants.',
              'Idempotency keys persisted in PostgreSQL with a scheduled purge.',
            ],
          },
        ],
      },
      {
        id: 'money',
        title: 'Money and invariants',
        lede: 'Where correctness lives: in the database, not in the service layer.',
        blocks: [
          {
            kind: 'p',
            text: 'A split is a set of shares that must add up to the expense total. Validating that in Java is necessary but not sufficient: a future code path, a manual fix or a new endpoint can bypass the service. So the rule also lives in the database.',
          },
          {
            kind: 'code',
            caption: 'The constraint, simplified: it runs at commit and on UPDATE',
            text: `CREATE CONSTRAINT TRIGGER expense_shares_sum
AFTER INSERT OR UPDATE ON expense_share
DEFERRABLE INITIALLY DEFERRED
FOR EACH ROW
EXECUTE FUNCTION assert_shares_sum();`,
          },
          {
            kind: 'p',
            text: 'Being deferrable matters: shares are inserted one by one, so an immediate check would fail halfway through. Being deferred to commit means the transaction can build the whole set and the database validates the final state. Running on UPDATE matters even more: editing an expense is exactly when the invariant is easiest to break.',
          },
          { kind: 'h', text: 'Who computes the shares' },
          {
            kind: 'p',
            text: 'The client sends the mode and the participants, never the resulting shares. The server recalculates them, and a group row lock serialises expense creation, edits and payments: the loser of a concurrent edit gets a 409, not a 500. That is what keeps a split consistent with the balance it produces.',
          },
          { kind: 'h', text: 'Cents, not floats' },
          {
            kind: 'p',
            text: 'Amounts are integer cents in a long. No double, no BigDecimal in the domain. Percentages arrive as basis points (weights that sum 10,000) and are converted to cents with an explicit rounding rule, assigning the remainder deterministically so the sum still matches.',
          },
          { kind: 'h', text: 'Derived balances' },
          {
            kind: 'p',
            text: 'The balance of a member is a query over expenses and settlements, not a stored counter. A stored counter can drift; a derived one can only be wrong if the underlying rows are wrong, and those are covered by the trigger.',
          },
          { kind: 'h', text: 'Idempotency' },
          {
            kind: 'p',
            text: 'Expense and settlement creation accept an Idempotency-Key header. The key is stored in PostgreSQL with a canonical hash of the request: same key and same payload replays the original response (200) instead of creating a duplicate; same key with a different payload is rejected with 409. Expired keys are purged on a schedule.',
          },
          { kind: 'h', text: 'Partial settlements' },
          {
            kind: 'p',
            text: 'A settlement is a payment from one member to another, not a reset. Paying half is a normal state, and the balance remains visible until the rest is paid. That is what makes the zero-sum invariant usable in real life.',
          },
        ],
      },
      {
        id: 'security',
        title: 'Security',
        lede: 'Sessions in cookies, CSRF on writes and OAuth2 — including the failure paths.',
        blocks: [
          { kind: 'h', text: 'Session' },
          {
            kind: 'ul',
            items: [
              'Access token: JWT, HttpOnly, 15 minutes. JavaScript never reads it.',
              'Refresh token: opaque, stored as SHA-256, 7 days, single use with rotation.',
              'Logout clears the cookies server-side; a session survives a reload.',
            ],
          },
          { kind: 'h', text: 'Writes' },
          {
            kind: 'p',
            text: 'Every state-changing request needs a CSRF token, obtained from GET /api/v1/auth/csrf — including login and register. The SPA fetches it at boot, keeps it in memory and sends it in the X-XSRF-TOKEN header. SameSite on the session cookie is the second layer, not the only one.',
          },
          { kind: 'h', text: 'Google OAuth2' },
          {
            kind: 'p',
            text: 'The OAuth2 flow redirects out and comes back to the app; the backend owns the callback and the session. Google is the identity provider, but the app issues its own tokens, and an existing local account is linked only when Google reports email_verified=true. It is tested end to end, including the negative case: deleting the access token returns 401 even when the session cookie is still present.',
          },
          { kind: 'h', text: 'Rate limiting' },
          {
            kind: 'p',
            text: 'Limits are applied in two layers, with 429 responses that include a retry hint. During development it can be disabled with an environment flag; the tests keep it covered.',
          },
          {
            kind: 'note',
            text: 'The XSS/CSRF threat model was written before the auth code, not after. The mitigations in this page are the ones the model demanded.',
          },
        ],
      },
      {
        id: 'quality',
        title: 'Testing and quality',
        lede: '409 tests and a gate that blocks merges — what they actually cover.',
        blocks: [
          {
            kind: 'p',
            text: 'The suite is not a pyramid for the sake of it. The domain rules are fast unit tests; persistence, security and the money invariants run against a real PostgreSQL; concurrency runs against the same database with parallel transactions.',
          },
          {
            kind: 'table',
            head: ['Layer', 'What it covers', 'Runs against'],
            rows: [
              ['Unit', 'Domain rules and split calculations', 'JVM'],
              ['Integration', 'Repositories, triggers, security filters', 'Real PostgreSQL'],
              ['Concurrency', 'Parallel writes around money', 'Real PostgreSQL'],
              ['End to end', 'OAuth2 and the main flows', 'Running API'],
            ],
          },
          { kind: 'h', text: 'The cases that matter' },
          {
            kind: 'ul',
            items: [
              'Updating a split still sums to the total (the trigger runs on UPDATE).',
              'Replaying an idempotent write does not create a second expense.',
              'Deleting the access token returns 401 with the session cookie still present.',
              'Concurrent writes around the same expense do not corrupt the shares.',
            ],
          },
          { kind: 'h', text: 'The gate' },
          {
            kind: 'p',
            text: 'CI enforces 90% instruction and 80% branch coverage. Below that, the merge is blocked. The number is not a target to game; it is a floor that caught untested branches more than once.',
          },
        ],
      },
      {
        id: 'operations',
        title: 'Operations',
        lede: 'From commit to production without a build on the server.',
        blocks: [
          {
            kind: 'p',
            text: 'Every deploy starts in CI: tests, coverage gate, image build, and a digest-pinned image published to GHCR. Production runs that exact digest. There is no compiler and no build cache on the server, so "works on my machine" cannot leak into a deploy.',
          },
          {
            kind: 'code',
            caption: 'Pipeline, simplified',
            text: `push → tests → coverage gate → build image
     → push to GHCR (by digest)
     → server pulls that digest → restart`,
          },
          { kind: 'h', text: 'Network' },
          {
            kind: 'p',
            text: 'The app is exposed through a Cloudflare Tunnel. No inbound ports are open on the server, and the origin only makes outbound connections. TLS terminates at the edge.',
          },
          { kind: 'h', text: 'Backups' },
          {
            kind: 'ul',
            items: [
              'Daily encrypted backups stored off-site.',
              'Restores verified with pg_restore, not assumed.',
              'A backup that has never been restored is not a backup.',
            ],
          },
          { kind: 'h', text: 'Housekeeping' },
          {
            kind: 'p',
            text: 'Expired idempotency keys are purged by a scheduled job. The table has a retention window, and the purge is a normal part of the deployment, not a manual chore.',
          },
        ],
      },
      {
        id: 'roadmap',
        title: 'Roadmap',
        lede: 'Designed but not shipped. Nothing on this page is live.',
        blocks: [
          {
            kind: 'note',
            text: 'This section exists to make the scope explicit. Every item below is marked as coming soon because it is not in production, and nothing here should be read as a feature you can try today. Some groundwork already exists in the domain — the split calculator, the idempotent write path and the invitation model — but the exposed feature does not.',
          },
          {
            kind: 'cards',
            items: [
              {
                title: 'AI receipt assistant',
                status: 'soon',
                body: 'Photograph a receipt or type "pizza 32.50 shared with Ana and Luis" and get a draft: merchant, date, total, payer and shares. Structured output against a schema, guardrails on amounts and members, and an eval set before it is enabled for real groups.',
              },
              {
                title: 'PayPal payments',
                status: 'soon',
                body: "From a suggested payment, 'Pay with PayPal' redirects to PayPal's checkout. On return, the app verifies the capture and records the settlement with its transaction id, so a refresh never double-records it.",
              },
              {
                title: 'Email notifications',
                status: 'soon',
                body: 'Outbox table and relay, plus a weekly reminder for open balances. Mailpit locally and a transactional provider in production, with unsubscribe handling.',
              },
            ],
          },
          { kind: 'h', text: 'How the AI assistant is scoped' },
          {
            kind: 'ul',
            items: [
              'The model never writes to the database; it returns a draft the user confirms.',
              'A receipt is an image input: the assistant reads merchant, date and total, then proposes the split. Every field stays editable.',
              'Amounts and member ids are validated by the same rules as a manual expense.',
              'An eval set of real receipts and sentences measures extraction before the feature is enabled.',
              'If the model is unsure, the UI asks instead of guessing.',
            ],
          },
          { kind: 'h', text: 'How PayPal is scoped' },
          {
            kind: 'ul',
            items: [
              'PayPal handles cards and wallets; the app never sees or stores payment details.',
              'The settlement is recorded only after a verified capture (or webhook), not when the user leaves the app.',
              'The PayPal transaction id is stored and used as the idempotency key, so a duplicated callback is a replay, not a second payment.',
              'EUR only for now, matching the single-currency model.',
              'Refunds and disputes are out of scope for the first version.',
            ],
          },
          { kind: 'h', text: 'Why not yet' },
          {
            kind: 'p',
            text: 'A wrong split or a payment recorded twice is worse than a missing feature. The invariants, the settlement flow and the idempotent write path had to be solid first; these are layers on top of them, not replacements.',
          },
        ],
      },
    ],
  },
  es: {
    lede: 'Aplicación full-stack para repartir gastos con amigos: grupos, invitaciones, gastos, saldos y liquidaciones parciales. En producción detrás de un Cloudflare Tunnel, desplegada desde CI, con los invariantes del dinero garantizados por PostgreSQL.',
    glance: [
      { label: 'Producto', value: 'Gastos compartidos · grupos · saldos · liquidaciones' },
      { label: 'Backend', value: 'Java 21 · Spring Boot 3.5 · PostgreSQL · Flyway' },
      { label: 'Frontend', value: 'React 19 · TypeScript · Tailwind CSS' },
      { label: 'Auth', value: 'JWT en cookies HttpOnly · Google OAuth2 · CSRF' },
      { label: 'Entrega', value: 'Docker · GitHub Actions · Cloudflare Tunnel' },
      { label: 'Calidad', value: '409 tests · gate 90% instrucciones / 80% ramas' },
    ],
    pages: [
      {
        id: 'overview',
        title: 'Resumen',
        lede: 'Qué hace la app, para quién es y qué está realmente en producción.',
        blocks: [
          {
            kind: 'p',
            text: 'dontbemean es para grupos que comparten gastos — pisos, viajes, cenas — y no quieren abrir una hoja de cálculo para saber quién debe qué. Creas un grupo, añades a los miembros por nombre y compartes el enlace de invitación para que cada persona reclame su plaza una vez; después añades los gastos según pasan y la app mantiene el saldo.',
          },
          {
            kind: 'image',
            src: '/shots/groups.jpg',
            alt: 'Pantalla de grupos de dontbemean con el saldo neto y el grupo Lisbon weekend',
            caption: 'Pantalla de grupos: saldo neto entre grupos y los grupos a los que perteneces.',
          },
          {
            kind: 'p',
            text: 'La decisión de producto que condiciona el resto: la app nunca asume que todos van a liquidar de una vez. Muestra el saldo actual y permite liquidar parcialmente, como se mueve el dinero de verdad.',
          },
          { kind: 'h', text: 'Lo que está en producción' },
          {
            kind: 'ul',
            items: [
              'La app en dontbemean.app, servida desde un único origen.',
              'Cuentas locales y acceso con Google compartiendo el mismo modelo de sesión.',
              'Grupos y miembros, reclamados una vez con el enlace de invitación del grupo.',
              'Gastos con reparto igual, exacto y por porcentaje.',
              'Saldos derivados y liquidaciones parciales.',
            ],
          },
          { kind: 'h', text: 'Lo que todavía no está' },
          {
            kind: 'ul',
            items: [
              'Asistente de IA para tickets: leer un ticket o una frase y redactar el gasto. Diseñado, sin desplegar.',
              'Pagos con PayPal: redirigir a PayPal para liquidar una deuda y registrarla al volver. Diseñado, sin desplegar.',
              'Notificaciones por email y recordatorios semanales. Igual: diseñado, sin desplegar.',
            ],
          },
          { kind: 'h', text: 'Límites conocidos' },
          {
            kind: 'ul',
            items: [
              'Una sola moneda: EUR. Sin tipos de cambio.',
              'Todavía no hay tope para amountCents; un máximo razonable está en la lista de hardening.',
              'Hoy no hay pagos dentro de la app. Una liquidación registra dinero que ya se movió fuera (efectivo, Bizum, transferencia); el flujo de PayPal está diseñado, sin desplegar.',
            ],
          },
          {
            kind: 'note',
            text: 'Cada afirmación de estas páginas corresponde a algo que existe en el sistema o a un límite declarado. Ningún elemento del roadmap se presenta como funcionalidad.',
          },
        ],
      },
      {
        id: 'features',
        title: 'Funcionalidad',
        lede: 'La superficie del producto, pantalla a pantalla, y la regla detrás de cada una.',
        blocks: [
          { kind: 'h', text: 'Grupos e invitaciones' },
          {
            kind: 'p',
            text: 'Un grupo es la unidad de aislamiento: gastos, saldos y miembros no cruzan su frontera. El organizador lo crea y añade al resto por nombre. El grupo tiene un enlace de invitación permanente y cada persona puede reclamar una plaza una vez: al abrirlo se ve quién sigue libre, y reclamar consume esa plaza, así dos cuentas no acaban siendo el mismo miembro.',
          },
          { kind: 'h', text: 'Gastos y repartos' },
          {
            kind: 'table',
            head: ['Modo', 'Qué introduces', 'Qué comprueba el sistema'],
            rows: [
              ['Igual', 'Quién participa', 'Las partes se calculan desde el total'],
              ['Exacto', 'Un importe por persona', 'Los importes suman el total'],
              ['Porcentaje', 'Una parte en puntos básicos por persona', 'Los pesos suman 10000'],
            ],
          },
          {
            kind: 'p',
            text: 'El cliente nunca envía las partes resultantes: envía el modo y los participantes, y el servidor recalcula. Un cliente con un bug o malintencionado no puede inventar saldos. El reparto igual usa el método del mayor resto con desempate determinista, así los céntimos siempre suman.',
          },
          {
            kind: 'image',
            src: '/shots/add-expense.jpg',
            alt: 'Diálogo de añadir gasto con descripción, importe, pagador y los modos Igual, Exacto y Porcentaje',
            caption: 'Añadir un gasto: un importe, quién pagó y el modo de reparto.',
            narrow: true,
          },
          {
            kind: 'p',
            text: 'Los tres modos acaban en el mismo sitio: un conjunto de partes cuya suma debe ser el total del gasto. Ese invariante lo comprueba la base de datos al hacer commit, no solo el servicio, y también se ejecuta en las actualizaciones.',
          },
          { kind: 'h', text: 'Saldos y liquidaciones' },
          {
            kind: 'p',
            text: 'Los saldos se derivan de gastos y liquidaciones; la app no guarda un número "debe" mutable. Las liquidaciones se registran como pagos, incluidas las parciales, así el historial coincide con lo que pasó de verdad. Además propone como máximo n−1 transferencias para liquidar el grupo, de forma determinista, y no guarda ninguna.',
          },
          {
            kind: 'image',
            src: '/shots/expenses.jpg',
            alt: 'Pantalla de grupo con tres gastos, quién pagó y el modo de reparto usado',
            caption: 'Cada gasto conserva su pagador y su modo: igual, exacto o porcentaje.',
          },
          {
            kind: 'image',
            src: '/shots/balances.jpg',
            alt: 'Pestaña de saldos con el neto de cada miembro y los pagos sugeridos',
            caption: 'Los saldos suman cero y los pagos sugeridos liquidan el grupo en tres transferencias.',
          },
          { kind: 'h', text: 'Errores y contrato de UI' },
          {
            kind: 'ul',
            items: [
              'Los errores de la API son Problem Details (RFC 7807), para que la UI muestre el motivo del servidor y no un aviso genérico.',
              'Un nombre ya reclamado devuelve un conflicto visible, no un fallo silencioso.',
              'Las peticiones limitadas devuelven 429 con una pista de reintento.',
            ],
          },
        ],
      },
      {
        id: 'architecture',
        title: 'Arquitectura',
        lede: 'Una API desplegable y una SPA, detrás de un único origen. Por qué no microservicios.',
        blocks: [
          {
            kind: 'table',
            head: ['Pieza', 'Tecnología', 'Dónde corre'],
            rows: [
              ['Frontend', 'React 19 · TypeScript · Tailwind CSS', 'Build estático, mismo origen que la API'],
              ['API', 'Java 21 · Spring Boot 3.5', 'Contenedor Docker en el servidor'],
              ['Base de datos', 'PostgreSQL · migraciones Flyway', 'Contenedor, red privada'],
              ['Entrega', 'GitHub Actions · GHCR', 'CI construye, el servidor solo descarga'],
            ],
          },
          { kind: 'h', text: 'Módulos' },
          {
            kind: 'p',
            text: 'Monolito modular con fronteras hexagonales por módulo: auth (cuentas, sesiones, enlace con Google), group (grupos, miembros, invitaciones), expense (gastos, repartos, saldos), settlement (transferencias sugeridas y pagos registrados) y shared (dinero, idempotencia, errores). El dominio no sabe de HTTP ni de JPA.',
          },
          {
            kind: 'code',
            caption: 'El layout de paquetes, tal como está en el repositorio',
            text: `auth/        cuentas, sesiones, enlace con Google
group/       grupos, miembros, invitaciones
expense/     gastos, repartos, saldos
settlement/  transferencias sugeridas, pagos
shared/      dinero, idempotencia, errores`,
          },
          { kind: 'h', text: 'Por qué un monolito' },
          {
            kind: 'p',
            text: 'Repartir un gasto toca el gasto, sus partes y los saldos resultantes. Esas escrituras quieren una sola transacción. Con microservicios haría falta una saga para mantener el invariante de la suma, y una saga es una garantía peor que un commit. El dominio es lo bastante pequeño como para que el monolito no sea un compromiso: es la herramienta correcta.',
          },
          { kind: 'h', text: 'Por qué un solo origen' },
          {
            kind: 'p',
            text: 'La SPA y la API se sirven detrás del mismo reverse proxy. Eso elimina CORS de la ecuación y hace que las cookies HttpOnly y los tokens CSRF se comporten igual en desarrollo y en producción.',
          },
          { kind: 'h', text: 'Runtime' },
          {
            kind: 'ul',
            items: [
              'Virtual threads para atender peticiones.',
              'Flyway es dueño del esquema, incluidos los triggers que garantizan invariantes.',
              'Claves de idempotencia en PostgreSQL con purga programada.',
            ],
          },
        ],
      },
      {
        id: 'money',
        title: 'Dinero e invariantes',
        lede: 'Dónde vive la corrección: en la base de datos, no en la capa de servicio.',
        blocks: [
          {
            kind: 'p',
            text: 'Un reparto es un conjunto de partes que deben sumar el total del gasto. Validarlo en Java es necesario pero no suficiente: un camino de código futuro, un arreglo manual o un endpoint nuevo pueden saltarse el servicio. Por eso la regla también vive en la base de datos.',
          },
          {
            kind: 'code',
            caption: 'La restricción, simplificada: se ejecuta al commit y en UPDATE',
            text: `CREATE CONSTRAINT TRIGGER expense_shares_sum
AFTER INSERT OR UPDATE ON expense_share
DEFERRABLE INITIALLY DEFERRED
FOR EACH ROW
EXECUTE FUNCTION assert_shares_sum();`,
          },
          {
            kind: 'p',
            text: 'Que sea diferible importa: las partes se insertan una a una, así que una comprobación inmediata fallaría a mitad. Que se difiera al commit permite construir el conjunto completo y validar el estado final. Que se ejecute en UPDATE importa todavía más: editar un gasto es exactamente cuando el invariante es más fácil de romper.',
          },
          { kind: 'h', text: 'Quién calcula las partes' },
          {
            kind: 'p',
            text: 'El cliente envía el modo y los participantes, nunca las partes resultantes. El servidor las recalcula, y un lock sobre la fila del grupo serializa la creación, edición y pago de gastos: el perdedor de una edición concurrente recibe 409, no un 500. Eso es lo que mantiene coherente un reparto con el saldo que produce.',
          },
          { kind: 'h', text: 'Céntimos, no floats' },
          {
            kind: 'p',
            text: 'Los importes son céntimos enteros en un long. Sin double ni BigDecimal en el dominio. Los porcentajes llegan como puntos básicos (pesos que suman 10.000) y se convierten a céntimos con una regla de redondeo explícita, asignando el resto de forma determinista para que la suma siga cuadrando.',
          },
          { kind: 'h', text: 'Saldos derivados' },
          {
            kind: 'p',
            text: 'El saldo de un miembro es una consulta sobre gastos y liquidaciones, no un contador guardado. Un contador puede desviarse; uno derivado solo puede estar mal si las filas de origen están mal, y esas las cubre el trigger.',
          },
          { kind: 'h', text: 'Idempotencia' },
          {
            kind: 'p',
            text: 'La creación de gastos y liquidaciones acepta una cabecera Idempotency-Key. La clave se guarda en PostgreSQL con un hash canónico de la petición: misma clave y mismo payload repite la respuesta original (200) en vez de crear un duplicado; misma clave con payload distinto se rechaza con 409. Las claves caducadas se purgan de forma programada.',
          },
          { kind: 'h', text: 'Liquidaciones parciales' },
          {
            kind: 'p',
            text: 'Una liquidación es un pago de un miembro a otro, no un reseteo. Pagar la mitad es un estado normal y el saldo sigue visible hasta que se pague el resto. Eso es lo que hace usable el invariante de suma cero en la vida real.',
          },
        ],
      },
      {
        id: 'security',
        title: 'Seguridad',
        lede: 'Sesiones en cookies, CSRF en escrituras y OAuth2, incluidos los caminos de fallo.',
        blocks: [
          { kind: 'h', text: 'Sesión' },
          {
            kind: 'ul',
            items: [
              'Access token: JWT, HttpOnly, 15 minutos. JavaScript nunca lo lee.',
              'Refresh token: opaco, guardado como SHA-256, 7 días, de un solo uso con rotación.',
              'El logout limpia las cookies en el servidor; la sesión sobrevive a una recarga.',
            ],
          },
          { kind: 'h', text: 'Escrituras' },
          {
            kind: 'p',
            text: 'Cada petición que cambia estado necesita un token CSRF, obtenido de GET /api/v1/auth/csrf — incluido login y registro. La SPA lo pide al arrancar, lo guarda en memoria y lo envía en la cabecera X-XSRF-TOKEN. SameSite en la cookie de sesión es la segunda capa, no la única.',
          },
          { kind: 'h', text: 'Google OAuth2' },
          {
            kind: 'p',
            text: 'El flujo OAuth2 redirige fuera y vuelve a la app; el backend es dueño del callback y de la sesión. Google es el proveedor de identidad, pero la app emite sus propios tokens, y una cuenta local existente solo se enlaza cuando Google informa email_verified=true. Está probado de extremo a extremo, incluido el caso negativo: borrar el access token devuelve 401 aunque la cookie de sesión siga presente.',
          },
          { kind: 'h', text: 'Rate limiting' },
          {
            kind: 'p',
            text: 'Los límites se aplican en dos capas, con respuestas 429 que incluyen una pista de reintento. En desarrollo se puede desactivar con una variable de entorno; los tests lo mantienen cubierto.',
          },
          {
            kind: 'note',
            text: 'El modelo de amenazas XSS/CSRF se escribió antes del código de auth, no después. Las mitigaciones de esta página son las que exigía el modelo.',
          },
        ],
      },
      {
        id: 'quality',
        title: 'Testing y calidad',
        lede: '409 tests y un gate que bloquea merges: qué cubren de verdad.',
        blocks: [
          {
            kind: 'p',
            text: 'La suite no es una pirámide porque toque. Las reglas de dominio son tests unitarios rápidos; persistencia, seguridad e invariantes del dinero corren contra PostgreSQL real; la concurrencia corre contra la misma base con transacciones en paralelo.',
          },
          {
            kind: 'table',
            head: ['Capa', 'Qué cubre', 'Contra qué corre'],
            rows: [
              ['Unidad', 'Reglas de dominio y cálculos de reparto', 'JVM'],
              ['Integración', 'Repositorios, triggers, filtros de seguridad', 'PostgreSQL real'],
              ['Concurrencia', 'Escrituras en paralelo sobre dinero', 'PostgreSQL real'],
              ['Extremo a extremo', 'OAuth2 y los flujos principales', 'API arrancada'],
            ],
          },
          { kind: 'h', text: 'Los casos que importan' },
          {
            kind: 'ul',
            items: [
              'Editar un reparto sigue sumando el total (el trigger corre en UPDATE).',
              'Reintentar una escritura idempotente no crea un segundo gasto.',
              'Borrar el access token devuelve 401 con la cookie de sesión presente.',
              'Escrituras concurrentes sobre el mismo gasto no corrompen las partes.',
            ],
          },
          { kind: 'h', text: 'El gate' },
          {
            kind: 'p',
            text: 'CI exige 90% de instrucciones y 80% de ramas. Por debajo, el merge se bloquea. El número no es un objetivo que maquillar; es un suelo que ha pillado ramas sin probar más de una vez.',
          },
        ],
      },
      {
        id: 'operations',
        title: 'Operación',
        lede: 'De commit a producción sin compilar en el servidor.',
        blocks: [
          {
            kind: 'p',
            text: 'Cada despliegue empieza en CI: tests, gate de cobertura, build de imagen y publicación en GHCR con el digest fijado. Producción ejecuta ese digest exacto. No hay compilador ni caché de build en el servidor, así que el "funciona en mi máquina" no puede colarse en un despliegue.',
          },
          {
            kind: 'code',
            caption: 'Pipeline, simplificado',
            text: `push → tests → gate de cobertura → build de imagen
     → push a GHCR (por digest)
     → el servidor descarga ese digest → reinicio`,
          },
          { kind: 'h', text: 'Red' },
          {
            kind: 'p',
            text: 'La app se expone por un Cloudflare Tunnel. No hay puertos de entrada abiertos en el servidor y el origen solo hace conexiones salientes. TLS termina en el borde.',
          },
          { kind: 'h', text: 'Copias de seguridad' },
          {
            kind: 'ul',
            items: [
              'Copias diarias, cifradas y almacenadas fuera del servidor.',
              'Restauraciones verificadas con pg_restore, no supuestas.',
              'Una copia que nunca se ha restaurado no es una copia.',
            ],
          },
          { kind: 'h', text: 'Mantenimiento' },
          {
            kind: 'p',
            text: 'Las claves de idempotencia caducadas se purgan con un job programado. La tabla tiene ventana de retención y la purga es parte normal del despliegue, no una tarea manual.',
          },
        ],
      },
      {
        id: 'roadmap',
        title: 'Roadmap',
        lede: 'Diseñado pero no desplegado. Nada de esta página está en producción.',
        blocks: [
          {
            kind: 'note',
            text: 'Esta sección existe para que el alcance quede explícito. Todo lo de abajo está marcado como próximamente porque no está en producción, y nada de aquí debe leerse como una funcionalidad que puedas probar hoy. Parte del trabajo de dominio ya existe — el cálculo de repartos, la escritura idempotente y el modelo de invitaciones — pero la funcionalidad expuesta no.',
          },
          {
            kind: 'cards',
            items: [
              {
                title: 'Asistente de IA para tickets',
                status: 'soon',
                body: 'Hacer una foto al ticket o escribir "pizza 32,50 a medias con Ana y Luis" y obtener un borrador: comercio, fecha, total, pagador y reparto. Structured output contra un esquema, guardarraíles de importes y miembros, y un set de evals antes de activarlo en grupos reales.',
              },
              {
                title: 'Pagos con PayPal',
                status: 'soon',
                body: "Desde un pago sugerido, 'Pagar con PayPal' redirige al checkout de PayPal. Al volver, la app verifica la captura y registra la liquidación con su id de transacción, así una recarga nunca la duplica.",
              },
              {
                title: 'Notificaciones por email',
                status: 'soon',
                body: 'Tabla de outbox y relay, más un recordatorio semanal de saldos abiertos. Mailpit en local y un proveedor transaccional en producción, con gestión de bajas.',
              },
            ],
          },
          { kind: 'h', text: 'Cómo está acotado el asistente de IA' },
          {
            kind: 'ul',
            items: [
              'El modelo nunca escribe en la base de datos; devuelve un borrador que el usuario confirma.',
              'Un ticket es una imagen: el asistente lee comercio, fecha y total, y propone el reparto. Todos los campos siguen siendo editables.',
              'Importes e ids de miembros se validan con las mismas reglas que un gasto manual.',
              'Un set de evals con tickets y frases reales mide la extracción antes de activar la función.',
              'Si el modelo duda, la UI pregunta en vez de adivinar.',
            ],
          },
          { kind: 'h', text: 'Cómo está acotado PayPal' },
          {
            kind: 'ul',
            items: [
              'PayPal gestiona tarjetas y monederos; la app nunca ve ni guarda datos de pago.',
              'La liquidación se registra solo tras una captura verificada (o webhook), no cuando el usuario sale de la app.',
              'El id de transacción de PayPal se guarda y actúa como clave de idempotencia: un callback duplicado es un replay, no un segundo pago.',
              'Solo EUR por ahora, coherente con el modelo de una sola moneda.',
              'Devoluciones y disputas quedan fuera de la primera versión.',
            ],
          },
          { kind: 'h', text: 'Por qué todavía no' },
          {
            kind: 'p',
            text: 'Un reparto mal hecho o un pago registrado dos veces es peor que una funcionalidad que falta. Primero tenían que estar sólidos los invariantes, el flujo de liquidación y la escritura idempotente; esto son capas encima, no sustitutos.',
          },
        ],
      },
    ],
  },
}
