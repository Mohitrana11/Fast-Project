# Fast Project (E-commerce scaffold)

This repository is a simple Node.js / Express scaffold for an e-commerce project with JWT authentication, products, orders and coupons.

Quick start

1. Copy `.env.example` to `.env` and set the values (MongoDB connection and JWT secret).
2. Install dependencies:

```bash
npm install
```

3. Run in development (requires nodemon):

```bash
npm run dev
```

API endpoints

- POST /api/v1/auth/register - register user
- POST /api/v1/auth/login - login
- GET /api/v1/auth/profile - get current user (requires Bearer token)

- GET /api/v1/products - list products
- POST /api/v1/products - create product (admin)

- POST /api/v1/orders - create order (authenticated)

- POST /api/v1/coupons - create coupon (admin)

Notes

- This is a minimal scaffold. Add validation, rate limiting, uploads, and production-ready error handling as needed.
