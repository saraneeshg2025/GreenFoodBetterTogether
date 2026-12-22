# CampusSync security checklist

- Hash passwords with Argon2id or bcrypt and never store plaintext passwords.
- Use secure HTTP-only session cookies and CSRF protection for cookie-authenticated mutations.
- Derive roles and college tenant ownership from server-side sessions, never from client prices, roles, IDs, or payment status.
- Enforce college-level row access in every service and database policy.
- Validate all inputs with strict schemas on both client and server.
- Use parameterized ORM queries and escape rendered user content.
- Apply login throttling and API rate limiting with Redis in deployment.
- Use signed, short-lived password reset tokens and verified email domains or institution approval.
- Verify payment webhook signatures and reconcile payment state only in the backend.
- Never collect or store card numbers, CVVs, UPI PINs, API keys, or database secrets in the frontend.
- Scan and validate uploads; store objects outside the web root with signed delivery URLs.
- Add security headers, HTTPS-only cookies, CSP, HSTS, and restrictive CORS.
- Write audit logs for authorization, account, order, payment, and admin actions.
- Perform backups, disaster recovery tests, dependency scanning, penetration testing, and log monitoring.
- Enforce IDOR tests across users and colleges and privilege-escalation tests across roles.

This prototype uses in-memory UI demo data only. It does not provide production authentication, payment processing, database isolation, audit storage, or live delivery tracking.
