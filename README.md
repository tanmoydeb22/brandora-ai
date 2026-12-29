# Brandora AI

> **Give Your Brand a Creative Aura.**
> *From Product to Powerful Campaign — In Seconds.*

Brandora AI is a full-stack AI-powered marketing copilot and brand content generation SaaS designed for small businesses, online sellers (including Bangladesh-based Facebook/Instagram storefronts), entrepreneurs, and content creators.

```text
Upload Product → Analyze Product → Configure Campaign → Generate Content → Edit → Save → Export
```

---

## Core Features

- **Persistent Brand Memory:** Store brand identity, colors, tone, target audience, preferred language, platforms, and CTA style once—automatically applied across future campaigns.
- **Reusable Product Library:** Manage products with validated image uploads (JPEG, PNG, WebP up to 5 MB), pricing, categories, and verified key features.
- **Multimodal Product Understanding:** Combines product images and user-provided details using Google Gemini (`@google/genai`) while strictly separating **User-Provided Facts**, **Visible Observations**, and **AI Marketing Suggestions** to prevent fabricated claims.
- **Structured 16-Section Campaign Generation:** Produces headlines, hooks, Facebook ad copy, Instagram captions, short promo captions, product descriptions, taglines, CTAs, creative briefs, visual direction, hashtags, audience suggestions, and 15-second video scripts validated with Zod.
- **Bangla, English, Banglish & Bilingual Support:** Generates natural copy tailored to both local Bangladeshi audiences and international buyers.
- **Inline Editing & Single-Section Regeneration:** Edit any section directly or regenerate an individual block with custom refinement instructions without losing the rest of your campaign.
- **Campaign History & Exports:** Search, filter, duplicate, delete, copy sections/full packages, print cleanly, and export formatted `.txt` and branded `.pdf` briefs.
- **Security & Isolation:** Server-side Gemini API key protection, bcrypt password hashing, signed JWT authentication, strict per-user ownership enforcement on every MySQL query, magic-byte image validation, rate limiting, and Zod input validation.

---

## Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, TypeScript, Vite, Tailwind CSS, React Router, TanStack Query, React Hook Form, Zod, Lucide React, Framer Motion, jsPDF |
| **Backend** | Node.js, Express.js, TypeScript, Zod, Helmet, CORS, Express Rate Limit, Multer, bcryptjs, jsonwebtoken |
| **AI Layer** | Modular `AIProvider` abstraction with `GeminiAIProvider` using `@google/genai` (Interactions API, configurable `GEMINI_MODEL`, default `gemini-3.5-flash-lite`) |
| **Database & Storage** | MySQL 8.0 (`mysql2/promise`, `utf8mb4` for full Bangla & emoji support), server-side disk storage under `server/uploads/` |

---

## Environment Variables

Copy `.env.example` into `server/.env` and `client/.env`. **Never place secret keys (`GEMINI_API_KEY`, `JWT_SECRET`, `DB_PASSWORD`) in `client/.env` or `VITE_*` variables.**

### Server (`server/.env`)

| Variable | Description |
|---|---|
| `PORT` | Express API port (default `5000`) |
| `CLIENT_URL` | Allowed CORS frontend origin (default `http://localhost:5173`) |
| `GEMINI_API_KEY` | Google Gemini API key (secret, server-only) |
| `GEMINI_MODEL` | Configurable Gemini model ID (default `gemini-3.5-flash-lite`; also supports `gemini-helium`, `gemini-4-neon`) |
| `DB_HOST` | MySQL host (default `localhost`) |
| `DB_PORT` | MySQL port (default `3306`) |
| `DB_USER` | MySQL username (default `root`) |
| `DB_PASSWORD` | MySQL password |
| `DB_NAME` | MySQL database name (default `brandora_ai`) |
| `JWT_SECRET` | Secret for signing auth JWTs (minimum 32 random chars in production) |
| `JWT_EXPIRES_IN` | Token expiration (default `7d`) |
| `MAX_UPLOAD_SIZE_MB` | Max image upload size in MB (default `5`) |

### Client (`client/.env`)

| Variable | Description |
|---|---|
| `VITE_API_BASE_URL` | Backend API base URL (default `/api` via Vite proxy) |

---

## Database Setup (MySQL 8.0)

1. Ensure MySQL 8.0 is running and configure `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME` in `server/.env`.
2. Run the automated migration script:
   ```bash
   npm run db:migrate
   ```
   This creates the `brandora_ai` database (`utf8mb4_unicode_ci`) if it does not exist and applies `database/migrations/001_initial_schema.sql` (`users`, `password_reset_tokens`, `brands`, `products`, `campaigns`).

---

## Installation & Running Locally

```bash
# 1. Install all dependencies (root, server, client)
npm run install:all

# 2. Configure server/.env (DB credentials, JWT_SECRET, GEMINI_API_KEY)

# 3. Run MySQL migration
npm run db:migrate

# 4. Start both Express API (port 5000) and Vite client (port 5173)
npm run dev
```

### Verification Commands

```bash
npm run typecheck    # TypeScript check across server and client
npm run lint:client  # ESLint check on frontend
npm run build        # Production build for both server and client
```

---

## REST API Overview

Protected routes require `Authorization: Bearer <jwt_token>` and return a uniform JSON envelope (`{ success: true, data }` or `{ success: false, error: { code, message } }`).

- `GET /api/health` — Server status, MySQL connectivity, and Gemini readiness
- `POST /api/auth/signup`, `POST /api/auth/signin`, `GET /api/auth/me`, `POST /api/auth/forgot-password`, `POST /api/auth/reset-password`
- `GET / PUT / DELETE /api/profile` — User profile, settings preferences, and permanent account deletion
- `GET /api/dashboard/summary` — Real MySQL counts and recent items
- `POST /api/uploads/image` — Multipart image upload (`file`, `bucket`) with magic-byte validation
- `GET / POST /api/brands` & `GET / PUT / DELETE /api/brands/:id`
- `GET / POST /api/products` & `GET / PUT / DELETE /api/products/:id`
- `GET / POST /api/campaigns`, `GET / PUT / DELETE /api/campaigns/:id`, `POST /api/campaigns/:id/duplicate`
- `POST /api/ai/analyze-product` — Multimodal product analysis
- `POST /api/ai/generate-campaign` — Structured 16-section campaign generation
- `POST /api/ai/regenerate-section` — Single-section regeneration with refinement instructions
