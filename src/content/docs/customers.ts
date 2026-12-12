import type { Localized } from '../../i18n/types'
import type { ProjectDoc } from './types'

export const customersDoc: Localized<ProjectDoc> = {
  en: {
    lede: 'Identity and access management for the other services: registration, login, refresh-token rotation and role-based access control.',
    glance: [
      { label: 'Domain', value: 'Identity · sessions · roles' },
      { label: 'Backend', value: 'Java 21 · Spring Boot · PostgreSQL · Redis' },
      { label: 'Auth', value: 'JWT · BCrypt · rotating refresh tokens · RBAC' },
      { label: 'Delivery', value: 'Docker Compose · GitHub Actions' },
      { label: 'Data', value: 'Flyway migrations · caching · pagination' },
      { label: 'Testing', value: 'Testcontainers · JaCoCo 80% gate' },
    ],
    pages: [
      {
        id: 'overview',
        title: 'Overview',
        lede: 'A small service with one job: make identity boring for every other service.',
        blocks: [
          {
            kind: 'p',
            text: 'Customers API owns the identity of the platform: registration, login, sessions and roles, so the other services can trust a token instead of reimplementing authentication.',
          },
          {
            kind: 'p',
            text: 'It was built as a separate service on purpose: auth changes for reasons that have nothing to do with banking or expenses, and keeping it isolated makes those changes safer.',
          },
          { kind: 'h', text: 'Features' },
          {
            kind: 'ul',
            items: [
              'Registration and login with hashed credentials.',
              'Refresh-token rotation backed by Redis.',
              'Role-based access control for downstream endpoints.',
              'Pagination and filtering on customer listings.',
              'Flyway migrations and Docker Compose for the whole stack.',
            ],
          },
          { kind: 'h', text: 'Architecture' },
          {
            kind: 'p',
            text: 'Short-lived signed access tokens plus stateful refresh tokens in Redis. That combination allows a session to be revoked immediately without querying the database on every request. The schema is versioned with Flyway and reads use a cache layer with a database fallback.',
          },
          { kind: 'h', text: 'Security' },
          {
            kind: 'ul',
            items: [
              'BCrypt for password storage.',
              'Refresh-token rotation invalidates the previous token on every use.',
              'Short-lived access tokens signed by the service.',
              'Access tokens are delivered in HttpOnly cookies, not localStorage.',
              'Roles checked at the endpoint, not only hidden in the UI.',
            ],
          },
          { kind: 'h', text: 'Delivery and testing' },
          {
            kind: 'p',
            text: 'The service ships through GitHub Actions with tests on every push, and runs locally with Docker Compose so integration tests use a real PostgreSQL and Redis.',
          },
        ],
      },
    ],
  },
  es: {
    lede: 'Gestión de identidad y acceso para los demás servicios: registro, login, rotación de refresh tokens y control de acceso por roles.',
    glance: [
      { label: 'Dominio', value: 'Identidad · sesiones · roles' },
      { label: 'Backend', value: 'Java 21 · Spring Boot · PostgreSQL · Redis' },
      { label: 'Auth', value: 'JWT · BCrypt · refresh tokens rotativos · RBAC' },
      { label: 'Entrega', value: 'Docker Compose · GitHub Actions' },
      { label: 'Datos', value: 'Migraciones Flyway · caché · paginación' },
      { label: 'Testing', value: 'Testcontainers · gate JaCoCo 80%' },
    ],
    pages: [
      {
        id: 'overview',
        title: 'Resumen',
        lede: 'Un servicio pequeño con un solo trabajo: hacer que la identidad sea aburrida para los demás.',
        blocks: [
          {
            kind: 'p',
            text: 'Customers API es dueño de la identidad de la plataforma: registro, login, sesiones y roles, para que los demás servicios confíen en un token en vez de reimplementar la autenticación.',
          },
          {
            kind: 'p',
            text: 'Se construyó como servicio aparte a propósito: la auth cambia por motivos que no tienen nada que ver con banca o gastos, y aislarla hace esos cambios más seguros.',
          },
          { kind: 'h', text: 'Funcionalidad' },
          {
            kind: 'ul',
            items: [
              'Registro y login con credenciales hasheadas.',
              'Rotación de refresh tokens apoyada en Redis.',
              'Control de acceso por roles para los endpoints de los demás servicios.',
              'Paginación y filtrado en los listados de clientes.',
              'Migraciones Flyway y Docker Compose para todo el stack.',
            ],
          },
          { kind: 'h', text: 'Arquitectura' },
          {
            kind: 'p',
            text: 'Access tokens firmados de vida corta más refresh tokens con estado en Redis. Esa combinación permite revocar una sesión de inmediato sin consultar la base de datos en cada petición. El esquema se versiona con Flyway y las lecturas usan una capa de caché con vuelta a la base de datos.',
          },
          { kind: 'h', text: 'Seguridad' },
          {
            kind: 'ul',
            items: [
              'BCrypt para almacenar contraseñas.',
              'La rotación de refresh tokens invalida el anterior en cada uso.',
              'Access tokens de vida corta firmados por el servicio.',
              'Los access tokens viajan en cookies HttpOnly, no en localStorage.',
              'Los roles se comprueban en el endpoint, no solo se ocultan en la UI.',
            ],
          },
          { kind: 'h', text: 'Entrega y testing' },
          {
            kind: 'p',
            text: 'El servicio se despliega con GitHub Actions y tests en cada push, y corre en local con Docker Compose para que los tests de integración usen PostgreSQL y Redis reales.',
          },
        ],
      },
    ],
  },
}
