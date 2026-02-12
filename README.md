# MarketNest – Full Stack Marketplace

MarketNest is a full-stack marketplace application where:

- **Brands (Sellers)** can add, edit, and manage products
- **Users (Buyers)** can browse products and manage their cart

---

## Features

### Authentication
- Signup & Login using Supabase Auth
- Role-based access:
  - User (Buyer)
  - Brand (Seller)

---

### Buyer Features
- View all products
- Product detail page
- Add to cart
- Increase / decrease quantity
- Remove items from cart

---

### Brand Features
- Add new products
- View own products
- Edit products
- Delete products

---

## Tech Stack

Frontend:
- React (Vite)
- React Router

Backend:
- Supabase
  - Authentication
  - PostgreSQL Database

---

## Database Tables

### profiles
- id (uuid)
- name (text)
- role (user / brand)

### products
- id
- name
- price
- description
- image_url
- brand_id

### cart
- id
- user_id
- product_id
- quantity

---

## Project Structure

src/
├── Login.jsx
├── Signup.jsx
├── UserDashboard.jsx
├── BrandDashboard.jsx
├── CartPage.jsx
├── ProductDetail.jsx
├── ProtectedRoute.jsx
└── supabase.js

## Setup Instructions

Clone the repository:

git clone https://github.com/DEEKarma369/marketnest.git

Install dependencies:

npm install

Run the project:

npm run dev

## Author

Deekshitha Vegesana
