# Product Order Management System - Frontend

A modern React/Next.js 16 frontend for the Product Order Management System with user authentication, product management, shopping cart, and order tracking.

## Features

### Authentication
- User registration and login
- JWT token-based authentication
- Role-based access control (Admin & Customer)
- Persistent authentication with cookies

### Admin Dashboard
- **Product Management**: Add, edit, delete products
- **Order Management**: View all customer orders
- **User Management**: View registered users
- **Analytics Dashboard**: Monitor store statistics

### Customer Features
- **Product Browsing**: View all available products with search functionality
- **Shopping Cart**: Add/remove items, adjust quantities
- **Order Management**: View purchase history
- **Checkout**: Place orders from cart

## Tech Stack

- **Framework**: Next.js 16 with React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **State Management**: Zustand
- **HTTP Client**: Axios
- **UI Components**: shadcn/ui
- **Icons**: Lucide React

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- pnpm (or npm/yarn)
- Spring Boot backend running at `http://localhost:8080`

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd frontend
```

2. Install dependencies:
```bash
pnpm install
```

3. Create `.env.local` file with backend URL:
```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

### Running the Application

**Development Mode:**
```bash
pnpm dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

**Production Build:**
```bash
pnpm build
pnpm start
```

## API Endpoints Expected

The frontend expects these endpoints from the Spring Boot backend:

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Products
- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get product details
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/{id}` - Update product (Admin)
- `DELETE /api/products/{id}` - Delete product (Admin)

### Orders
- `GET /api/orders` - Get all orders (Admin)
- `GET /api/my-orders` - Get user's orders (Customer)
- `POST /api/orders` - Create order

### Users
- `GET /api/users` - Get all users (Admin)

## Project Structure

```
app/
├── login/                 # Login page
├── register/             # Registration page
├── dashboard/            # Main dashboard
├── admin/
│   ├── products/         # Product management
│   ├── orders/           # Order management
│   ├── users/            # User management
│   └── analytics/        # Analytics dashboard
├── shop/                 # Product browsing for customers
├── cart/                 # Shopping cart
├── orders/               # Customer order history
└── layout.tsx            # Root layout

components/
├── navbar.tsx            # Navigation bar
└── ui/                   # shadcn/ui components

lib/
├── auth-store.ts         # Authentication state management
├── cart-store.ts         # Shopping cart state management
├── api-client.ts         # Axios instance with interceptors
└── utils.ts              # Utility functions
```

## Demo Credentials

**Admin User:**
- Email: `admin@gmail.com`
- Password: `admin123`

**Customer User:**
- Email: `rahul@gmail.com`
- Password: `123456`

Or create a new customer account via the registration page.

## Environment Variables

- `NEXT_PUBLIC_API_URL` - Backend API URL (default: http://localhost:8080)

## Features Implemented

### Phase 1: Authentication ✓
- Login/Register pages
- JWT token management
- Protected routes
- Role-based dashboard

### Phase 2: Admin Features ✓
- Product CRUD operations
- Product listing with table
- Add new product form
- Edit product form
- Delete products
- Order viewing
- User management
- Analytics dashboard

### Phase 3: Customer Features ✓
- Product browsing with search
- Product cards with pricing
- Shopping cart with Zustand state management
- Cart persistence (localStorage)
- Order checkout
- Order history

### Phase 4: UI/UX ✓
- Responsive design (mobile-first)
- Clean and modern UI
- Error handling
- Loading states
- Navigation

## Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Import repository in Vercel dashboard
3. Set environment variable `NEXT_PUBLIC_API_URL`
4. Deploy

```bash
vercel env add NEXT_PUBLIC_API_URL
vercel deploy
```

## CORS Configuration

Make sure your Spring Boot backend has CORS enabled:

```properties
# application.properties
server.servlet.context-path=/
cors.allowed-origins=http://localhost:3000,https://yourdomain.com
cors.allowed-methods=GET,POST,PUT,DELETE,OPTIONS
cors.allowed-headers=*
```

## Troubleshooting

### API Connection Issues
- Ensure backend is running at the configured URL
- Check browser console for CORS errors
- Verify `NEXT_PUBLIC_API_URL` environment variable

### Authentication Issues
- Clear browser cookies
- Check token expiration
- Verify backend authentication endpoints

### Cart Issues
- Clear localStorage: `localStorage.removeItem('cart-storage')`
- Restart the application

## Performance Considerations

- SWR for data fetching (can be added for better caching)
- Image optimization ready
- Code splitting with Next.js App Router
- Static site generation where possible

## Security Features

- JWT-based authentication
- HttpOnly cookies (handled by backend)
- CORS protection
- Input validation
- XSS protection via React

## Future Enhancements

- [ ] Payment gateway integration (Stripe/Razorpay)
- [ ] Email notifications
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Inventory management charts
- [ ] Advanced search and filtering
- [ ] Dark mode support
- [ ] Multi-language support
- [ ] Order tracking
- [ ] Admin notifications

## License

MIT License

## Support

For issues or questions, please contact the development team or open an issue in the repository.
