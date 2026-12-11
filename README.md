# VisionX Innovations — Next-Generation AI & Smart Technology Platform

**Tagline:** *Empowering Vision. Enhancing Reality.*  
**Official Business Email:** `innovationvisionx@gmail.com`

## Overview
Full-stack Next.js 16 (App Router, TypeScript, Tailwind CSS) enterprise platform featuring:
- Interactive 3D WebGL experiences (`Three.js`, `@react-three/fiber`, `@react-three/drei`) with mobile optimization & reduced-motion / 2D fallback
- Cinematic GSAP + Framer Motion transitions, glassmorphism UI, optional Web Audio sound feedback (disabled by default), and Bilingual **English / Arabic (RTL)** toggle
- **7 Technology Service Divisions** (`/services`, `/services/ai`, `/services/software`, `/services/mobile`, `/services/smart-tech`)
- **Products & Innovation Lab** (`/products`) showcasing VisionX Smart Glasses (`Concept`), VisionX Smart Hub (`Development`), X-Translate (`Beta`), XORA (`Development`), and BeautyBook (`Beta`)
- **6-Step Interactive Project Configuration Wizard** (`/start-project`) with file uploads, multi-currency support (`USD`, `SAR`, `AED`, `INR`), and Reference ID generation
- **Multi-Channel Communication & Booking System** (`/book-consultation`, `/contact`): Voice Call booking, Video Call booking (Google Meet / Zoom), Browser Voice Message recorder, Contact Form, and configurable WhatsApp Business integration
- **AI Chatbot & Voice AI Orb Assistant** (`FloatingAiAssistant`) backed by `/api/ai/chat`, Web Audio frequency-reactive Voice Orb, Speech-to-Text, Text-to-Speech, human escalation, and structured project conversion
- **Customer Portal** (`/dashboard`) & **Enterprise Admin Console** (`/admin`) with RBAC, Zod validation, rate limiting, and honeypot spam protection

## Local Setup & Running
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env` (copy from `.env.example` if needed) and initialize the database:
   ```bash
   npx prisma generate
   npx prisma migrate deploy
   ```
3. Run development server:
   ```bash
   npm run dev
   ```

## Production Deployment (Vercel)

The repository is configured for Vercel with Prisma Postgres. The build runs
`prisma migrate deploy` before `next build`, and Vercel supplies `PRISMA_DATABASE_URL`
through the connected Prisma Postgres integration.

Configure `JWT_SECRET`, `ADMIN_BOOTSTRAP_EMAIL`, and
`ADMIN_BOOTSTRAP_PASSWORD` in Vercel before the first deployment. Optional
AI, SMTP, Google Meet, Zoom, and WhatsApp settings can be added after the
initial deployment.

Customer uploads require durable object storage. Vercel's serverless filesystem
uses private Vercel Blob storage. Create a Blob store in Vercel and add
`BLOB_READ_WRITE_TOKEN` to the project environment variables before accepting
document or voice-message uploads.

## Alternative Deployment (Render)

The project includes a Docker image definition and a Render Blueprint. It runs as a Next.js server, keeps the SQLite database and customer uploads on a persistent disk, and creates/updates the database schema on startup.

1. Push this project to a private GitHub repository. Do not commit `.env`; `.gitignore` excludes it.
2. In Render, create a Blueprint from that repository and review the selected `standard` web service plan plus the 1 GB persistent disk before creating resources. Render currently charges for paid compute and persistent storage; check the current [Render pricing](https://render.com/pricing) before confirming.
3. Enter `ADMIN_BOOTSTRAP_EMAIL` and a strong `ADMIN_BOOTSTRAP_PASSWORD` as secrets during setup. Render generates `JWT_SECRET` automatically.
4. Set `OPENAI_API_KEY` and SMTP credentials to turn on real AI replies and email delivery. Google Meet, Zoom, and WhatsApp remain optional until their credentials or verified business number are available.
5. After the first deploy, open the service URL and sign in at `/login`; the service URL is used automatically for metadata, robots, and sitemap URLs.

The current SQLite and file-upload setup uses one persistent-disk-backed instance. Render persistent disks require a paid web service and do not support horizontal scaling; move the database to managed PostgreSQL and uploads to object storage before scaling to multiple instances.

## Required External Service & API Configuration
All external services are configured via `.env` (never hardcoded in frontend code):

1. **AI Provider (`OPENAI_API_KEY`)**:
   - Set `OPENAI_API_KEY`, `AI_BASE_URL` (default `https://api.openai.com/v1`), and `AI_MODEL` (default `gpt-4o-mini`).
   - When unset, the AI Assistant transparently reports setup is required instead of faking AI responses.
2. **Email Notifications (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`)**:
   - Configure SMTP credentials (e.g., Google Workspace / Gmail App Password for `innovationvisionx@gmail.com` or Resend/SendGrid SMTP) so confirmations and admin notifications dispatch automatically. All email attempts are logged in `EmailLog`.
3. **WhatsApp Business (`NEXT_PUBLIC_WHATSAPP_NUMBER`)**:
   - Set your verified business WhatsApp number in E.164 digits without `+` (or update it inside `/admin` -> *Catalog, Products & Settings*). No placeholder phone number is invented when unset.
4. **Google Meet & Zoom Auto-Links (Optional)**:
   - Set `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN` for automatic Google Calendar Meet link provisioning.
   - Set `ZOOM_ACCOUNT_ID`, `ZOOM_CLIENT_ID`, `ZOOM_CLIENT_SECRET` for automatic Zoom Server-to-Server OAuth meeting provisioning.
   - When unconfigured, video bookings are saved with status `LINK_PENDING` so the team can attach a verified link from `/admin`.
5. **Database**:
   - Vercel uses Prisma Postgres and applies the committed migrations during the build.
   - The included Render Blueprint uses SQLite at `file:/app/storage/visionx.db` on its persistent disk. Use a separate deployment configuration for that database provider.
6. **Authentication & Admin Bootstrap**:
   - Set `JWT_SECRET` to a randomly generated secret with at least 32 characters. Session creation and verification fail if it is missing or too short.
   - Set both `ADMIN_BOOTSTRAP_EMAIL` and `ADMIN_BOOTSTRAP_PASSWORD` before the first database seed to create the initial administrator. The application does not create a default admin account.
