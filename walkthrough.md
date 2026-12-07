# Security Summary

**Reviewed Files**: 7 (`package.json`, `bun.lock`, `server.ts`, `src/components/Contact.tsx`, `index.html`, `src/index.css`, `.env.example`)
**Issues Resolved**: 3

### Issues Resolved
| Area | File | Line | What Was Happening | Impact | Status | How It Was Fixed |
|---|---|---|---|---|---|---|
| Outdated Dependencies | `package.json`, `bun.lock` | — | Six packages (`vite`, `nodemailer`, `ws`, `source-map-js`, `body-parser`, `qs`) had known vulnerabilities in resolved versions. | High | Fixed | Upgraded `vite` (`6.4.6`), `nodemailer` (`10.6.4`), `ws` (`8.23.1`), `source-map-js` (`1.3.0`), `body-parser` (`1.20.9`), and `qs` (`6.16.2`); verified zero advisories via `bun audit`. |
| Unthrottled Contact Endpoint | `server.ts`, `src/components/Contact.tsx` | 19 | `POST /api/contact` accepted unlimited requests without per-IP rate limiting, bot filtering, payload bounds, or header newline sanitization. | Low | Fixed | Added `express-rate-limit` (5 requests per 15 minutes per IP with `trust proxy: 1`), `16kb` JSON limit, hidden `website` honeypot field, strict field/email validation, and CRLF stripping on email headers. |
| External Font Stylesheet Without SRI | `index.html`, `src/index.css` | 9 | `index.html` loaded `Cabinet Grotesk` CSS from `https://api.fontshare.com` without subresource integrity verification. | Medium | Fixed | Self-hosted the three `Cabinet Grotesk` `.woff2` files locally under `public/fonts/`, declared `@font-face` in `src/index.css`, and removed the external CDN stylesheet link. |

### Safeguards Verified
| Area | File | How It's Protected |
|---|---|---|
| Secrets & Credentials | `server.ts`, `.env.example` | SMTP credentials (`EMAIL_USER`, `EMAIL_PASS`) are read exclusively from `process.env` on the server and never exposed to client code. |
| Safe Rendering | `src/` | React renders all project, contact, and FAQ content through standard JSX bindings with no raw HTML injection (`dangerouslySetInnerHTML` / `innerHTML`). |
| Build & Type Safety | `package.json` | Production Vite + server bundle compilation and TypeScript type-checking (`tsc --noEmit`) pass without errors. |

---

## PoC Verification

### 1. Contact Form Spam Flooding & Honeypot Bypass

#### Summary
| Field | Value |
|---|---|
| Issue Type | Missing Rate Limiting & Automated Bot Protection |
| Impact | Low |
| Affected File | `server.ts:25-68` |
| Test Scenario | Six consecutive `POST /api/contact` requests from client IP `203.0.113.99` and a bot payload populating the hidden `website` honeypot field. |

#### How It Was Fixed
Configured `app.set("trust proxy", 1)`, capped JSON request bodies at `16kb`, attached `express-rate-limit` (`limit: 5`, `windowMs: 15 * 60 * 1000`) to `POST /api/contact`, added an off-screen honeypot input (`website`) in `src/components/Contact.tsx` validated on the server, and added email format, length, and header-newline checks.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Bot sends `POST /api/contact` with `"website": "https://spam.example"` | Blocked by honeypot guard (`server.ts:36-38`); returned HTTP `400` without calling mail transport |
| 2 | Requests 1–5 arrive from `203.0.113.99` with valid payload and empty `website` | Pass rate limiter and validation; proceed to mail handler |
| 3 | Request 6 arrives from `203.0.113.99` within 15 minutes | Blocked by `contactLimiter` (`server.ts:31`); returned HTTP `429` |

#### Conclusion
**Fix Verified** — Repeated automated submissions and bot-filled honeypot payloads are blocked before email dispatch.

### 2. Unverified Third-Party Stylesheet (`api.fontshare.com`)

#### Summary
| Field | Value |
|---|---|
| Issue Type | External Stylesheet Missing Subresource Integrity |
| Impact | Medium |
| Affected File | `index.html:9` |
| Test Scenario | Fetch served HTML at `/` and request `/fonts/cabinet-grotesk-400.woff2`. |

#### How It Was Fixed
Downloaded `Cabinet Grotesk` weights `400`, `700`, and `800` as WOFF2 binaries into `public/fonts/`, added local `@font-face` rules in `src/index.css`, and removed the external `api.fontshare.com` `<link>` tag from `index.html`.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Browser loads `/` | `index.html` contains zero references to `api.fontshare.com` (`0` matches) |
| 2 | Browser applies `font-display` (`"Cabinet Grotesk"`) from `src/index.css` | Loads `/fonts/cabinet-grotesk-*.woff2` directly from same-origin static assets (HTTP `200`) |

#### Conclusion
**Fix Verified** — `Cabinet Grotesk` renders from verified same-origin `.woff2` files without external CDN stylesheet exposure.

### 3. Vulnerable Package Versions in Lockfile

#### Summary
| Field | Value |
|---|---|
| Issue Type | Known Vulnerabilities in Direct & Transitive Dependencies |
| Impact | High |
| Affected File | `package.json`, `bun.lock` |
| Test Scenario | Run `bun audit` after upgrading packages and lockfile resolution. |

#### How It Was Fixed
Upgraded `vite` (`6.4.6`), `nodemailer` (`10.6.4`), `ws` (`8.23.1`), `source-map-js` (`1.3.0`), `body-parser` (`1.20.9`), and `qs` (`6.16.2`) in `package.json` and `bun.lock`.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Run `bun audit` against updated `bun.lock` | Reports `No vulnerabilities found (checked 283 packages)` |
| 2 | Run production build and `tsc --noEmit` | Both compilation and type checks succeed |

#### Conclusion
**Fix Verified** — All six flagged packages resolve to patched versions with zero remaining advisories.
