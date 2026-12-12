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
          'Production expense-splitting app with a line-level AI receipt assistant: 354 eval cases, 100 real receipts, deterministic money invariants, PayPal.Me partial settlements, transactional email outbox and CI/CD.',
        highlights: [
          'AI receipt assistant for text, photos and line-level instructions: 354 eval cases, 100 real receipts, deterministic splits and ~$0.0011 per case.',
          'Money invariants enforced by a deferred database trigger, a group row lock and PostgreSQL idempotency, so concurrent edits and retries cannot corrupt balances.',
          '1,092 tests with a CI coverage gate at 90% instruction / 80% branch, including Testcontainers, concurrency and OAuth2 end-to-end.',
          'PayPal.Me partial payments with debtor-only actions, confirmation on return and idempotent settlement creation.',
          'Google OAuth2 and local accounts with HttpOnly cookies, CSRF, rate limiting and tested negative paths.',
          'Transactional outbox for email notifications with retries and dedupe, encrypted off-site backups with a verified pg_restore, and CI/CD behind a Cloudflare Tunnel.',
        ],
      },
      es: {
        summary:
          'Aplicación en producción para repartir gastos con un asistente de IA que reparte líneas de tickets: 354 casos de eval, 100 tickets reales, invariantes del dinero deterministas, pagos parciales con PayPal.Me, outbox de email y CI/CD.',
        highlights: [
          'Asistente de IA para texto, fotos e instrucciones por líneas: 354 casos de eval, 100 tickets reales, reparto determinista y ~0,0011 USD por caso.',
          'Invariantes del dinero con trigger diferido, lock de fila de grupo e idempotencia en PostgreSQL, para que ediciones concurrentes y reintentos no corrompan los saldos.',
          '1.092 tests con gate de cobertura en CI de 90% instrucciones / 80% ramas, incluidos Testcontainers, concurrencia y OAuth2 de extremo a extremo.',
          'Pagos parciales con PayPal.Me, acciones solo para el deudor, confirmación al volver y creación idempotente de la liquidación.',
          'Google OAuth2 y cuentas locales con cookies HttpOnly, CSRF, rate limiting y casos negativos probados.',
          'Outbox transaccional para emails con reintentos y dedupe, copias cifradas fuera del servidor con restauración verificada y CI/CD detrás de un Cloudflare Tunnel.',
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
