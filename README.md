# CampusSync

CampusSync is a premium campus food ecosystem demo built with Next.js, TypeScript, Tailwind CSS, Lucide, and Framer Motion.

## Run locally

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`.

## Demo routes

- `/` - Landing page
- `/login` and `/register` - Authentication screens
- `/student` - Student dashboard
- `/restaurants` - Restaurant discovery
- `/group/create` - Group creation workflow
- `/group/room` - Shared group ordering room
- `/cart`, `/checkout`, `/tracking` - Purchase and tracking screens
- `/orders`, `/rewards`, `/profile`, `/support` - Student services
- `/restaurant`, `/delivery`, `/admin` - Partner and operations screens

All data in this demonstration is fictional. Restaurant photography is sourced from Unsplash and restaurant, account, transaction, and analytics values are simulated.

## Production work remaining

The current release is a polished functional frontend prototype. Before production use, connect PostgreSQL/Prisma, secure authentication, server-side RBAC, payment gateway webhooks, object storage, Redis rate limiting, and the Swiggy MCP adapter. MCP credentials and actual tool schemas must be verified before integration. No real Swiggy ordering or payment service is represented.
