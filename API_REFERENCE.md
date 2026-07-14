# API Reference

This document outlines all API endpoints that the frontend expects from the Spring Boot backend.

## Base URL

```
http://localhost:8080  # Development
https://your-backend.railway.app  # Production
```

## Authentication Endpoints

### Login
**Request:**
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@gmail.com",
  "password": "admin123"
}
```

**Response (200 OK):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "admin@gmail.com",
    "name": "Admin User",
    "role": "ADMIN"
  }
}
```

**Error (401):**
```json
{
  "message": "Invalid credentials"
}
```

### Register
**Request:**
```
POST /api/auth/register
Content-Type: application/json

{
  "email": "newuser@example.com",
  "password": "password123",
  "name": "New User"
}
```

**Response (201 Created):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 3,
    "email": "newuser@example.com",
    "name": "New User",
    "role": "CUSTOMER"
  }
}
```

**Error (400):**
```json
{
  "message": "Email already exists"
}
```

---

## Product Endpoints

### Get All Products
**Request:**
```
GET /api/products
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "Laptop",
    "description": "High-performance laptop",
    "price": 999.99,
    "quantity": 5,
    "createdAt": "2024-01-15T10:00:00Z"
  },
  {
    "id": 2,
    "name": "Mouse",
    "description": "Wireless mouse",
    "price": 29.99,
    "quantity": 50,
    "createdAt": "2024-01-15T10:05:00Z"
  }
]
```

### Get Product by ID
**Request:**
```
GET /api/products/{id}
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "name": "Laptop",
  "description": "High-performance laptop",
  "price": 999.99,
  "quantity": 5,
  "createdAt": "2024-01-15T10:00:00Z"
}
```

**Error (404):**
```json
{
  "message": "Product not found"
}
```

### Create Product (Admin Only)
**Request:**
```
POST /api/products
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "New Product",
  "description": "Product description",
  "price": 99.99,
  "quantity": 10
}
```

**Response (201 Created):**
```json
{
  "id": 10,
  "name": "New Product",
  "description": "Product description",
  "price": 99.99,
  "quantity": 10,
  "createdAt": "2024-01-16T10:00:00Z"
}
```

**Error (403):**
```json
{
  "message": "Access denied - Admin only"
}
```

### Update Product (Admin Only)
**Request:**
```
PUT /api/products/{id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Updated Product",
  "description": "Updated description",
  "price": 89.99,
  "quantity": 15
}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "name": "Updated Product",
  "description": "Updated description",
  "price": 89.99,
  "quantity": 15,
  "updatedAt": "2024-01-16T11:00:00Z"
}
```

### Delete Product (Admin Only)
**Request:**
```
DELETE /api/products/{id}
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "message": "Product deleted successfully"
}
```

**Error (404):**
```json
{
  "message": "Product not found"
}
```

---

## Order Endpoints

### Create Order
**Request:**
```
POST /api/orders
Authorization: Bearer {token}
Content-Type: application/json

{
  "items": [
    {
      "productId": 1,
      "quantity": 2,
      "price": 999.99
    },
    {
      "productId": 2,
      "quantity": 1,
      "price": 29.99
    }
  ],
  "totalAmount": 2029.97
}
```

**Response (201 Created):**
```json
{
  "id": 1,
  "userId": 2,
  "items": [
    {
      "productId": 1,
      "quantity": 2,
      "price": 999.99
    }
  ],
  "totalAmount": 2029.97,
  "status": "PENDING",
  "createdAt": "2024-01-16T12:00:00Z"
}
```

### Get All Orders (Admin Only)
**Request:**
```
GET /api/orders
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "userId": 2,
    "totalAmount": 2029.97,
    "status": "PENDING",
    "createdAt": "2024-01-16T12:00:00Z"
  },
  {
    "id": 2,
    "userId": 3,
    "totalAmount": 49.99,
    "status": "COMPLETED",
    "createdAt": "2024-01-16T13:00:00Z"
  }
]
```

### Get User's Orders
**Request:**
```
GET /api/my-orders
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "userId": 2,
    "totalAmount": 2029.97,
    "status": "PENDING",
    "createdAt": "2024-01-16T12:00:00Z"
  }
]
```

---

## User Endpoints

### Get All Users (Admin Only)
**Request:**
```
GET /api/users
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "email": "admin@gmail.com",
    "name": "Admin User",
    "role": "ADMIN",
    "createdAt": "2024-01-01T10:00:00Z"
  },
  {
    "id": 2,
    "email": "customer@example.com",
    "name": "Customer User",
    "role": "CUSTOMER",
    "createdAt": "2024-01-15T10:00:00Z"
  }
]
```

---

## Error Handling

### Common Error Responses

**400 Bad Request:**
```json
{
  "message": "Invalid input data",
  "errors": {
    "email": "Invalid email format",
    "price": "Price must be greater than 0"
  }
}
```

**401 Unauthorized:**
```json
{
  "message": "Authentication required"
}
```

**403 Forbidden:**
```json
{
  "message": "Access denied"
}
```

**404 Not Found:**
```json
{
  "message": "Resource not found"
}
```

**500 Internal Server Error:**
```json
{
  "message": "An error occurred on the server"
}
```

---

## Authentication

All protected endpoints require the `Authorization` header with a Bearer token:

```
Authorization: Bearer {jwt_token}
```

The token is obtained from the login or register endpoints.

---

## Request/Response Formats

### Headers
```
Content-Type: application/json
Authorization: Bearer {token}
```

### Date Format
All dates are in ISO 8601 format: `YYYY-MM-DDTHH:mm:ssZ`

### Numeric Fields
- Prices are decimal numbers (e.g., 99.99)
- Quantities are integers (e.g., 10)

---

## Rate Limiting

No rate limiting specified. Consider implementing:
- 100 requests per minute per user
- 1000 requests per hour per IP

---

## CORS Configuration

The frontend expects these CORS headers from the backend:

```
Access-Control-Allow-Origin: http://localhost:3000
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Allow-Credentials: true
```

---

## Frontend Implementation

The frontend uses Axios with automatic token injection:

```typescript
// lib/api-client.ts
const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
})

// Automatically adds token to all requests
apiClient.interceptors.request.use((config) => {
  const token = Cookies.get('auth_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
```

---

## Testing the APIs

### Using curl

**Login:**
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@gmail.com","password":"admin123"}'
```

**Get Products:**
```bash
curl -X GET http://localhost:8080/api/products \
  -H "Authorization: Bearer {token}"
```

**Create Product:**
```bash
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{"name":"Test","price":99.99,"quantity":10}'
```

### Using Postman

1. Import this collection into Postman
2. Set `{{base_url}}` to `http://localhost:8080`
3. Set `{{token}}` in the Authorization tab
4. Run requests from the collection

---

## Database Schema Expected

### Users Table
```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  role ENUM('ADMIN', 'CUSTOMER') DEFAULT 'CUSTOMER',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Products Table
```sql
CREATE TABLE products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  quantity INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Orders Table
```sql
CREATE TABLE orders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  total_amount DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'PENDING',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### Order Items Table
```sql
CREATE TABLE order_items (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
);
```

---

## Status Codes Reference

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Auth required |
| 403 | Forbidden - Access denied |
| 404 | Not Found - Resource not found |
| 500 | Server Error - Backend issue |

---

For more information, refer to README.md and SETUP_GUIDE.md
