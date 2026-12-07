# Mahajan Multispeciality Dental & Facial Esthetic Center

Patient-first dental and facial esthetic clinic website for **Sadar Bazar, Agra Cantt**.

## 1. Editing Clinic Content (`/src/data/site.ts`)
All editable content is stored in `/src/data/site.ts`:
- Clinic contact details, address, and Google rating (`CLINIC_INFO`)
- Split-shift weekly hours (`CLINIC_HOURS`)
- Dental & facial esthetic categories (`DENTAL_TREATMENTS`, `FACIAL_ESTHETICS_CATEGORY`)
- Doctor profiles & TODO credentials (`DOCTORS`)
- Verbatim Google reviews (`GOOGLE_REVIEWS`)
- FAQs and Patient Care Tips (`FAQ_ITEMS`, `PATIENT_CARE_TIPS`)

Before publishing, review all copy and doctor credentials against applicable **Dental Council** advertising guidelines. Keep `compliance.enableBeforeAfterGallery` set to `false` unless permitted and written patient consent is on file.

## 2. Optional Google Sheets Webhook & Gemini API Key
- **Google Apps Script Webhook**: Deploy a Google Apps Script web app that appends POST JSON payloads to a Google Sheet, then paste its URL into `CLINIC_INFO.integrations.bookingWebhookUrl` in `/src/data/site.ts`. Appointment submissions will post there and open WhatsApp (`+91 98374 46288`).
- **Gemini Key (Optional)**: The Smile & Skin Planner works 100% locally via `/src/lib/planner.ts`. When running the Express server (`server.ts`) with `GEMINI_API_KEY` set in the environment, `/api/planner-enhance` optionally refines the preview wording and silently falls back to the local generator on any failure.

## 3. Deploying
- **Static hosting (Netlify / Vercel)**:
  - Build command: `npm run build`
  - Publish / Output directory: `dist`
  - The Smile & Skin Planner automatically runs in deterministic local mode on static hosts.
- **Full-stack Node hosting**:
  - Build: `npm run build`
  - Start: `npm start` (`NODE_ENV=production`)
