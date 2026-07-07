# ShopNest (CBNK) — MERN E-Commerce Platform

A full-stack e-commerce application built with MongoDB, Express, React, and Node.js. Includes user authentication, product browsing by category, cart & checkout, Razorpay payments, Cloudinary image uploads, an admin dashboard, and order management.

---

## Tech Stack

**Frontend**
- React 18 + React Router
- Redux Toolkit (cart state)
- FontAwesome icons

**Backend**
- Node.js + Express
- MongoDB + Mongoose
- JWT authentication
- Bcrypt password hashing
- Cloudinary (product image storage)
- Razorpay (payments)
- Nodemailer / Gmail (OTP & order emails)

---

## Project Structure

```
.
├── backend
│   ├── config          # DB & Cloudinary config
│   ├── controllers      # Route logic (auth, orders, payments, products, analytics)
│   ├── middleware       # Auth & admin guards
│   ├── models           # Mongoose schemas (User, Product, Order, Review)
│   ├── routes            # Express routers
│   ├── seed.js            # Database seeding script
│   ├── server.js          # App entry point
│   └── utils/sendEmail.js
└── frontend
    ├── src
    │   ├── admin        # Admin dashboard pages
    │   ├── components    # Shared UI components
    │   ├── context        # AuthContext (user session)
    │   ├── config          # Central API URL config
    │   ├── pages            # Public-facing pages
    │   ├── redux             # Cart slice & store
    │   └── styles
    └── public
```

---

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB (local or Atlas)
- npm

### 1. Clone the repo
```bash
git clone <your-repo-url>
cd <repo-folder>
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/shopnest
JWT_SECRET=your_jwt_secret

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Razorpay
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

# Gmail (OTP / order emails)
GMAIL_USER=your_email@gmail.com
GMAIL_PASS=your_email_app_password

# Admin seed user (used only by seed.js)
ADMIN_SEED_PASSWORD=change_this_password

# Set to "true" to skip real Razorpay & Gmail calls during local/dev testing
TEST_MODE=true
```

Run the backend:
```bash
npm start
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

Create a `.env` file in `frontend/`:
```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_RAZORPAY_KEY_ID=test
```

Run the frontend:
```bash
npm start
```

The app will be available at `http://localhost:3000`, and the API at `http://localhost:5000`.

---

## Seeding the Database

To populate the database with an initial admin user and sample products:

### Docker development
```bash
docker exec -it backend node seed.js
```

### Kubernetes deployment
```bash
kubectl exec -it pod/backend-8485f579d7-kdxwc -- node seed.js
```
> Replace `backend-8485f579d7-kdxwc` with your current backend pod name (run `kubectl get pods` to find it — pod names change on redeploy).

**Note:** Seeding wipes existing users and products (`deleteMany()`), so re-run only when you want a full reset. After reseeding, clear your browser's cart (`localStorage`) since old cart items will reference deleted product IDs.

---

## Test Mode

When `TEST_MODE=true` in the backend `.env`:
- **Payments** skip real Razorpay calls — orders are created and verified instantly with fake IDs.
- **Emails** (OTP, order confirmations) are printed to the backend console instead of actually being sent via Gmail.

This lets you test the full signup → shop → checkout flow without real Razorpay or Gmail credentials. Set `TEST_MODE=false` and provide real credentials before deploying to production.

---

## Features

- User registration/login with JWT auth
- Welcome OTP email on signup
- Product browsing by category (Electronics, Fashion, Accessories, Home)
- Product search within Shop and category pages
- Cart with quantity controls (persisted in `localStorage`)
- Checkout with shipping address form
- Razorpay payment integration (with test-mode bypass)
- Order history for logged-in users
- Stock validation & automatic stock deduction on order placement
- Admin dashboard: manage products, orders, and users
- Order status updates (Pending → Shipped → Delivered)
- Cloudinary-hosted product images

---

## API Overview

| Route | Method | Description |
|---|---|---|
| `/api/auth/register` | POST | Register a new user |
| `/api/auth/login` | POST | Log in |
| `/api/auth/users` | GET | List all users (admin) |
| `/api/products` | GET | List all products |
| `/api/products/:id` | GET | Get a single product |
| `/api/products` | POST | Create a product (admin) |
| `/api/products/:id` | PUT | Update a product (admin) |
| `/api/products/:id` | DELETE | Delete a product (admin) |
| `/api/orders` | POST | Place an order |
| `/api/orders/myorders` | GET | Get logged-in user's orders |
| `/api/orders` | GET | Get all orders (admin) |
| `/api/orders/:id/status` | PUT | Update order status (admin) |
| `/api/payment/order` | POST | Create a Razorpay order |
| `/api/payment/verify` | POST | Verify a Razorpay payment |
| `/api/analytics` | GET | Dashboard stats (admin) |

A full Postman collection is included: `ShopNest_Postman_Collection.json`.

---

## Security Notes

- Never commit real API keys, Razorpay secrets, or Gmail app passwords — keep them in `.env` (gitignored).
- Rotate any credentials that were ever committed to source control or exposed in frontend code.
- `TEST_MODE` should always be `false` in production.

---

## License

This project is for educational/personal use. Update this section with your preferred license before public release.
