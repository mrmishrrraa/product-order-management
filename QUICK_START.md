# Quick Start Guide - Product Management System

## About This Application

This is a fully functional **demo frontend** for a Product Order Management System. It runs entirely in your browser with **NO backend API required**. Perfect for showcasing features and testing UI/UX.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- pnpm package manager (or npm/yarn)

### Installation & Running

```bash
# Navigate to project directory
cd /vercel/share/v0-project

# Install dependencies
pnpm install

# Start development server
pnpm dev

# Open browser
http://localhost:3000
```

The application will be available at `http://localhost:3000`

---

## 👤 Login Credentials

### Admin Account
```
Email: admin@gmail.com
Password: admin123
```

### Customer Account
```
Email: rahul@gmail.com
Password: 123456
```

### Create New Account
You can also click "Create one" on login page to register a new customer account.

---

## 📋 Features & Pages

### For Admin Users

**Dashboard** (`/dashboard`)
- Overview of all admin features
- Quick links to products, orders, users, analytics

**Products Management** (`/admin/products`)
- View all products (8 demo products included)
- Add new products
- Edit existing products
- Delete products
- See stock levels and pricing

**Orders Management** (`/admin/orders`)
- View all customer orders
- See order status and total amounts
- Track customer purchases

**Users Management** (`/admin/users`)
- View all registered users
- See user roles (ADMIN, CUSTOMER)
- View email addresses

**Analytics Dashboard** (`/admin/analytics`)
- Total products count
- Total orders count
- Total users count
- Total revenue calculated

### For Customer Users

**Dashboard** (`/dashboard`)
- Welcome message with personalized greeting
- Quick link to shop
- Link to view orders
- Link to shopping cart

**Shop** (`/shop`)
- Browse all 8 demo products
- Search products by name
- View product details
- Add items to cart
- See stock availability

**Product Details** (`/shop/[id]`)
- Full product information
- High-quality product image placeholder
- Price and stock status
- Quantity selector
- Add to cart button
- Shipping & return information

**Shopping Cart** (`/cart`)
- View all items in cart
- Adjust quantities
- Remove items
- See total price
- Proceed to checkout
- Cart persists during session

**My Orders** (`/orders`)
- View order history
- See order amounts
- Track order status
- View order dates

---

## 📦 Demo Data Included

### 8 Sample Products
1. **Laptop Pro 15** - $1,299.99 (25 in stock)
2. **Wireless Mouse** - $29.99 (150 in stock)
3. **USB-C Hub** - $49.99 (80 in stock)
4. **Mechanical Keyboard** - $129.99 (45 in stock)
5. **Monitor 4K** - $349.99 (15 in stock)
6. **Webcam HD** - $79.99 (60 in stock)
7. **Phone Stand** - $14.99 (200 in stock)
8. **USB Cable Set** - $19.99 (300 in stock)

### Sample Orders
- Order #1: Laptop + 2 Mouse sets = $1,359.97 (Delivered)
- Order #2: Mechanical Keyboard = $129.99 (Processing)

---

## 🎨 UI Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Role-based Navigation**: Different menus for admin vs customer
- **Forms & Validation**: Proper form handling with error messages
- **Loading States**: Visual feedback during data loading
- **Table Views**: Easy-to-read tables for products, orders, users
- **Icons & Emojis**: Visual indicators for products and sections
- **Color Coding**: Status badges (green=success, blue=info, red=error)
- **Dark Navbar**: Professional header with user info and logout

---

## 🔐 Authentication System

### How It Works
1. Enter email and password
2. System validates against 2 demo users (stored in `/lib/mock-data.ts`)
3. On success, JWT-like token stored in browser cookies
4. Token used for session persistence
5. Logout clears token and returns to login

### Security Notes (Demo Only)
- Passwords are stored in mock data (NOT production safe)
- Tokens are simple mock tokens (NOT cryptographic)
- No actual backend validation
- For production: Replace with real authentication

---

## 🛒 Shopping Cart

### Features
- Add products with custom quantities
- Adjust quantities after adding
- Remove items
- Real-time total calculation
- Persist during session
- Checkout button (simulates order)

### Try This
1. Login as customer (rahul@gmail.com / 123456)
2. Click "Start Shopping"
3. Click on a product to see details
4. Click "Add to Cart"
5. Adjust quantity if needed
6. Click cart icon in navbar
7. Review and checkout

---

## 🏢 Admin Features

### Try This
1. Login as admin (admin@gmail.com / admin123)
2. Click "View Products"
3. Try adding a new product
4. Click edit on any product
5. Click delete (after confirmation)
6. Check "Orders" to see sample orders
7. Check "Users" to see registered users
8. Check "Analytics" to see stats

---

## 📁 Project Structure

```
/vercel/share/v0-project/
├── app/
│   ├── login/              # Login page
│   ├── register/           # Registration page
│   ├── dashboard/          # Main dashboard
│   ├── admin/              # Admin pages
│   │   ├── products/       # Product management
│   │   ├── orders/         # Order management
│   │   ├── users/          # User management
│   │   └── analytics/      # Analytics
│   ├── shop/               # Customer shop
│   ├── cart/               # Shopping cart
│   └── orders/             # Customer orders
├── components/             # Reusable components
├── lib/
│   ├── auth-store.ts       # Authentication state
│   ├── cart-store.ts       # Shopping cart state
│   ├── mock-data.ts        # All demo data
│   └── api-client.ts       # API configuration
└── package.json            # Dependencies
```

---

## 🔧 Key Technologies

- **Next.js 16**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Zustand**: Lightweight state management
- **Tailwind CSS**: Utility-first styling
- **shadcn/ui**: Component library
- **js-cookie**: Cookie management

---

## 🚀 Future Integration

When ready to connect to your Spring Boot backend:

1. Update `NEXT_PUBLIC_API_URL` in `.env.local`
2. Update API calls in pages from mock data to `apiClient`
3. Backend should return same data structure as mock data
4. All pages will automatically work with real backend

---

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
# Use a different port
pnpm dev -- -p 3001
```

### Dependencies Not Installing
```bash
# Clear cache and reinstall
rm -rf node_modules
pnpm install
```

### Login Not Working
- Check browser cookies are enabled
- Try refreshing the page
- Verify you're using correct demo credentials

### Products Not Showing
- Page may be loading (see spinner)
- Try refreshing if data doesn't load
- Check browser console for errors

---

## 📧 Demo Credentials Quick Reference

| Type | Email | Password |
|------|-------|----------|
| Admin | admin@gmail.com | admin123 |
| Customer | rahul@gmail.com | 123456 |
| New User | Any email | Any password |

---

## ✨ What You Can Do

✓ Create admin and customer accounts
✓ Browse 8 sample products
✓ Add items to shopping cart
✓ Manage product inventory
✓ View orders and customers
✓ See analytics and statistics
✓ All without any backend setup!

---

Enjoy exploring the Product Management System! 🎉
