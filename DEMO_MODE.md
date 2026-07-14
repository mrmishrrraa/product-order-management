# Demo Mode Configuration

This frontend has been converted to **fully functional demo mode** with NO API calls required. All data is now served from mock data included in the application.

## What Changed

### 1. Mock Data Storage
- **File**: `/lib/mock-data.ts`
- Contains: Users, Products, Orders with realistic sample data
- No external API calls needed - everything runs locally

### 2. Authentication System
- Uses mock user credentials (stored in memory)
- Validates against mock data
- Issues demo tokens (no backend verification needed)
- Fully working login/register with mock users

### 3. Product Management
- Admin can view/edit/delete products from mock data
- All product data is loaded from mock source
- No API integration required

### 4. Customer Features
- Shop displays mock products
- Shopping cart works with local state management (Zustand)
- Orders are simulated and displayed from mock data
- Customer can place orders (stored in Zustand state)

### 5. Removed API Calls From
- Authentication endpoints → Mock validation
- Product endpoints → Mock data
- Orders endpoints → Mock data
- Users endpoints → Mock data

## Demo Credentials

### Admin Account
- Email: `admin@gmail.com`
- Password: `admin123`
- Role: ADMIN

### Customer Account
- Email: `rahul@gmail.com`
- Password: `123456`
- Role: CUSTOMER

Or register a new customer account - all registrations work with mock data.

## Mock Data Included

### Products (8 items)
1. Laptop Pro 15 - $1,299.99
2. Wireless Mouse - $29.99
3. USB-C Hub - $49.99
4. Mechanical Keyboard - $129.99
5. Monitor 4K - $349.99
6. Webcam HD - $79.99
7. Phone Stand - $14.99
8. USB Cable Set - $19.99

### Orders (2 sample orders)
- Order #1: 2 items - $1,359.97 (Delivered)
- Order #2: 1 item - $129.99 (Processing)

### Users (2 demo users)
- Admin User
- Rahul Kumar (Customer)

## Pages Status

### Authentication Pages ✓
- `/login` - Works with mock validation
- `/register` - Works with mock registration

### Admin Pages ✓
- `/admin/products` - Shows mock products with delete functionality
- `/admin/products/new` - Add new products (stored in state)
- `/admin/products/[id]/edit` - Edit products
- `/admin/orders` - Shows mock orders
- `/admin/users` - Shows mock users
- `/admin/analytics` - Displays mock statistics

### Customer Pages ✓
- `/shop` - Displays all mock products
- `/shop/[id]` - Product detail page
- `/cart` - Shopping cart with mock data
- `/orders` - Customer's mock orders

### Dashboard ✓
- `/dashboard` - Role-based dashboard showing quick links

## How to Integrate with Real Backend

When you're ready to connect to your Spring Boot backend:

1. Update `/lib/api-client.ts` to use your backend URL
2. Uncomment API calls in each page
3. Remove mock data imports
4. Your backend should return the same data structure as the mock data

All pages are designed to be easily switched to real API calls.

## Running the Application

```bash
# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Open in browser
http://localhost:3000
```

The application is fully functional in demo mode without any backend requirements!
