This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## About The App 
Simple quoting and invoicing for Australian residential cleaning businesses.

BookMyClean is a SaaS application designed to help independent cleaners and small cleaning businesses streamline their quoting and invoicing workflows. Create professional quotes, send them to customers, convert accepted quotes into invoices, and track payments — all from one place.

🚧 Status: In development

Overview

Many small cleaning businesses rely on spreadsheets, manual calculations, and disconnected tools to manage quotes and invoices.

BookMyClean aims to simplify this process with a purpose-built platform that makes managing customer documents faster, easier, and more professional.

The project is being developed with a focus on usability, maintainability, security, and modern full-stack engineering practices.

Features

Planned

Customer Management — Maintain customer profiles, contact details, and property information.

Quote Builder — Create customised cleaning quotes with service line items, pricing, and optional extras.

Professional Documents — Generate branded PDF quotes and invoices.

Quote Approval — Allow customers to review and approve quotes online.

Invoice Management — Convert accepted quotes into invoices and manage payment statuses.

Payment Tracking — Track outstanding balances and recorded payments.

GST Support — Configurable Australian GST handling and business details.

Business Settings — Customise branding, business information, and payment terms.

Multi-Tenant Architecture — Securely isolate business data between accounts.

Tech Stack

Technology

Purpose

Next.js

Application framework

React

User interface

TypeScript

Type safety

Tailwind CSS

Styling

shadcn/ui

UI components

Supabase

PostgreSQL database and authentication

Stripe

Payment processing

Resend

Transactional emails

React PDF

Document generation

Vitest

Unit and integration testing

Playwright

End-to-end testing

Vercel

Deployment

Architecture

BookMyClean is being designed as a modular monolithic application using Next.js and Supabase.

Core application modules include:

- Customers
- Quotes
- Invoices
- Payments
- Business Settings
- Document Generation

Prerequisites
Node.js (LTS)
npm
Git
Supabase account


## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
