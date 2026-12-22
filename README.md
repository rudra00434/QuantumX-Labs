<div align="center">

# QuantumX Labs 

<img width="500" height="500" alt="quantumx_labs_logo_under_1mb" src="https://github.com/user-attachments/assets/3b766dfb-2799-499e-9155-ad4f87b5d88e" />

</div>

Premium, responsive studio website for QuantumX Labs. The frontend is a Vite + React single-page experience with hash-style section navigation, reusable visual primitives, reduced-motion support, and a lightweight Express API starter for contact inquiries.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

To run the API starter separately:

```bash
npm run server
```

The API exposes `GET /api/health` and a validated `POST /api/contact` endpoint. Database, email delivery, rate limiting, and secure file-upload flows should be connected with real provider credentials before production launch; placeholders intentionally remain visibly non-production.

## Project notes

- `src/main.jsx` contains the route-aware React shell and composable content sections.
- `src/index.css` contains the semantic design tokens, responsive system, and motion rules.
- `server/index.js` is a minimal backend seam for connecting a real persistence and mail layer.
- `public/robots.txt` is a placeholder and should be updated with the final canonical domain.

## Production checklist

1. Replace placeholder email and social URLs.
2. Connect `/api/contact` to PostgreSQL/Prisma and a mail provider.
3. Add CSRF protection, rate limiting, spam filtering, and server-side validation.
4. Replace placeholder legal copy and add a real sitemap/canonical URL.
5. Add project imagery and approved case-study data before publication.
