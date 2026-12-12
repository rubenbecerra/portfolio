import type { Localized } from '../i18n/types'

export type ProjectStatus = 'live' | 'open-source' | 'private'

export type ProjectCopy = {
  summary: string
  highlights: string[]
}

export type Project = {
  slug: string
  title: string
  year: string
  status: ProjectStatus
  tags: string[]
  links: { label: string; href: string }[]
  copy: Localized<ProjectCopy>
}

export const projects: Project[] = [
  {
    slug: 'dontbemean',
    title: 'dontbemean.app',
    year: '2026',
    status: 'live',
    tags: ['Java 21', 'Spring Boot 3.5', 'React', 'PostgreSQL', 'OAuth2', 'Docker', 'AI', 'PayPal'],
    links: [{ label: 'Live', href: 'https://dontbemean.app' }],
    copy: {
      en: {
        summary:
          'Full-stack app for splitting shared expenses, with a line-level AI receipt assistant and PayPal.Me settlement links: groups, members, invitations, expenses, balances and partial settlements. Live in production behind a Cloudflare Tunnel, deployed from CI.',
        highlights: [
          '1,092 tests and a CI coverage gate at 90% instruction / 80% branch.',
          'Splits (equal, exact, percentage) are validated by a deferred database trigger, so shares always sum to the total.',
          'Idempotency keys persisted in PostgreSQL, with a scheduled purge job, so a retry never duplicates an expense.',
          'AI assistant for text, receipt photos and line-level instructions: editable drafts, deterministic splits, provider error mapping, separate quotas and no image persistence.',
          '354 AI eval cases (100 real receipts, 100 text, 12 assignment, 118 image+text instructions), 100% pass with a 3.8 fallback and ~$0.0011 per case.',
          'PayPal.Me links with partial payments, debtor-only actions, confirmation on return and idempotent settlement creation.',
          'Google OAuth2 tested end to end, including the negative path: deleting the access token returns 401 even with the session cookie present.',
          'Daily encrypted off-site backups with a pg_restore-verified restore.',
          'Email notifications backed by a transactional outbox: payment received, weekly digest, payment reminders and invitations, with per-user preferences.',
        ],
      },
      es: {
        summary:
          'Aplicación full-stack para repartir gastos compartidos, con un asistente de IA que reparte líneas de tickets y enlaces de liquidación PayPal.Me: grupos, miembros, invitaciones, gastos, saldos y liquidaciones parciales. En producción detrás de un Cloudflare Tunnel y desplegada desde CI.',
        highlights: [
          '1.092 tests y un gate de cobertura en CI de 90% instrucciones / 80% ramas.',
          'Los repartos (iguales, exactos, porcentaje) se validan con un trigger diferido en base de datos, así las partes siempre suman el total.',
          'Claves de idempotencia persistidas en PostgreSQL, con purga programada, para que un reintento nunca duplique un gasto.',
          'Asistente de IA para texto, fotos de tickets e instrucciones por líneas: borradores editables, reparto determinista, mapeo de errores del proveedor, cuotas separadas y sin persistir imágenes.',
          '354 casos de eval de IA (100 tickets reales, 100 de texto, 12 de asignación, 118 instrucciones imagen+texto), 100% con fallback 3.8 y ~0,0011 USD por caso.',
          'Enlaces PayPal.Me con pagos parciales, acciones solo para el deudor, confirmación al volver y creación idempotente de la liquidación.',
          'OAuth2 de Google probado de extremo a extremo, incluido el caso negativo: borrar el access token devuelve 401 aunque la cookie de sesión siga ahí.',
          'Copias de seguridad diarias, cifradas y fuera del servidor, con restauración verificada con pg_restore.',
          'Notificaciones por email con outbox transaccional: pago recibido, resumen semanal, recordatorios de pago e invitaciones, con preferencias por usuario.',
        ],
      },
    },
  },
  {
    slug: 'banking-api',
    title: 'Banking API',
    year: '2026',
    status: 'open-source',
    tags: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Redis', 'JWT'],
    links: [{ label: 'GitHub', href: 'https://github.com/rubenbecerra/banking-api' }],
    copy: {
      en: {
        summary:
          'Core banking REST API: customers, accounts, deposits, withdrawals, transfers and transaction history, with Clean Architecture and pessimistic locking around money movements.',
        highlights: [
          '24 REST endpoints with Bean Validation and a documented XSS/CSRF threat model.',
          'Stateless JWT in HttpOnly/SameSite=Strict cookies, BCrypt, RBAC and a custom security filter.',
          'Database-backed idempotency committed with the ledger write, plus cache-aside reads that fall back to PostgreSQL.',
          'Concurrent transfers tested with pessimistic locking in IBAN order to prevent deadlocks and lost updates.',
        ],
      },
      es: {
        summary:
          'API REST bancaria: clientes, cuentas, ingresos, retiradas, transferencias e historial, con Clean Architecture y bloqueo pesimista alrededor de los movimientos de dinero.',
        highlights: [
          '24 endpoints REST con Bean Validation y un modelo de amenazas XSS/CSRF documentado.',
          'JWT stateless en cookies HttpOnly/SameSite=Strict, BCrypt, RBAC y filtro de seguridad propio.',
          'Idempotencia en base de datos en la misma transacción que el movimiento, y lecturas cache-aside con vuelta a PostgreSQL.',
          'Transferencias concurrentes probadas con bloqueo pesimista en orden de IBAN para evitar deadlocks y lost updates.',
        ],
      },
    },
  },
  {
    slug: 'customers-api',
    title: 'Customers API',
    year: '2026',
    status: 'open-source',
    tags: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Redis', 'Flyway'],
    links: [{ label: 'GitHub', href: 'https://github.com/rubenbecerra/customers-api' }],
    copy: {
      en: {
        summary:
          'Identity and access management service: registration, login, refresh-token rotation and RBAC with JWT, BCrypt and Redis-backed refresh tokens.',
        highlights: [
          'Registration, login, refresh-token rotation and role-based access control.',
          'Flyway migrations, caching, pagination, Docker Compose and a GitHub Actions CI pipeline.',
        ],
      },
      es: {
        summary:
          'Servicio de identidad y acceso: registro, login, rotación de refresh tokens y RBAC con JWT, BCrypt y refresh tokens en Redis.',
        highlights: [
          'Registro, login, rotación de refresh tokens y control de acceso por roles.',
          'Migraciones Flyway, caché, paginación, Docker Compose y CI con GitHub Actions.',
        ],
      },
    },
  },
]
