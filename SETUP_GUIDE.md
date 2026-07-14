# Setup Guide - Product Order Management System Frontend

This guide will help you get the Product Order Management System frontend up and running.

## Quick Start (Local Development)

### Prerequisites
- Node.js v18 or higher
- pnpm (recommended) or npm/yarn
- Spring Boot backend running at `http://localhost:8080`

### Step 1: Install Dependencies
```bash
cd /path/to/frontend
pnpm install
```

### Step 2: Configure Environment
Create `.env.local` in the project root:
```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

### Step 3: Start Development Server
```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Step 4: Test Login
Use demo credentials:
- **Admin**: admin@gmail.com / admin123
- **Customer**: rahul@gmail.com / 123456

---

## Backend API Setup Required

Ensure your Spring Boot backend has these endpoints:

### Authentication Endpoints
- `POST /api/auth/login` - Returns `{ token, user }`
- `POST /api/auth/register` - Returns `{ token, user }`

### Product Endpoints
- `GET /api/products` - Returns product list
- `GET /api/products/{id}` - Returns product details
- `POST /api/products` - Create (Admin only)
- `PUT /api/products/{id}` - Update (Admin only)
- `DELETE /api/products/{id}` - Delete (Admin only)

### Order Endpoints
- `POST /api/orders` - Create order
- `GET /api/orders` - List all orders (Admin)
- `GET /api/my-orders` - User's orders

### User Endpoints
- `GET /api/users` - List users (Admin)

### CORS Configuration
Ensure your backend allows CORS from frontend origin (e.g., localhost:3000).

---

## Deployment to Vercel

### Step 1: Push to GitHub
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### Step 2: Create Vercel Project
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Select the project root directory

### Step 3: Set Environment Variables
In Vercel project settings, add:
```
NEXT_PUBLIC_API_URL=https://your-backend-url.railway.app
```

### Step 4: Deploy
Click "Deploy" to deploy your frontend.

---

## Testing Checklist

### Authentication
- [ ] Login with admin credentials redirects to admin dashboard
- [ ] Login with customer credentials redirects to customer dashboard
- [ ] Registration creates new customer account
- [ ] Logout clears authentication

### Admin Features
- [ ] Can view all products in table
- [ ] Can add new product
- [ ] Can edit existing product
- [ ] Can delete product
- [ ] Can view all orders
- [ ] Can view all users
- [ ] Analytics dashboard loads

### Customer Features
- [ ] Can browse products with search
- [ ] Can click product to view details
- [ ] Can add product to cart
- [ ] Cart persists after refresh
- [ ] Can checkout and place order
- [ ] Can view order history
- [ ] Cart badge shows item count in navbar

---

## Troubleshooting

### "Failed to fetch products" Error
**Problem**: API connection error
**Solution**: 
- Verify backend is running at `http://localhost:8080`
- Check `NEXT_PUBLIC_API_URL` environment variable
- Check browser console for CORS errors
- Ensure backend CORS settings allow frontend origin

### Blank Page After Login
**Problem**: Dashboard fails to load
**Solution**:
- Check network tab for failed requests
- Verify backend endpoints exist
- Check token format in localStorage
- Clear cookies: `document.cookie = 'auth_token=; path=/;'`

### Cart Not Persisting
**Problem**: Cart items disappear after refresh
**Solution**:
- Check if localStorage is enabled
- Clear localStorage: `localStorage.removeItem('cart-storage')`
- Restart the application

### CORS Error
**Problem**: "Access to XMLHttpRequest blocked by CORS"
**Solution**: Configure Spring Boot:
```properties
cors.allowed-origins=http://localhost:3000,https://yourdomain.com
cors.allowed-methods=GET,POST,PUT,DELETE,OPTIONS
cors.allowed-headers=*
cors.allow-credentials=true
```

---

## Project Structure

```
app/
├── page.tsx                      # Root page (redirect logic)
├── layout.tsx                    # Root layout
├── login/page.tsx               # Login page
├── register/page.tsx            # Registration page
├── dashboard/
│   ├── page.tsx                 # Main dashboard (role-based)
│   └── layout.tsx               # Dashboard layout with navbar
├── admin/
│   ├── products/
│   │   ├── page.tsx             # Products list
│   │   ├── new/page.tsx         # Add product
│   │   └── [id]/edit/page.tsx   # Edit product
│   ├── orders/page.tsx          # Orders list
│   ├── users/page.tsx           # Users list
│   └── analytics/page.tsx       # Analytics
├── shop/
│   ├── page.tsx                 # Product browse
│   └── [id]/page.tsx            # Product details
├── cart/page.tsx                # Shopping cart
└── orders/page.tsx              # Customer orders

lib/
├── auth-store.ts                # Zustand auth state
├── cart-store.ts                # Zustand cart state
├── api-client.ts                # Axios instance
└── utils.ts                     # Utilities

components/
├── navbar.tsx                   # Navigation bar
├── cart-badge.tsx               # Cart item counter
└── ui/                          # shadcn/ui components
```

---

## Key Features Implemented

### Authentication System
- JWT token-based authentication
- Role-based access control (Admin/Customer)
- Persistent login with cookies
- Protected routes with layout guards

### Admin Capabilities
- Full CRUD for products
- Order management
- User management
- Analytics dashboard
- Organized admin interface

### Customer Capabilities
- Product browsing with search
- Product detail view
- Shopping cart with quantity control
- Order checkout
- Order history tracking
- Cart persistence with Zustand

### Technical Stack
- Next.js 16 with React 19
- TypeScript for type safety
- Tailwind CSS for styling
- Zustand for state management
- Axios for HTTP requests
- shadcn/ui components

---

## Performance Tips

1. **Image Optimization**: Use Next.js Image component
2. **Code Splitting**: Automatic with App Router
3. **Caching**: Consider adding SWR for API caching
4. **Database**: Optimize backend queries with pagination
5. **CDN**: Use Vercel Edge Network for faster delivery

---

## Security Considerations

1. **Token Storage**: Currently uses cookies (secure with httpOnly on backend)
2. **HTTPS**: Always use HTTPS in production
3. **Input Validation**: Validate all inputs on both frontend and backend
4. **CORS**: Restrict to known origins only
5. **Rate Limiting**: Implement on backend for API endpoints
6. **SQL Injection**: Use parameterized queries on backend

---

## Next Steps

1. Set up your Spring Boot backend
2. Configure CORS on backend
3. Deploy frontend to Vercel
4. Configure backend URL in Vercel env vars
5. Test all features in production
6. Set up monitoring and error tracking

---

## Support & Debugging

### Check Backend Connection
```bash
curl http://localhost:8080/api/products
```

### View API Requests
Open browser DevTools → Network tab → Filter by XHR

### Check Authentication
```javascript
// In browser console:
document.cookie  // View all cookies
localStorage.getItem('cart-storage')  // View cart
```

### Enable Debug Logging
Add to `.env.local`:
```env
NEXT_PUBLIC_DEBUG=true
```

---

## Common Commands

```bash
# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Run linter
pnpm lint

# Format code
pnpm format
```

---

For more help, check the README.md or contact the development team.
