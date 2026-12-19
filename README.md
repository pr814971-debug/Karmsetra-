# KarmSetra Marketplace MVP

Responsive Next.js marketplace prototype for discovering skilled local professionals, viewing digital skill profiles and work samples, requesting bookings, and exploring career opportunities.

## Included in this package
- Public landing page with skill/category search
- Professional directory with category and city filters
- Professional profile pages with skills, work-sample previews, indicative starting prices, call and booking request
- Booking request demo flow and local dashboard
- Professional profile draft form
- Sample jobs for local and remote work
- Supabase SQL schema for profiles, skills, portfolio media, services, bookings, reviews, companies, jobs, applications, commission rules/ledger and reports
- Mobile responsive design

## Honest implementation status
This is a usable front-end MVP/demo. Sample professionals and jobs are demo data. Booking requests, profile drafts and status changes are stored in the current browser's localStorage only. They are NOT shared with another user/device, no real OTP/SMS/email is sent, and no payment or commission is collected. Portfolio upload, identity verification, real customer-authenticated reviews, company hiring, admin panel, payment settlement, maps and production moderation still require backend integration and testing.

## Run locally
1. Install Node.js on a computer or use a cloud coding environment such as GitHub Codespaces from a supported browser.
2. Extract the ZIP and run `npm install`, then `npm run dev`.
3. Open the local preview URL shown by Next.js.

## Connect Supabase
1. Create a Supabase project.
2. Run `supabase/schema.sql` in the Supabase SQL Editor.
3. Copy `.env.example` to `.env.local` and add the Supabase project URL and anon/public key.
4. Implement server-side APIs/actions for booking, uploads, verification, commission calculation and admin tasks. Keep service-role secrets on the server only.

## Commission design recommendation
For the initial pilot, start with a transparent percentage or fixed platform fee on completed, platform-tracked bookings. Publish the fee before confirmation, calculate it server-side, and issue professional payout statements. If customers call and pay professionals directly, the platform cannot reliably verify the final amount or collect commission; use in-app booking/payment or a disclosed lead fee instead. Validate applicable tax, consumer protection, payment aggregator, privacy and labour requirements before launch.

## Production launch checklist
- OTP login, role-based access, secure server-side authorization
- Verified phone and professional identity checks with consent and safe document retention
- Upload storage with file size/type limits and moderation
- Booking acceptance, cancellation, completion evidence and dispute flow
- Reviews restricted to verified completed bookings
- Commission ledger, payment gateway, refunds and payout reconciliation
- Admin console, fraud reports, audit logs, rate limits and backups
- Terms, privacy policy, fee disclosure, grievance contact and legal review
- Accessibility, mobile testing, security review and monitoring

## Firebase migration
The UI and domain model are not tightly coupled to Supabase. If you later choose Firebase, replace the data/auth adapter and map the same entities (profiles, portfolio, services, bookings, reviews, jobs and commission ledger) to Firestore/Storage/Auth.
