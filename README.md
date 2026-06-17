# Personal Health Dashboard

Production-ready Next.js 15 health record dashboard with Prisma/PostgreSQL, pgvector-ready report chunks, S3-compatible encrypted file storage, NextAuth, AI report extraction, OCR hooks, organ dashboards, trend charts, and Docker deployment.

## Modules
- Dashboard, Timeline, Reports, AI Doctor, Pancreas, Heart, Blood, Hormones, Vitamins, Settings.
- Upload API extracts PDF text, sends conservative medical extraction to GPT-5, stores structured lab values, source reports, confidence, and summaries.
- Chat API answers only from stored records, cites source filenames, and returns a confidence score.

## Run
```bash
cp .env.example .env
docker compose up --build
npx prisma migrate dev
```
