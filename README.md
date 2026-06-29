# PharmaCare – Online Pharmacy Management System

## Overview

PharmaCare is a full-stack web application built with the MERN stack for modern pharmacy management. It includes customer-facing shopping, advanced medicine search, secure order management, prescription upload flow, and a complete admin dashboard.

## Features

- JWT Authentication with registration, login, password reset, role-based access, and email verification
- Medicine browsing, search, filters, categories, and detailed product pages
- Shopping cart, wishlist, coupon handling, shipping and GST calculation
- Checkout with Razorpay, order tracking, invoice download, and payment history
- Prescription upload, admin prescription verification, and prescription-only product lock
- Admin panel with analytics, medicine management, customer management, order status updates, coupons, stock alerts, and reports
- Responsive interface with Tailwind CSS, Framer Motion, and modern UI design
- Secure backend with Helmet, rate limiting, validation, CORS, JWT, bcrypt, and file sanitization

## Folder Structure

- `client/` - React frontend
- `backend/` - Node.js Express API
- `backend/config/` - database and cloudinary config
- `backend/controllers/` - request handlers
- `backend/models/` - MongoDB schemas
- `backend/routes/` - API routes
- `backend/middleware/` - auth, error handling, file uploads
- `backend/utils/` - helpers and email

## Installation

### Frontend

```bash
cd pharmacare/client
npm install
npm run dev
```

### Backend

```bash
cd pharmacare/backend
npm install
npm run dev
```

## Environment

Create `.env` files using `.env.example` in both `client` and `backend`.

## Seed Data

```bash
cd pharmacare/backend
node seed.js
```

## Deployment

- Build frontend: `npm run build`
- Start backend with `npm start`
- Configure production environment variables and MongoDB Atlas URI

## Testing

- Use API testing tools like Postman or Insomnia
- Confirm frontend runs at `http://localhost:5173`
- Confirm backend runs at `http://localhost:5000`
