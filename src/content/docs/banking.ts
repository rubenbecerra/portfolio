import type { Localized } from '../../i18n/types'
import type { ProjectDoc } from './types'

export const bankingDoc: Localized<ProjectDoc> = {
  en: {
    lede: 'A core banking REST API — customers, accounts, deposits, withdrawals, transfers and transaction history — built to keep money correct under concurrency.',
    glance: [
      { label: 'Domain', value: 'Accounts · transfers · double-entry ledger · reconciliation' },
      { label: 'Backend', value: 'Java 21 · Spring Boot · PostgreSQL · Redis' },
      { label: 'Security', value: 'JWT in HttpOnly cookies · BCrypt · RBAC' },
      { label: 'Delivery', value: 'Docker · GitHub Actions · GHCR' },
      { label: 'Testing', value: 'Testcontainers · concurrency tests' },
    ],
    pages: [
      {
        id: 'overview',
        title: 'Overview',
        lede: 'The money lifecycle, the architecture behind it, and the limits I chose to declare.',
        blocks: [
          {
            kind: 'p',
            text: 'Banking API models the part of a bank that is easy to get wrong: moving money between accounts without losing it, duplicating it or leaving the ledger and the balance disagreeing. It exposes 24 REST endpoints for customers, accounts, deposits, withdrawals, transfers and transaction history.',
          },
          {
            kind: 'p',
            text: 'It is the project where I learned to separate the ledger from the balance: the ledger is the record, the balance is a derived view.',
          },
          { kind: 'h', text: 'Features' },
          {
            kind: 'ul',
            items: [
              '24 REST endpoints covering customers, accounts and the full money lifecycle.',
              'Double-entry ledger with an EXTERNAL account for money entering or leaving the system.',
              'Transactional outbox and relay for domain events.',
              'Idempotent writes and cache-aside reads.',
              'Bean Validation on every input and RFC 7807 errors.',
            ],
          },
          { kind: 'h', text: 'Architecture' },
          {
            kind: 'p',
            text: 'Clean / hexagonal architecture: domain, application and adapters. The domain does not know about HTTP or JPA, which keeps the money rules testable without Spring. PostgreSQL holds the ledger, idempotency keys and outbox; Flyway owns the schema. Redis backs caching.',
          },
          {
            kind: 'ul',
            items: [
              'Outbox relay with a lease, so only one worker publishes each event.',
              'Nightly reconciliation job that compares ledger and balances.',
              'Images published to GHCR from CI.',
            ],
          },
          { kind: 'h', text: 'Money and concurrency' },
          {
            kind: 'p',
            text: 'A transfer locks both accounts in IBAN order inside a single transaction. Consistent ordering is what prevents deadlocks when two transfers run in opposite directions, and the lock is what prevents lost updates.',
          },
          {
            kind: 'ul',
            items: [
              'Parallel transfers covered by concurrency tests.',
              'Database-backed idempotency scoped per user and operation, committed with the ledger write.',
              'Cache-aside reads fall back to PostgreSQL when Redis is unavailable.',
            ],
          },
          { kind: 'h', text: 'Security' },
          {
            kind: 'p',
            text: 'Stateless JWT in HttpOnly and SameSite=Strict cookies, so JavaScript never touches the token. Passwords are hashed with BCrypt and authorisation is role-based.',
          },
          {
            kind: 'ul',
            items: [
              'Custom security filter with explicit rules per endpoint.',
              'Documented XSS/CSRF threat model before writing the auth code.',
              'Input validation on every request body and path variable.',
            ],
          },
          { kind: 'h', text: 'Testing' },
          {
            kind: 'p',
            text: 'Integration tests run against real PostgreSQL and Redis through Testcontainers. A CI coverage gate blocks merges and every push publishes a Docker image to GHCR.',
          },
          { kind: 'h', text: 'Known limits' },
          {
            kind: 'note',
            text: 'Declared on purpose: a system that hides its limits is harder to trust.',
          },
          {
            kind: 'ul',
            items: [
              'The idempotency window is 24 hours; after that, the same key can execute again.',
              'Event delivery is at-least-once, so consumers deduplicate by event id.',
              'Reconciliation runs nightly and only reports; it does not correct discrepancies.',
              'The outbox purge is a single DELETE — fine at this volume, not for millions of rows.',
            ],
          },
        ],
      },
    ],
  },
  es: {
    lede: 'API REST bancaria — clientes, cuentas, ingresos, retiradas, transferencias e historial — construida para que el dinero siga cuadrando bajo concurrencia.',
    glance: [
      { label: 'Dominio', value: 'Cuentas · transferencias · ledger de doble entrada · conciliación' },
      { label: 'Backend', value: 'Java 21 · Spring Boot · PostgreSQL · Redis' },
      { label: 'Seguridad', value: 'JWT en cookies HttpOnly · BCrypt · RBAC' },
      { label: 'Entrega', value: 'Docker · GitHub Actions · GHCR' },
      { label: 'Testing', value: 'Testcontainers · pruebas de concurrencia' },
    ],
    pages: [
      {
        id: 'overview',
        title: 'Resumen',
        lede: 'El ciclo del dinero, la arquitectura detrás y los límites que decidí declarar.',
        blocks: [
          {
            kind: 'p',
            text: 'Banking API modela la parte del banco que es fácil hacer mal: mover dinero entre cuentas sin perderlo, duplicarlo ni dejar el ledger y el saldo en desacuerdo. Expone 24 endpoints REST para clientes, cuentas, ingresos, retiradas, transferencias e historial.',
          },
          {
            kind: 'p',
            text: 'Es el proyecto donde aprendí a separar el ledger del saldo: el ledger es el registro, el saldo es una vista derivada.',
          },
          { kind: 'h', text: 'Funcionalidad' },
          {
            kind: 'ul',
            items: [
              '24 endpoints REST para clientes, cuentas y todo el ciclo del dinero.',
              'Ledger de doble entrada con una cuenta EXTERNAL para el dinero que entra o sale del sistema.',
              'Outbox transaccional y relay para eventos de dominio.',
              'Escrituras idempotentes y lecturas cache-aside.',
              'Bean Validation en cada entrada y errores RFC 7807.',
            ],
          },
          { kind: 'h', text: 'Arquitectura' },
          {
            kind: 'p',
            text: 'Arquitectura Clean / hexagonal: dominio, aplicación y adaptadores. El dominio no sabe de HTTP ni de JPA, así las reglas del dinero se pueden probar sin Spring. PostgreSQL guarda el ledger, las claves de idempotencia y la outbox; Flyway es dueño del esquema. Redis sostiene la caché.',
          },
          {
            kind: 'ul',
            items: [
              'Relay de outbox con lease, para que solo un worker publique cada evento.',
              'Job de conciliación nocturno que compara ledger y saldos.',
              'Imágenes publicadas en GHCR desde CI.',
            ],
          },
          { kind: 'h', text: 'Dinero y concurrencia' },
          {
            kind: 'p',
            text: 'Una transferencia bloquea las dos cuentas en orden de IBAN dentro de una sola transacción. El orden consistente evita deadlocks cuando dos transferencias van en direcciones opuestas, y el bloqueo evita lost updates.',
          },
          {
            kind: 'ul',
            items: [
              'Transferencias en paralelo cubiertas por pruebas de concurrencia.',
              'Idempotencia en base de datos por usuario y operación, en la misma transacción que el movimiento.',
              'Las lecturas cache-aside vuelven a PostgreSQL si Redis no está disponible.',
            ],
          },
          { kind: 'h', text: 'Seguridad' },
          {
            kind: 'p',
            text: 'JWT stateless en cookies HttpOnly y SameSite=Strict, así JavaScript nunca toca el token. Las contraseñas se hashean con BCrypt y la autorización es por roles.',
          },
          {
            kind: 'ul',
            items: [
              'Filtro de seguridad propio con reglas explícitas por endpoint.',
              'Modelo de amenazas XSS/CSRF documentado antes de escribir el código de auth.',
              'Validación de cada body y cada path variable.',
            ],
          },
          { kind: 'h', text: 'Testing' },
          {
            kind: 'p',
            text: 'Los tests de integración corren contra PostgreSQL y Redis reales con Testcontainers. Un gate de cobertura en CI bloquea merges y cada push publica una imagen Docker en GHCR.',
          },
          { kind: 'h', text: 'Límites conocidos' },
          {
            kind: 'note',
            text: 'Declarados a propósito: un sistema que esconde sus límites es más difícil de confiar.',
          },
          {
            kind: 'ul',
            items: [
              'La ventana de idempotencia es de 24 horas; después, la misma clave puede ejecutarse otra vez.',
              'La entrega de eventos es at-least-once, así que los consumidores deduplican por id de evento.',
              'La conciliación corre de noche y solo reporta; no corrige discrepancias.',
              'La purga del outbox es un único DELETE: vale para este volumen, no para millones de filas.',
            ],
          },
        ],
      },
    ],
  },
}
