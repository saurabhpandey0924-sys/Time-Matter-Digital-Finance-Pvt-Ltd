# Time Matter Digital Finance Pvt. Ltd.

Production frontend for **Time Matter Digital Finance Pvt. Ltd.** built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS**.

## Key Features

- **5 Core Loan Verticals:** Personal Loan, Business Loan, Home Loan, Mortgage Loan (LAP), and Car Loan.
- **Smart EMI & KYC Eligibility Engine:** Dynamic reducing-balance EMI calculation, FOIR-based maximum loan cap, PAN format validation, UIDAI Verhoeff Aadhaar checksum verification & masking (`XXXX-XXXX-1234`), and Recharts amortization visual.
- **Online Loan Application (`/apply`) & Customer Portal (`/customer`):** Multi-field Zod validation, live underwriting preview, status tracking pipeline, and KYC/Salary Receipt Vault with auto-fetch.
- **Agent / Employee CRM Dashboard (`/agent`):** View online customer applications, submit walk-in customer entries (`Agent Fill-Up Form`), inspect auto-fetched salary receipts, download individual documents or full Customer Dossiers, and export filtered CSV reports.
- **Admin & Social Sync Console (`/admin`):** Manage dynamic loan rate/FOIR rules, publish/manage Instagram & Facebook feed updates (`#social`), review onboarding applications (`/join-us`), and inspect audit logs.
- **Multilingual & Accessible:** 6 languages (`English`, `हिन्दी`, `मराठी`, `ગુજરાતી`, `தமிழ்`, `తెలుగు`) powered by `Open Sans` + `Noto Sans` + `Noto Sans Meetei Mayek`, plus a dedicated Accessibility Menu.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```
