# Therapy Center Management Frontend

## Setup
```bash
npm install
npm run dev
```

## API Base URL
Default:
`https://localhost:7057/api`

You can change it in `src/api/http.js` or by creating `.env`:

```env
VITE_API_BASE_URL=https://localhost:7057/api
```

## Features covered
- Login / Signup
- Role-based routing
- Admin: users, doctors, therapies, slots, appointments, findings
- Patient: booking, appointments, reports, payments
- Doctor: appointments, findings
- Receptionist: appointment monitoring, patient search, booking UI

## Important note
The backend appointment-create controller resolves the patient from the authenticated JWT user. The receptionist booking screen is included in the frontend, but true receptionist-side offline booking may require a small backend fix.
