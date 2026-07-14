// Mock authentication data
export const mockUsers = [
  {
    id: 1,
    email: 'admin@gmail.com',
    password: 'admin123',
    name: 'Admin User',
    role: 'ADMIN' as const,
  },
  {
    id: 2,
    email: 'rahul@gmail.com',
    password: '123456',
    name: 'Rahul Kumar',
    role: 'CUSTOMER' as const,
  },
]

// Mock products
export const mockProducts = [
  {
    id: 1,
    name: 'Laptop Pro 15',
    description: 'High-performance laptop with Intel i7 processor, 16GB RAM, and 512GB SSD',
    price: 1299.99,
    quantity: 25,
  },
  {
    id: 2,
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse with 2.4GHz connection and 18-month battery life',
    price: 29.99,
    quantity: 150,
  },
  {
    id: 3,
    name: 'USB-C Hub',
    description: '7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader',
    price: 49.99,
    quantity: 80,
  },
  {
    id: 4,
    name: 'Mechanical Keyboard',
    description: 'RGB backlit mechanical keyboard with Cherry MX switches',
    price: 129.99,
    quantity: 45,
  },
  {
    id: 5,
    name: 'Monitor 4K',
    description: '27-inch 4K Ultra HD monitor with 99% sRGB color accuracy',
    price: 349.99,
    quantity: 15,
  },
  {
    id: 6,
    name: 'Webcam HD',
    description: '1080p HD webcam with auto-focus and built-in microphone',
    price: 79.99,
    quantity: 60,
  },
  {
    id: 7,
    name: 'Phone Stand',
    description: 'Adjustable phone stand compatible with all devices',
    price: 14.99,
    quantity: 200,
  },
  {
    id: 8,
    name: 'USB Cable Set',
    description: 'Set of 3 premium quality USB cables (USB-C, Micro USB, Lightning)',
    price: 19.99,
    quantity: 300,
  },
]

// Mock orders
export const mockOrders = [
  {
    id: 1,
    userId: 2,
    items: [
      { productId: 1, quantity: 1, price: 1299.99 },
      { productId: 2, quantity: 2, price: 29.99 },
    ],
    total: 1359.97,
    status: 'Delivered',
    date: '2024-12-15',
  },
  {
    id: 2,
    userId: 2,
    items: [{ productId: 4, quantity: 1, price: 129.99 }],
    total: 129.99,
    status: 'Processing',
    date: '2024-12-20',
  },
]

// Generate JWT-like token
export const generateMockToken = (userId: number) => {
  return `mock_token_${userId}_${Date.now()}`
}
