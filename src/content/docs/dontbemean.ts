import type { Localized } from '../../i18n/types'
import type { ProjectDoc } from './types'

export const dontbemeanDoc: Localized<ProjectDoc> = {
  en: {
    lede: 'A full-stack app for splitting shared expenses with friends: groups, invitations, expenses, balances, an AI receipt assistant and PayPal.Me settlement links. Live in production with ~10 real users behind a Cloudflare Tunnel, deployed from CI, with the money invariants enforced by PostgreSQL.',
    glance: [
      { label: 'Product', value: 'Shared expenses · AI assistant · PayPal.Me' },
      { label: 'Backend', value: 'Java 21 · Spring Boot 3.5 · PostgreSQL · Flyway' },
      { label: 'Frontend', value: 'React 19 · TypeScript · Tailwind CSS' },
      { label: 'Auth', value: 'JWT in HttpOnly cookies · Google OAuth2 · CSRF' },
      { label: 'AI', value: 'Gemini in production · 354 eval cases · Ollama/Groq' },
      { label: 'Payments', value: 'PayPal.Me links · partial payments' },
      { label: 'Notifications', value: 'Outbox + Brevo/Mailpit + weekly digest' },
      { label: 'Delivery', value: 'Docker · GitHub Actions · Cloudflare Tunnel' },
      { label: 'Quality', value: '1,092 tests · 90% instruction / 80% branch gate' },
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
              'The app itself, in production at dontbemean.app with ~10 real users, served from a single origin.',
              'Local accounts and Google sign-in sharing the same session model.',
              'Groups and members, claimed once through the group invite link.',
              'Expenses with equal, exact and percentage splits.',
              'Derived balances and partial settlements.',
              'AI assistant for text, receipt photos and line-level instructions, with human-reviewed drafts, deterministic splits and provider quotas.',
              'PayPal.Me settlement links with partial payments and confirmation on return.',
              'Email notifications: payment received, weekly digest, payment reminders and group invitations, with per-user preferences.',
            ],
          },
          { kind: 'h', text: 'Architecture at a glance' },
          {
            kind: 'p',
            text: 'A single-origin deployment: Cloudflare fronts the domain, Caddy serves the React build and proxies /api to the Spring Boot API. PostgreSQL is the source of truth; Gemini and SMTP are external adapters.',
          },
          {
            kind: 'code',
            text: `Browser
  │ HTTPS
  ▼
Cloudflare edge + Tunnel
  │
  ▼
Caddy (web container)
  ├── /        → React build
  └── /api/*   → Spring Boot API
                     ├── PostgreSQL 16
                     ├── SMTP (Brevo / Mailpit)
                     └── Gemini API`,
            caption: 'Production topology: one origin, one tunnel, no public API port.',
          },
          { kind: 'h', text: 'Modular monolith' },
          {
            kind: 'p',
            text: 'The API is a modular monolith, not a set of microservices. Each module owns its use cases and adapters; the domain does not know about HTTP, JPA, Redis or Gemini.',
          },
          {
            kind: 'code',
            text: `REST controllers
      │
      ▼
application services
      │
      ▼
domain + ports
      ▲
      │
adapters: JPA · Redis · Gemini · SMTP`,
            caption: 'Hexagonal boundaries: the dependency arrow points inward.',
          },
          {
            kind: 'code',
            text: `auth/          accounts, sessions, Google OAuth2, CSRF
group/         groups, members, invitations
expense/       expenses, splits, balances
settlement/    suggested transfers, partial payments
ai/            text, receipt parsing, line assignment
notification/  outbox relay, digest, reminders
shared/        money, idempotency, rate limiting, errors`,
            caption: 'Modules in the API.',
          },
          {
            kind: 'p',
            text: 'The point of the monolith is the transaction boundary: expense, shares and outbox event commit together. A microservice split would need a saga and a weaker invariant.',
          },
          { kind: 'h', text: 'Money write path' },
          {
            kind: 'code',
            text: `POST /expenses
  → validate request
  → lock group row
  → recalculate shares
  → insert expense + shares
  → deferred trigger: sum(shares) = amount
  → commit
  → outbox event`,
            caption: 'The client sends the mode and participants, never the shares.',
          },
          { kind: 'h', text: 'Delivery pipeline' },
          {
            kind: 'code',
            text: `git push
  → GitHub Actions
  → mvn verify: 1,092 tests + coverage gate
  → build api + web images
  → GHCR
  → Cloudflare Tunnel
  → production`,
            caption: 'Every push goes through the same gate; images are digest-pinned.',
          },
          { kind: 'h', text: 'What is not live yet' },
          {
            kind: 'ul',
            items: [
              'In-app and push notifications. Email is the only notification channel today.',
            ],
          },
          { kind: 'h', text: 'Known limits' },
          {
            kind: 'ul',
            items: [
              'Single currency: EUR. No exchange rates.',
              'Notifications are email-only: no push, no in-app feed and no bounce or complaint webhooks yet.',
              'No upper bound on amountCents yet; a sane maximum is on the hardening list.',
              'PayPal.Me is a payment link plus human confirmation. The app does not capture or verify the payment, store a PayPal transaction id, or handle webhooks, refunds or disputes. The payer can edit the amount inside PayPal.',
              'The receipt assistant reads merchant, total and line items, assigns lines to members and computes the split from those assignments. No PDF, HEIC or multi-photo input.',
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
        id: 'ai',
        title: 'AI assistant',
        lede: 'A line-level receipt assistant built as a deterministic pipeline around a provider-agnostic LLM: text, photos, combined input, evals and measured cost.',
        blocks: [
          {
            kind: 'p',
            text: 'The assistant is a floating entry point in the group screen. It accepts a sentence such as "dinner 40, I paid", a receipt photo, or both. It opens the normal expense form with a proposal. The proposal is always a draft: the person reviews it, edits any field and confirms the save.',
          },
          { kind: 'h', text: 'What it does' },
          {
            kind: 'table',
            head: ['Input', 'What the assistant returns', 'What remains manual'],
            rows: [
              ['Text', 'Description, amount, payer, participants, split mode and shares', 'Review and save'],
              ['Receipt photo', 'Merchant, total, line items, adjustments, confidence and warnings', 'Review, amounts and save'],
              ['Photo + text', 'Parsed receipt plus line assignments: who shares each line, payer and participants', 'Review, edit lines and confirm'],
            ],
          },
          { kind: 'h', text: 'Design principles' },
          {
            kind: 'ul',
            items: [
              'The model proposes; the server decides. It never writes to the database: it returns structured JSON that the server validates and normalizes.',
              'Structured output plus deterministic repair. JSON schema, sanitizer, line renumbering, adjustment reconciliation and explicit rules for EXACT/PERCENT splits.',
              'Provider-agnostic ports. Gemini, Groq and Ollama sit behind the same parser interfaces, so changing provider is configuration, not a rewrite.',
              'Privacy by default. Receipt images are processed in memory and never persisted; only the structured draft is stored.',
              'Cost and reliability are part of the design: separate quotas, max output tokens, 503/429 retries and a fallback model for suspicious totals.',
            ],
          },
          { kind: 'h', text: 'Pipeline' },
          {
            kind: 'code',
            text: `photo  -> ReceiptParser -> ReceiptNormalizer -> ReceiptAssignmentParser -> ReceiptSplitCalculator -> DraftExpenseValidator -> draft
text   -> AssistantTurnParser -> DraftExpenseValidator -> draft`,
            caption: 'The same parsers are used by the API and by the eval harness.',
          },
          { kind: 'h', text: 'Architecture' },
          {
            kind: 'p',
            text: 'The AI is a hexagonal slice inside the modular monolith. The application layer owns the flow; the domain validates; the infrastructure adapts to each provider. No controller, JPA entity or prompt leaks into the domain.',
          },
          {
            kind: 'code',
            text: `ai/
  application/        AssistantTurnService, ReceiptNormalizer, DraftExpenseValidator
  assistant/
    application/      AssistantTurnParser, ReceiptAssignmentParser   (ports)
    infrastructure/   LangChain4jAssistantTurnParser, LangChain4jReceiptAssignmentParser
  infrastructure/
    vision/           GeminiVisionReceiptParser, GroqVisionReceiptParser, OllamaVisionReceiptParser
  usage/              quotas, token and cost accounting`,
            caption: 'Ports and adapters for text and vision; quotas and cost live in their own slice.',
          },
          {
            kind: 'p',
            text: 'The same design makes the evals honest: the harness instantiates the production parsers, not a parallel implementation. A test double can record raw responses, but the parsing and validation path is the real one.',
          },
          { kind: 'h', text: 'Capabilities' },
          {
            kind: 'ul',
            items: [
              'Text: description, amount, payer, participants, split mode and shares, including multi-turn corrections.',
              'Photo: merchant, total, line items, adjustments (discounts, returns, tips), confidence and warnings.',
              'Photo + text: each line is assigned to members; the server computes the split from those assignments.',
              'Removal: a line the user deletes goes to unassignedLineIds instead of being silently shared; the draft asks for clarification.',
              'Multi-turn corrections: change amount, payer, participants or split mode while preserving the rest of the draft.',
              'Deterministic rules: participants derive from shares in EXACT/PERCENT; split-only corrections preserve current participants; removal has a description-token override.',
            ],
          },
          { kind: 'h', text: 'Guardrails' },
          {
            kind: 'table',
            head: ['Risk', 'Control'],
            rows: [
              ['Model writes to the database', 'It never does: structured output, server validation and a draft the person confirms'],
              ['Invalid or truncated JSON', 'JSON schema, sanitizer, line renumbering and one retry'],
              ['Wrong receipt total', 'Adjustments, line reconciliation, warnings and a 3.8 fallback for suspicious totals'],
              ['Invented member or line ids', 'Roster and receipt-line validation before the draft is saved'],
              ['Image privacy', 'In-memory processing; images are not persisted'],
              ['Cost runaway', 'Per-feature daily quotas, max output tokens and token/cost accounting'],
              ['Provider outage or rate limit', 'Stable error mapping, 503/429 retries and provider-agnostic adapters'],
            ],
          },
          { kind: 'h', text: 'Providers' },
          {
            kind: 'ul',
            items: [
              'Production text and vision run on Gemini 3.5 Flash-Lite, with Gemini 3.8 Flash as a fallback for suspicious totals.',
              'Local development can use Ollama with qwen2.5:7b for text and qwen3-vl:8b for vision.',
              'The eval harness is provider-agnostic; the documented campaign uses the same Gemini 3.5 Flash-Lite. Groq remains supported for provider comparisons.',
              'Text and vision have separate daily quotas, so exhausting one does not block the other.',
              'Receipt images are processed in memory and are not persisted.',
            ],
          },
          { kind: 'h', text: 'AI evals' },
          {
            kind: 'p',
            text: 'The AI is evaluated with the same parsers used in production. 354 eval cases: 100 unique real receipts, 9 synthetic receipts, 100 text cases, 12 assignment cases, 15 baseline image+text cases and 118 image+text instruction cases.',
          },
          {
            kind: 'table',
            head: ['Suite', 'Cases', 'Pass', 'p50', 'p95', 'Cost/case'],
            rows: [
              ['Text', '100', '100%', '0.86 s', '1.17 s', '$0.00066'],
              ['Assignment', '12', '100%', '0.80 s', '1.50 s', '$0.00059'],
              ['Vision, synthetic', '9', '100%', '1.69 s', '10.35 s', '$0.00110'],
              ['Vision, real', '100', '100%*', '3.41 s', '10.62 s', '$0.00159'],
              ['Image + text, baseline', '15', '100%', '4.53 s', '8.18 s', '$0.00335'],
              ['Image + text, instructions', '118', '100%', '0.88 s', '1.23 s', '$0.00090'],
              ['Total', '354', '354/354', '—', '—', '~$0.0011'],
            ],
          },
          {
            kind: 'note',
            text: '* 100/100 with the 3.8 fallback on a receipt with a suspicious total; 99/100 with 3.5 only. Estimated total campaign cost was about $0.40 for 354 cases (~$0.0011 per case), with 0 final provider errors. 503/429 responses were retried. For image + text instructions, p50/p95 measure the assignment call; vision is parsed once per receipt.',
          },
          { kind: 'h', text: 'Cost engineering' },
          {
            kind: 'ul',
            items: [
              'The whole campaign cost about $0.40: ~$0.0011 per case, measured with input/output tokens and provider pricing.',
              'Vision is parsed once per receipt and reused across 118 instruction cases; that is why the instruction suite is cheap per case.',
              'The 3.8 fallback only runs when a total looks suspicious, not for every request.',
              'Per-feature quotas and max output tokens keep a bad prompt or a runaway retry from becoming a bill.',
            ],
          },
          { kind: 'h', text: 'What the evals caught' },
          {
            kind: 'ul',
            items: [
              'Ground-truth errors: a receipt with a 100% invited line and another with a 15.68 vs 15.60 total.',
              'Harness errors: two receipts were comparing gross line amounts instead of net amounts.',
              'Prompt/parser issues: EXACT/PERCENT participants, split-only corrections and participants on a two-line receipt.',
              'Provider issues: transient 503s were retried; one receipt needs the 3.8 fallback.',
            ],
          },
          { kind: 'h', text: 'Limits' },
          {
            kind: 'ul',
            items: [
              'No PDF, HEIC or multi-photo receipts.',
              'The evals are manual, not yet in CI; there are no confidence intervals or inter-annotator agreement yet.',
              'The eval numbers come from Gemini 3.5 Flash-Lite; the 3.8 fallback is only exercised for suspicious totals.',
              'No RAG, MCP or autonomous agents: this is a deterministic pipeline around structured model output.',
              'The assistant can be unavailable without blocking the manual expense form.',
            ],
          },
          { kind: 'h', text: 'Next' },
          {
            kind: 'ul',
            items: [
              'Move the eval suite into CI with a frozen model version and a threshold gate.',
              'Add confidence intervals and inter-annotator agreement to the ground truth.',
              'Add red-team cases: prompt injection, PII, blurry or rotated receipts.',
              'Evaluate RAG for group policies/history and MCP for exposing the expense API as tools, only if the product needs them.',
            ],
          },
        ],
      },
      {
        id: 'paypal',
        title: 'PayPal.Me',
        lede: 'Payment links between two members, with partial amounts and an explicit confirmation when the payer returns.',
        blocks: [
          {
            kind: 'p',
            text: 'PayPal.Me is the payment layer we shipped for settlements. It is deliberately not a checkout integration: the app generates a payment link and records a settlement only after the payer confirms that the payment happened.',
          },
          { kind: 'h', text: 'Setup' },
          {
            kind: 'ul',
            items: [
              'A creditor stores a PayPal.Me username in Settings. The field accepts a bare handle, @handle, paypal.me/handle or the full URL.',
              'The backend normalizes it to the handle and exposes it to group members in the group detail response.',
              'If the creditor has no PayPal.Me handle, the debtor sees only Mark paid; the app never invents a payment link.',
            ],
          },
          { kind: 'h', text: 'Payment flow' },
          {
            kind: 'ul',
            items: [
              'The actions are shown only to the debtor of that suggested transfer. The creditor sees "You are owed" instead.',
              'Both Mark paid and Pay with PayPal open a dialog with the amount prefilled to the full suggested transfer.',
              'The amount is editable: a partial payment is supported, with a maximum equal to the suggested transfer.',
              'Pay with PayPal opens paypal.me/handle/amountEUR in a new tab, for example paypal.me/lola/15.50EUR.',
              'When the payer returns, a modal asks whether the payment was completed. Yes records the chosen amount; No records nothing.',
            ],
          },
          { kind: 'h', text: 'Partial payments' },
          {
            kind: 'p',
            text: 'Settlements are payments, not resets. Paying half records half, the balances are recalculated, and the remaining amount appears in the next suggested transfer. The database and service enforce that a payment cannot exceed the current debt.',
          },
          { kind: 'h', text: 'Idempotency and confirmation' },
          {
            kind: 'ul',
            items: [
              'The app generates an idempotency key for the pending payment; confirming twice does not create a duplicate settlement.',
              'The confirmation is human. The app does not receive a PayPal webhook, capture an order or verify a transaction.',
              'No PayPal transaction id is stored because PayPal.Me does not return one through this flow.',
              'The payer can change the amount inside PayPal, so the UI asks them to pay exactly the selected amount.',
            ],
          },
          { kind: 'h', text: 'What is intentionally not here' },
          {
            kind: 'ul',
            items: [
              'No card data, custody or money transmission: the payment goes directly between the two PayPal accounts.',
              'No refunds, disputes or automatic reconciliation.',
              'No multi-currency: links use EUR, matching the rest of the app.',
              'Orders API, capture and webhooks remain out of scope for this version.',
            ],
          },
        ],
      },
      {
        id: 'notifications',
        title: 'Notifications',
        lede: 'Email notifications backed by a transactional outbox, with per-user preferences, weekly digests, payment reminders and invitation emails.',
        blocks: [
          {
            kind: 'p',
            text: 'Email is the notification channel. Security emails are sent directly; activity emails go through a PostgreSQL outbox so a temporary SMTP failure retries instead of losing the message. There is no in-app feed or push notification yet.',
          },
          { kind: 'h', text: 'Two classes of email' },
          {
            kind: 'table',
            head: ['Class', 'Examples', 'Preferences', 'Delivery'],
            rows: [
              ['Security', 'Password reset, email verification, password changed', 'Always sent', 'Direct, outside the outbox'],
              ['Activity', 'Payment received, weekly digest, payment reminder, group invite', 'Respects the user switches, except the invitation', 'Outbox, retry and dedupe'],
            ],
          },
          { kind: 'h', text: 'Outbox and retries' },
          {
            kind: 'ul',
            items: [
              'Every activity email is an outbox row with an event type, a JSON payload and a unique dedupe key.',
              'The relay claims a small batch, sends it through the handler for that event type and marks it published.',
              'A failed send is retried with exponential backoff capped at one hour; the event keeps its attempt count and last error.',
              'Published rows are purged after 30 days. Pending and failed rows stay for diagnosis.',
              'Delivery is at-least-once: a crash after SMTP accepted the message but before markPublished can produce a duplicate.',
            ],
          },
          { kind: 'h', text: 'Event types' },
          {
            kind: 'table',
            head: ['Event', 'When', 'Audience', 'Dedupe'],
            rows: [
              ['payment-received', 'Every recorded settlement', 'The creditor', 'Settlement and recipient'],
              ['weekly-digest', 'Sunday 18:00 Europe/Madrid', 'One per user and week with activity', 'User and ISO week'],
              ['payment-reminder', 'Daily 10:00 Europe/Madrid', 'One per user and week with debt older than three days, across all groups', 'User and ISO week'],
              ['group-invite', 'When the owner invites an email', 'The invited address', 'Group, email and ISO week'],
            ],
          },
          { kind: 'h', text: 'Weekly digest' },
          {
            kind: 'p',
            text: 'The digest is a summary, not a stream of expense emails. It includes the groups with activity in the last seven days, the caller balance and the recent expenses, with links to each group and to Settings. The job only enqueues; the handler composes and sends.',
          },
          { kind: 'h', text: 'Payment reminders' },
          {
            kind: 'p',
            text: 'A reminder is sent only when the member has a negative balance and the oldest positive share is older than three days. The job aggregates all the groups of the user into one weekly email, filters the suggested transfers where the user is the debtor and includes the creditor PayPal.Me link when available.',
          },
          { kind: 'h', text: 'Preferences and locale' },
          {
            kind: 'ul',
            items: [
              'The master switch disables all activity emails; security emails are not affected.',
              'Separate switches exist for payment received, weekly digest and payment reminders.',
              'The locale is stored per user (en or es) and every template is rendered in that language.',
              'The invitation email uses the inviter locale because the guest has no account or preferences yet.',
            ],
          },
          { kind: 'h', text: 'Data model' },
          {
            kind: 'code',
            caption: 'Outbox columns',
            text: `id, event_type, payload jsonb, dedupe_key unique,
created_at, next_attempt_at, claimed_at, published_at,
attempts, last_error`,
          },
          {
            kind: 'code',
            caption: 'Preference columns on users',
            text: `locale, notifications_enabled, notify_settlements,
notify_weekly_digest, notify_payment_reminders`,
          },
          { kind: 'h', text: 'Operational notes' },
          {
            kind: 'ul',
            items: [
              'Local development uses Mailpit; production uses a transactional SMTP provider.',
              'Links always come from APP_PUBLIC_URL, never from the Host header.',
              'Handlers re-check preferences before sending: an opt-out between enqueue and delivery is respected.',
              'The relay is a scheduled job; a missing handler is marked failed and retried later.',
            ],
          },
          { kind: 'h', text: 'Known limits' },
          {
            kind: 'ul',
            items: [
              'Email is the only channel: no push notifications and no in-app notification feed.',
              'No bounce or complaint webhooks from the provider yet; deliverability is monitored manually.',
              'Unsubscribe is a link to Settings, not a List-Unsubscribe header.',
              'Digest and reminder schedules use Europe/Madrid for every user.',
              'A deleted group does not cancel an outbox row that was already enqueued.',
            ],
          },
          {
            kind: 'note',
            text: 'Security emails always bypass preferences. Activity emails are opt-in by default and can be disabled without affecting password reset or verification.',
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
            text: 'A modular monolith with hexagonal boundaries per module: auth (accounts, sessions, Google linking), group (groups, members, invitations), expense (expenses, splits, balances), settlement (suggested transfers and recorded payments), ai (text, receipt parsing and line assignment) and shared (money, idempotency, errors). The domain does not know about HTTP or JPA.',
          },
          {
            kind: 'code',
            caption: 'The package layout, from the repository',
            text: `auth/        accounts, sessions, Google linking
group/       groups, members, invitations
expense/     expenses, splits, balances
settlement/  suggested transfers, payments
ai/          text, receipt parsing and line assignment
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
        lede: '1,092 tests, 354 AI eval cases and a gate that blocks merges — what they actually cover.',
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
              'AI provider failures are mapped to stable API errors and receipt warnings are surfaced to the UI.',
              'The AI has its own eval harness: 354 cases across vision, text, assignment and image+text, with per-field metrics, percentiles, cost and 503 retries.',
              'PayPal.Me handles are normalized and exposed to group members through the group detail response.',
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
        lede: 'The remaining work that is not in production.',
        blocks: [
          {
            kind: 'note',
            text: 'AI receipt line-level splitting, PayPal.Me and email notifications are live. This page only lists work that is still missing, so nothing here should be read as a feature you can try today.',
          },
          {
            kind: 'cards',
            items: [
              {
                title: 'In-app and push notifications',
                status: 'soon',
                body: 'Email notifications are live. In-app and push notifications are not implemented; email is the only channel today.',
              },
            ],
          },
        ],
      },
    ],
  },
  es: {
    lede: 'Aplicación full-stack para repartir gastos con amigos: grupos, invitaciones, gastos, saldos, un asistente de IA para tickets y enlaces de liquidación PayPal.Me. En producción con ~10 usuarios reales detrás de un Cloudflare Tunnel, desplegada desde CI, con los invariantes del dinero garantizados por PostgreSQL.',
    glance: [
      { label: 'Producto', value: 'Gastos compartidos · asistente IA · PayPal.Me' },
      { label: 'Backend', value: 'Java 21 · Spring Boot 3.5 · PostgreSQL · Flyway' },
      { label: 'Frontend', value: 'React 19 · TypeScript · Tailwind CSS' },
      { label: 'Auth', value: 'JWT en cookies HttpOnly · Google OAuth2 · CSRF' },
      { label: 'IA', value: 'Gemini en producción · 354 casos de eval · Ollama/Groq' },
      { label: 'Pagos', value: 'Enlaces PayPal.Me · pagos parciales' },
      { label: 'Notificaciones', value: 'Outbox + Brevo/Mailpit + resumen semanal' },
      { label: 'Entrega', value: 'Docker · GitHub Actions · Cloudflare Tunnel' },
      { label: 'Calidad', value: '1.092 tests · gate 90% instrucciones / 80% ramas' },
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
              'La app en dontbemean.app con ~10 usuarios reales, servida desde un único origen.',
              'Cuentas locales y acceso con Google compartiendo el mismo modelo de sesión.',
              'Grupos y miembros, reclamados una vez con el enlace de invitación del grupo.',
              'Gastos con reparto igual, exacto y por porcentaje.',
              'Saldos derivados y liquidaciones parciales.',
              'Asistente de IA para texto, fotos de tickets e instrucciones por líneas, con borradores revisados, reparto determinista y cuotas por proveedor.',
              'Enlaces de liquidación PayPal.Me con pagos parciales y confirmación al volver.',
              'Notificaciones por email: pago recibido, resumen semanal, recordatorios de pago e invitaciones a grupos, con preferencias por usuario.',
            ],
          },
          { kind: 'h', text: 'Arquitectura de un vistazo' },
          {
            kind: 'p',
            text: 'Despliegue de un solo origen: Cloudflare delante del dominio, Caddy sirve el build de React y hace proxy de /api a la API Spring Boot. PostgreSQL es la fuente de verdad; Gemini y SMTP son adaptadores externos.',
          },
          {
            kind: 'code',
            text: `Navegador
  │ HTTPS
  ▼
Cloudflare edge + Tunnel
  │
  ▼
Caddy (contenedor web)
  ├── /        → build de React
  └── /api/*   → API Spring Boot
                     ├── PostgreSQL 16
                     ├── SMTP (Brevo / Mailpit)
                     └── API Gemini`,
            caption: 'Topología de producción: un origen, un túnel, ningún puerto público de API.',
          },
          { kind: 'h', text: 'Monolito modular' },
          {
            kind: 'p',
            text: 'La API es un monolito modular, no un conjunto de microservicios. Cada módulo es dueño de sus casos de uso y adaptadores; el dominio no sabe de HTTP, JPA, Redis ni Gemini.',
          },
          {
            kind: 'code',
            text: `Controladores REST
      │
      ▼
servicios de aplicación
      │
      ▼
dominio + puertos
      ▲
      │
adaptadores: JPA · Redis · Gemini · SMTP`,
            caption: 'Fronteras hexagonales: la flecha de dependencia apunta hacia dentro.',
          },
          {
            kind: 'code',
            text: `auth/          cuentas, sesiones, Google OAuth2, CSRF
group/         grupos, miembros, invitaciones
expense/       gastos, repartos, saldos
settlement/    transferencias sugeridas, pagos parciales
ai/            texto, tickets, asignación de líneas
notification/  outbox relay, digest, recordatorios
shared/        dinero, idempotencia, rate limiting, errores`,
            caption: 'Módulos de la API.',
          },
          {
            kind: 'p',
            text: 'El sentido del monolito es la frontera transaccional: gasto, partes y evento de outbox hacen commit juntos. Partirlo en microservicios exigiría una saga y un invariante más débil.',
          },
          { kind: 'h', text: 'Escritura de un gasto' },
          {
            kind: 'code',
            text: `POST /expenses
  → validar petición
  → lock de la fila del grupo
  → recalcular partes
  → insertar gasto + partes
  → trigger diferido: sum(partes) = importe
  → commit
  → evento de outbox`,
            caption: 'El cliente envía el modo y los participantes, nunca las partes.',
          },
          { kind: 'h', text: 'Pipeline de entrega' },
          {
            kind: 'code',
            text: `git push
  → GitHub Actions
  → mvn verify: 1.092 tests + gate de cobertura
  → build de imágenes api + web
  → GHCR
  → Cloudflare Tunnel
  → producción`,
            caption: 'Cada push pasa por el mismo gate; las imágenes van fijadas por digest.',
          },
          { kind: 'h', text: 'Lo que todavía no está' },
          {
            kind: 'ul',
            items: [
              'Notificaciones in-app y push. Hoy el único canal es el email.',
            ],
          },
          { kind: 'h', text: 'Límites conocidos' },
          {
            kind: 'ul',
            items: [
              'Una sola moneda: EUR. Sin tipos de cambio.',
              'Las notificaciones son solo por email: sin push, sin feed in-app y sin webhooks de bounces o complaints.',
              'Todavía no hay tope para amountCents; un máximo razonable está en la lista de hardening.',
              'PayPal.Me es un enlace de pago más confirmación humana. La app no captura ni verifica el pago, no guarda el id de transacción de PayPal y no gestiona webhooks, devoluciones ni disputas. El pagador puede editar el importe dentro de PayPal.',
              'El asistente del ticket lee comercio, total y líneas, asigna cada línea a miembros y calcula el reparto a partir de esas asignaciones. Sin PDF, HEIC ni varias fotos.',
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
        id: 'ai',
        title: 'Asistente de IA',
        lede: 'Un asistente de tickets con reparto por líneas construido como un pipeline determinista alrededor de un LLM agnóstico de proveedor: texto, fotos, entrada combinada, evals y coste medido.',
        blocks: [
          {
            kind: 'p',
            text: 'El asistente es un punto de entrada flotante en la pantalla del grupo. Acepta una frase como "cena 40, pagué yo", una foto de un ticket o ambas. Abre el formulario normal de gasto con una propuesta. La propuesta es siempre un borrador: la persona la revisa, edita cualquier campo y confirma el guardado.',
          },
          { kind: 'h', text: 'Qué hace' },
          {
            kind: 'table',
            head: ['Entrada', 'Qué devuelve el asistente', 'Qué sigue siendo manual'],
            rows: [
              ['Texto', 'Descripción, importe, pagador, participantes, modo de reparto y partes', 'Revisar y guardar'],
              ['Foto del ticket', 'Comercio, total, líneas, ajustes, confianza y avisos', 'Revisar, importes y guardar'],
              ['Foto + texto', 'Ticket parseado y asignación de líneas: quién comparte cada línea, pagador y participantes', 'Revisar, editar líneas y confirmar'],
            ],
          },
          { kind: 'h', text: 'Principios de diseño' },
          {
            kind: 'ul',
            items: [
              'El modelo propone; el servidor decide. Nunca escribe en la base de datos: devuelve JSON estructurado que el servidor valida y normaliza.',
              'Salida estructurada y reparación determinista: JSON schema, sanitizador, renumeración de líneas, conciliación de ajustes y reglas explícitas para EXACT/PERCENT.',
              'Puertos agnósticos de proveedor. Gemini, Groq y Ollama comparten las mismas interfaces; cambiar de proveedor es configuración, no reescritura.',
              'Privacidad por defecto. Las imágenes se procesan en memoria y no se persisten; solo se guarda el borrador estructurado.',
              'Coste y fiabilidad son parte del diseño: cuotas separadas, máximos de tokens, reintentos 503/429 y fallback para totales sospechosos.',
            ],
          },
          { kind: 'h', text: 'Pipeline' },
          {
            kind: 'code',
            text: `foto   -> ReceiptParser -> ReceiptNormalizer -> ReceiptAssignmentParser -> ReceiptSplitCalculator -> DraftExpenseValidator -> borrador
texto  -> AssistantTurnParser -> DraftExpenseValidator -> borrador`,
            caption: 'Los mismos parsers que usa la API usan las evals.',
          },
          { kind: 'h', text: 'Arquitectura' },
          {
            kind: 'p',
            text: 'La IA es una rebanada hexagonal dentro del monolito modular. La capa de aplicación es dueña del flujo; el dominio valida; la infraestructura adapta cada proveedor. Ningún controlador, entidad JPA o prompt se filtra al dominio.',
          },
          {
            kind: 'code',
            text: `ai/
  application/        AssistantTurnService, ReceiptNormalizer, DraftExpenseValidator
  assistant/
    application/      AssistantTurnParser, ReceiptAssignmentParser   (puertos)
    infrastructure/   LangChain4jAssistantTurnParser, LangChain4jReceiptAssignmentParser
  infrastructure/
    vision/           GeminiVisionReceiptParser, GroqVisionReceiptParser, OllamaVisionReceiptParser
  usage/              cuotas, tokens y coste`,
            caption: 'Puertos y adaptadores para texto y visión; cuotas y coste en su propia rebanada.',
          },
          {
            kind: 'p',
            text: 'El mismo diseño hace que las evals sean honestas: el harness instancia los parsers de producción, no una implementación paralela. Un doble de test puede grabar respuestas crudas, pero el camino de parseo y validación es el real.',
          },
          { kind: 'h', text: 'Funcionalidades' },
          {
            kind: 'ul',
            items: [
              'Texto: descripción, importe, pagador, participantes, modo de reparto y partes, con correcciones multi-turno.',
              'Foto: comercio, total, líneas, ajustes (descuentos, devoluciones, propina), confianza y avisos.',
              'Foto + texto: cada línea se asigna a miembros; el servidor calcula el reparto a partir de esas asignaciones.',
              'Eliminación: una línea que el usuario borra va a unassignedLineIds en vez de repartirse en silencio; el borrador pide aclaración.',
              'Correcciones multi-turno: cambiar importe, pagador, participantes o modo de reparto conservando el resto del borrador.',
              'Reglas deterministas: participantes derivados de shares en EXACT/PERCENT; las correcciones de solo reparto conservan participantes; la eliminación tiene override por tokens de descripción.',
            ],
          },
          { kind: 'h', text: 'Guardrails' },
          {
            kind: 'table',
            head: ['Riesgo', 'Control'],
            rows: [
              ['El modelo escribe en la base de datos', 'Nunca: salida estructurada, validación en servidor y borrador que confirma la persona'],
              ['JSON inválido o truncado', 'JSON schema, sanitizador, renumeración y un reintento'],
              ['Total del ticket incorrecto', 'Ajustes, conciliación de líneas, avisos y fallback 3.8 para totales sospechosos'],
              ['IDs de miembro o línea inventados', 'Validación contra roster y líneas del ticket antes de guardar'],
              ['Privacidad de la imagen', 'Procesado en memoria; las imágenes no se persisten'],
              ['Coste descontrolado', 'Cuotas diarias por feature, máximos de tokens y contabilidad de tokens/coste'],
              ['Caída o rate limit del proveedor', 'Mapeo estable de errores, reintentos 503/429 y adaptadores agnósticos'],
            ],
          },
          { kind: 'h', text: 'Proveedores' },
          {
            kind: 'ul',
            items: [
              'Texto y visión en producción con Gemini 3.5 Flash-Lite y Gemini 3.8 Flash como fallback para totales sospechosos.',
              'En local se puede usar Ollama con qwen2.5:7b para texto y qwen3-vl:8b para visión.',
              'El harness es agnóstico de proveedor; la campaña documentada usa el mismo Gemini 3.5 Flash-Lite. Groq sigue soportado para comparar proveedores.',
              'Texto y visión tienen cuotas diarias independientes, así que agotar una no bloquea la otra.',
              'Las imágenes de los tickets se procesan en memoria y no se persisten.',
            ],
          },
          { kind: 'h', text: 'Evals de IA' },
          {
            kind: 'p',
            text: 'La IA se evalúa con los mismos parsers que usa producción. 354 casos: 100 tickets reales únicos, 9 sintéticos, 100 casos de texto, 12 de asignación, 15 baseline imagen+texto y 118 instrucciones imagen+texto.',
          },
          {
            kind: 'table',
            head: ['Suite', 'Casos', 'Acierto', 'p50', 'p95', 'Coste/caso'],
            rows: [
              ['Texto', '100', '100%', '0,86 s', '1,17 s', '0,00066 USD'],
              ['Asignación', '12', '100%', '0,80 s', '1,50 s', '0,00059 USD'],
              ['Visión sintética', '9', '100%', '1,69 s', '10,35 s', '0,00110 USD'],
              ['Visión real', '100', '100%*', '3,41 s', '10,62 s', '0,00159 USD'],
              ['Imagen + texto, baseline', '15', '100%', '4,53 s', '8,18 s', '0,00335 USD'],
              ['Imagen + texto, instrucciones', '118', '100%', '0,88 s', '1,23 s', '0,00090 USD'],
              ['Total', '354', '354/354', '—', '—', '~0,0011 USD'],
            ],
          },
          {
            kind: 'note',
            text: '* 100/100 con el fallback 3.8 en un ticket con total sospechoso; 99/100 con 3.5 solo. Coste total estimado de la campaña: ~0,40 USD para 354 casos (~0,0011 USD/caso), con 0 errores finales de proveedor. Los 503/429 se reintentaron. En imagen + texto, p50/p95 miden la llamada de asignación; la visión se parsea una vez por ticket.',
          },
          { kind: 'h', text: 'Ingeniería de coste' },
          {
            kind: 'ul',
            items: [
              'La campaña completa costó ~0,40 USD: ~0,0011 USD/caso, medido con tokens de entrada/salida y precio del proveedor.',
              'La visión se parsea una vez por ticket y se reutiliza en 118 instrucciones; por eso la suite de instrucciones es barata por caso.',
              'El fallback 3.8 solo corre cuando un total parece sospechoso, no en cada petición.',
              'Las cuotas por feature y los máximos de tokens evitan que un mal prompt o un reintento se convierta en factura.',
            ],
          },
          { kind: 'h', text: 'Qué encontraron las evals' },
          {
            kind: 'ul',
            items: [
              'Errores de ground truth: un ticket con una línea invitada al 100% y otro con total 15,68 vs 15,60.',
              'Errores del harness: dos tickets comparaban importes brutos en vez de netos.',
              'Problemas de prompt/parser: participantes en EXACT/PERCENT, correcciones de solo reparto y participantes en un ticket de dos líneas.',
              'Proveedor: 503 transitorios reintentados; un ticket necesita el fallback 3.8.',
            ],
          },
          { kind: 'h', text: 'Límites' },
          {
            kind: 'ul',
            items: [
              'Sin PDF, HEIC ni varias fotos.',
              'Las evals son manuales, todavía no están en CI; sin intervalos de confianza ni acuerdo entre anotadores.',
              'Los números de eval son de Gemini 3.5 Flash-Lite; el fallback 3.8 solo se ejerce con totales sospechosos.',
              'Sin RAG, MCP ni agentes autónomos: es un pipeline determinista alrededor de salida estructurada.',
              'El asistente puede no estar disponible sin bloquear el formulario manual.',
            ],
          },
          { kind: 'h', text: 'Siguiente' },
          {
            kind: 'ul',
            items: [
              'Meter las evals en CI con versión de modelo congelada y umbral.',
              'Añadir intervalos de confianza y acuerdo entre anotadores al ground truth.',
              'Añadir casos de red team: prompt injection, PII, tickets borrosos o rotados.',
              'Evaluar RAG para políticas/histórico y MCP para exponer la API como herramientas, solo si el producto lo necesita.',
            ],
          },
        ],
      },
      {
        id: 'paypal',
        title: 'PayPal.Me',
        lede: 'Enlaces de pago entre dos miembros, con importes parciales y una confirmación explícita al volver.',
        blocks: [
          {
            kind: 'p',
            text: 'PayPal.Me es la capa de pago que hemos desplegado para las liquidaciones. Deliberadamente no es una integración de checkout: la app genera un enlace de pago y solo registra una liquidación cuando el pagador confirma que el pago se hizo.',
          },
          { kind: 'h', text: 'Configuración' },
          {
            kind: 'ul',
            items: [
              'El acreedor guarda su usuario de PayPal.Me en Ajustes. El campo acepta el usuario, @usuario, paypal.me/usuario o la URL completa.',
              'El backend lo normaliza al usuario y lo expone a los miembros del grupo en el detalle.',
              'Si el acreedor no tiene PayPal.Me, el deudor solo ve Marcar pagado; la app nunca inventa un enlace de pago.',
            ],
          },
          { kind: 'h', text: 'Flujo de pago' },
          {
            kind: 'ul',
            items: [
              'Las acciones solo se muestran al deudor de esa transferencia sugerida. El acreedor ve "Te deben".',
              'Marcar pagado y Pagar con PayPal abren un diálogo con el importe precargado al total sugerido.',
              'El importe es editable: se permite un pago parcial, con máximo igual a la transferencia sugerida.',
              'Pagar con PayPal abre paypal.me/usuario/importeEUR en otra pestaña, por ejemplo paypal.me/lola/15.50EUR.',
              'Al volver, un modal pregunta si el pago se completó. Sí registra el importe elegido; No no registra nada.',
            ],
          },
          { kind: 'h', text: 'Pagos parciales' },
          {
            kind: 'p',
            text: 'Las liquidaciones son pagos, no reseteos. Pagar la mitad registra la mitad, los saldos se recalculan y el resto aparece en la siguiente transferencia sugerida. La base de datos y el servicio impiden que un pago supere la deuda actual.',
          },
          { kind: 'h', text: 'Idempotencia y confirmación' },
          {
            kind: 'ul',
            items: [
              'La app genera una clave de idempotencia para el pago pendiente; confirmar dos veces no crea una liquidación duplicada.',
              'La confirmación es humana. La app no recibe webhooks de PayPal, no captura una orden ni verifica una transacción.',
              'No se guarda el id de transacción de PayPal porque PayPal.Me no lo devuelve en este flujo.',
              'El pagador puede cambiar el importe dentro de PayPal, así que la UI le pide pagar exactamente el importe seleccionado.',
            ],
          },
          { kind: 'h', text: 'Lo que deliberadamente no hay' },
          {
            kind: 'ul',
            items: [
              'Sin datos de tarjeta, custodia ni transmisión de dinero: el pago va directamente entre las dos cuentas de PayPal.',
              'Sin devoluciones, disputas ni conciliación automática.',
              'Sin multi-divisa: los enlaces usan EUR, igual que el resto de la app.',
              'Orders API, captura y webhooks quedan fuera de esta versión.',
            ],
          },
        ],
      },
      {
        id: 'notifications',
        title: 'Notificaciones',
        lede: 'Notificaciones por email con outbox transaccional, preferencias por usuario, resumen semanal, recordatorios de pago e invitaciones.',
        blocks: [
          {
            kind: 'p',
            text: 'El email es el canal de notificaciones. Los correos de seguridad se envían directamente; los de actividad pasan por una outbox en PostgreSQL para que un fallo temporal del SMTP se reintente en vez de perder el mensaje. Todavía no hay feed in-app ni push.',
          },
          { kind: 'h', text: 'Dos clases de correo' },
          {
            kind: 'table',
            head: ['Clase', 'Ejemplos', 'Preferencias', 'Entrega'],
            rows: [
              ['Seguridad', 'Reset de contraseña, verificación de email, contraseña cambiada', 'Siempre se envían', 'Directa, fuera de la outbox'],
              ['Actividad', 'Pago recibido, resumen semanal, recordatorio de pago, invitación al grupo', 'Respeta los toggles del usuario, salvo la invitación', 'Outbox, reintento y dedupe'],
            ],
          },
          { kind: 'h', text: 'Outbox y reintentos' },
          {
            kind: 'ul',
            items: [
              'Cada email de actividad es una fila de outbox con tipo de evento, payload JSON y una clave de dedupe única.',
              'El relay reclama un lote pequeño, lo envía con el handler de ese tipo y lo marca como publicado.',
              'Un envío fallido se reintenta con backoff exponencial limitado a una hora; el evento conserva intentos y último error.',
              'Las filas publicadas se purgan a los 30 días. Las pendientes y fallidas se quedan para diagnóstico.',
              'La entrega es at-least-once: una caída después de que el SMTP acepte el mensaje y antes de markPublished puede duplicar.',
            ],
          },
          { kind: 'h', text: 'Tipos de evento' },
          {
            kind: 'table',
            head: ['Evento', 'Cuándo', 'Destinatario', 'Dedupe'],
            rows: [
              ['payment-received', 'Cada liquidación registrada', 'El acreedor', 'Liquidación y destinatario'],
              ['weekly-digest', 'Domingo a las 18:00 Europe/Madrid', 'Uno por usuario y semana con actividad', 'Usuario y semana ISO'],
              ['payment-reminder', 'Diario a las 10:00 Europe/Madrid', 'Uno por usuario y semana con deuda de más de tres días, en todos los grupos', 'Usuario y semana ISO'],
              ['group-invite', 'Cuando el owner invita a un email', 'La dirección invitada', 'Grupo, email y semana ISO'],
            ],
          },
          { kind: 'h', text: 'Resumen semanal' },
          {
            kind: 'p',
            text: 'El digest es un resumen, no un flujo de emails por gasto. Incluye los grupos con actividad en los últimos siete días, el saldo del destinatario y los gastos recientes, con enlaces a cada grupo y a Ajustes. El job solo encola; el handler compone y envía.',
          },
          { kind: 'h', text: 'Recordatorios de pago' },
          {
            kind: 'p',
            text: 'Un recordatorio solo se envía si el miembro tiene saldo negativo y su share positivo más antiguo tiene más de tres días. El job agrega todos los grupos del usuario en un único email semanal, filtra las transferencias sugeridas en las que el usuario es el deudor e incluye el PayPal.Me del acreedor cuando existe.',
          },
          { kind: 'h', text: 'Preferencias y locale' },
          {
            kind: 'ul',
            items: [
              'El interruptor maestro desactiva todos los emails de actividad; los de seguridad no se ven afectados.',
              'Hay toggles separados para pago recibido, resumen semanal y recordatorios de pago.',
              'El locale se guarda por usuario (en o es) y todas las plantillas se renderizan en ese idioma.',
              'La invitación usa el locale del invitador porque el invitado todavía no tiene cuenta ni preferencias.',
            ],
          },
          { kind: 'h', text: 'Modelo de datos' },
          {
            kind: 'code',
            caption: 'Columnas de la outbox',
            text: `id, event_type, payload jsonb, dedupe_key unique,
created_at, next_attempt_at, claimed_at, published_at,
attempts, last_error`,
          },
          {
            kind: 'code',
            caption: 'Columnas de preferencias en users',
            text: `locale, notifications_enabled, notify_settlements,
notify_weekly_digest, notify_payment_reminders`,
          },
          { kind: 'h', text: 'Notas de operación' },
          {
            kind: 'ul',
            items: [
              'En local se usa Mailpit; en producción, un proveedor SMTP transaccional.',
              'Los enlaces salen siempre de APP_PUBLIC_URL, nunca de la cabecera Host.',
              'Los handlers vuelven a comprobar las preferencias antes de enviar: un opt-out entre el encolado y la entrega se respeta.',
              'El relay es un job programado; un handler que falta se marca como fallido y se reintenta después.',
            ],
          },
          { kind: 'h', text: 'Límites conocidos' },
          {
            kind: 'ul',
            items: [
              'El email es el único canal: sin push y sin feed de notificaciones in-app.',
              'Todavía no hay webhooks de bounces o complaints del proveedor; la deliverability se revisa a mano.',
              'La baja es un enlace a Ajustes, no una cabecera List-Unsubscribe.',
              'El digest y los recordatorios usan Europe/Madrid para todos los usuarios.',
              'Borrar un grupo no cancela una fila de outbox que ya estaba encolada.',
            ],
          },
          {
            kind: 'note',
            text: 'Los correos de seguridad siempre se saltan las preferencias. Los de actividad están activados por defecto y se pueden desactivar sin afectar al reset de contraseña ni a la verificación.',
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
            text: 'Monolito modular con fronteras hexagonales por módulo: auth (cuentas, sesiones, enlace con Google), group (grupos, miembros, invitaciones), expense (gastos, repartos, saldos), settlement (transferencias sugeridas y pagos registrados), ai (texto, tickets y asignación de líneas) y shared (dinero, idempotencia, errores). El dominio no sabe de HTTP ni de JPA.',
          },
          {
            kind: 'code',
            caption: 'El layout de paquetes, tal como está en el repositorio',
            text: `auth/        cuentas, sesiones, enlace con Google
group/       grupos, miembros, invitaciones
expense/     gastos, repartos, saldos
settlement/  transferencias sugeridas, pagos
ai/          texto, tickets y asignación de líneas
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
        lede: '1.092 tests, 354 casos de eval de IA y un gate que bloquea merges: qué cubren de verdad.',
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
              'Los fallos del proveedor de IA se traducen a errores estables y los avisos del ticket llegan a la UI.',
              'La IA tiene su propio harness de evals: 354 casos entre visión, texto, asignación e imagen+texto, con métricas por campo, percentiles, coste y reintentos de 503.',
              'Los usuarios de PayPal.Me se normalizan y se exponen a los miembros del grupo en el detalle.',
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
        lede: 'El trabajo que todavía no está en producción.',
        blocks: [
          {
            kind: 'note',
            text: 'El reparto por líneas del ticket, PayPal.Me y las notificaciones por email ya están en producción. Esta página solo recoge lo que sigue pendiente, así que nada de aquí debe leerse como una funcionalidad que puedas probar hoy.',
          },
          {
            kind: 'cards',
            items: [
              {
                title: 'Notificaciones in-app y push',
                status: 'soon',
                body: 'Las notificaciones por email están en producción. Las notificaciones in-app y push no están implementadas; hoy el único canal es el email.',
              },
            ],
          },
        ],
      },
    ],
  },
}
