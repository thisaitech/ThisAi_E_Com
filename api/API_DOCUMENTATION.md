# ThisAI E-Commerce API Documentation

**Base URL:** `http://localhost:3000/api/v1`

---

## Table of Contents
1. [Authentication](#authentication)
2. [Configuration](#configuration)
3. [Modules](#modules)
4. [Categories](#categories)
5. [Stores](#stores)
6. [Items/Products](#itemsproducts)
7. [Cart](#cart)
8. [Orders](#orders)
9. [Customer](#customer)
10. [Coupons](#coupons)
11. [Parcel](#parcel)
12. [Taxi/Ride](#taxiride)
13. [Chat](#chat)
14. [Notifications](#notifications)
15. [Campaigns](#campaigns)

---

## Authentication

### Login
```
POST /api/v1/auth/login
```
**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
**Sample Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "tokenType": "Bearer",
    "expiresIn": 604800,
    "user": {
      "id": "usr_001",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@example.com",
      "phone": "+919876543210",
      "walletBalance": 353,
      "loyaltyPoints": 1250
    }
  }
}
```

### Register
```
POST /api/v1/auth/register
```
**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "+919876543210",
  "password": "password123",
  "referralCode": "THISAIREF01"
}
```

### Social Login
```
POST /api/v1/auth/social-login
```
**Request Body:**
```json
{
  "provider": "google",
  "token": "google_oauth_token",
  "email": "john@gmail.com",
  "name": "John Doe"
}
```

### Verify OTP
```
POST /api/v1/auth/verify-otp
```
**Request Body:**
```json
{
  "phone": "+919876543210",
  "otp": "123456"
}
```

### Forgot Password
```
POST /api/v1/auth/forgot-password
```
**Request Body:**
```json
{
  "email": "john@example.com"
}
```

### Reset Password
```
POST /api/v1/auth/reset-password
```
**Request Body:**
```json
{
  "email": "john@example.com",
  "otp": "123456",
  "newPassword": "newpassword123"
}
```

---

## Configuration

### Get App Configuration
```
GET /api/v1/config
```
**Sample Response:**
```json
{
  "success": true,
  "data": {
    "appName": "ThisAI",
    "currency": {
      "symbol": "₹",
      "code": "INR",
      "position": "left"
    },
    "paymentMethods": {
      "cod": true,
      "wallet": true,
      "digitalPayment": true
    },
    "modules": [
      { "id": 1, "name": "Food", "icon": "fa-utensils" },
      { "id": 2, "name": "Grocery", "icon": "fa-shopping-basket" }
    ]
  }
}
```

---

## Modules

### List All Modules
```
GET /api/v1/modules
```
**Sample Response:**
```json
{
  "success": true,
  "data": {
    "modules": [
      {
        "id": 1,
        "name": "Food",
        "icon": "fa-utensils",
        "description": "Order delicious food from nearby restaurants",
        "themeColor": "#0D9488",
        "stores_count": 150,
        "items_count": 2500
      },
      {
        "id": 2,
        "name": "Grocery",
        "icon": "fa-shopping-basket",
        "description": "Fresh groceries delivered to your door",
        "themeColor": "#10B981"
      }
    ]
  }
}
```

### Get Single Module
```
GET /api/v1/modules/:id
```

---

## Categories

### List Categories
```
GET /api/v1/categories?moduleId=1
```
**Sample Response:**
```json
{
  "success": true,
  "data": {
    "categories": [
      { "id": 1, "name": "Burger", "icon": "fa-hamburger", "itemsCount": 45 },
      { "id": 2, "name": "Pizza", "icon": "fa-pizza-slice", "itemsCount": 38 },
      { "id": 3, "name": "Drinks", "icon": "fa-glass-martini-alt", "itemsCount": 62 }
    ],
    "total": 3
  }
}
```

### Get Category Items
```
GET /api/v1/categories/:id/items?page=1&limit=20
```

---

## Stores

### List Stores
```
GET /api/v1/stores?moduleId=1&featured=true&open=true&sort=rating
```
**Query Parameters:**
- `moduleId` - Filter by module
- `categoryId` - Filter by category
- `featured` - Featured stores only (true/false)
- `open` - Currently open only (true/false)
- `sort` - Sort by (rating, delivery_time)
- `page`, `limit` - Pagination

**Sample Response:**
```json
{
  "success": true,
  "data": {
    "stores": [
      {
        "id": "str_001",
        "name": "Burger Palace",
        "logo": "/images/stores/burger-palace-logo.png",
        "rating": 4.5,
        "ratingCount": 245,
        "deliveryTime": "25-35",
        "deliveryCharge": 30,
        "minOrder": 149,
        "isOpen": true,
        "discount": 20,
        "freeDelivery": false
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 6,
      "totalPages": 1
    }
  }
}
```

### Popular Stores
```
GET /api/v1/stores/popular?moduleId=1&limit=10
```

### Nearby Stores
```
GET /api/v1/stores/nearby?latitude=28.6139&longitude=77.2090&radius=5&moduleId=1
```

### Get Store Details
```
GET /api/v1/stores/:id
```

### Get Store Items
```
GET /api/v1/stores/:id/items?categoryId=1&sort=price_low&available=true
```

### Get Store Reviews
```
GET /api/v1/stores/:id/reviews
```

---

## Items/Products

### List Items
```
GET /api/v1/items?moduleId=1&categoryId=1&veg=true&featured=true&sort=popularity
```
**Query Parameters:**
- `moduleId`, `categoryId`, `storeId` - Filters
- `veg` - Vegetarian only (true/false)
- `featured` - Featured items (true/false)
- `discounted` - Discounted items (true/false)
- `sort` - Sort by (price_low, price_high, rating, popularity)

**Sample Response:**
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "itm_001",
        "name": "Classic Burger",
        "description": "Juicy beef patty with fresh lettuce...",
        "image": "/images/items/classic-burger.png",
        "price": 199,
        "discountPrice": 149,
        "discountPercent": 25,
        "rating": 4.5,
        "isVeg": false,
        "isAvailable": true,
        "preparationTime": 15,
        "variations": [
          {
            "name": "Size",
            "options": [
              { "name": "Regular", "price": 0 },
              { "name": "Large", "price": 50 }
            ]
          }
        ],
        "addons": [
          { "id": 1, "name": "Extra Cheese", "price": 30 }
        ]
      }
    ]
  }
}
```

### Search Items
```
GET /api/v1/items/search?q=burger&moduleId=1
```

### Popular Items
```
GET /api/v1/items/popular?moduleId=1&limit=10
```

### Recommended Items
```
GET /api/v1/items/recommended?moduleId=1&limit=10
```

### Get Item Details
```
GET /api/v1/items/:id
```

---

## Cart

### Get Cart
```
GET /api/v1/cart
```
**Sample Response:**
```json
{
  "success": true,
  "data": {
    "cart": {
      "items": [
        {
          "cartItemId": "cart_1234567890",
          "itemId": "itm_001",
          "name": "Classic Burger",
          "unitPrice": 179,
          "quantity": 2,
          "total": 358,
          "variations": [{ "name": "Size", "selectedOption": { "name": "Large", "price": 50 } }],
          "addons": [{ "name": "Extra Cheese", "price": 30 }]
        }
      ],
      "storeId": "str_001",
      "storeName": "Burger Palace",
      "itemCount": 2
    },
    "summary": {
      "subtotal": 358,
      "deliveryCharge": 30,
      "tax": 18,
      "discount": 0,
      "total": 406
    }
  }
}
```

### Add to Cart
```
POST /api/v1/cart/add
```
**Request Body:**
```json
{
  "itemId": "itm_001",
  "name": "Classic Burger",
  "price": 149,
  "quantity": 1,
  "storeId": "str_001",
  "storeName": "Burger Palace",
  "moduleId": 1,
  "variations": [{ "name": "Size", "selectedOption": { "name": "Large", "price": 50 } }],
  "addons": [{ "id": 1, "name": "Extra Cheese", "price": 30 }],
  "image": "/images/items/classic-burger.png"
}
```

### Update Cart Item
```
PUT /api/v1/cart/update
```
**Request Body:**
```json
{
  "cartItemId": "cart_1234567890",
  "quantity": 3
}
```

### Remove from Cart
```
DELETE /api/v1/cart/remove/:cartItemId
```

### Clear Cart
```
DELETE /api/v1/cart/clear
```

---

## Orders

### List Orders
```
GET /api/v1/orders?status=running&page=1&limit=10
```
**Status Values:** `running` (active orders), `history` (past orders), or specific status

**Sample Response:**
```json
{
  "success": true,
  "data": {
    "orders": [
      {
        "id": "ord_001",
        "orderNumber": "12345",
        "storeName": "Burger Palace",
        "itemsCount": 3,
        "total": 464,
        "status": "processing",
        "estimatedDelivery": "30-40 min",
        "createdAt": "2024-12-04T10:00:00Z"
      }
    ]
  }
}
```

### Get Order Details
```
GET /api/v1/orders/:id
```

### Place Order
```
POST /api/v1/orders/place
```
**Request Body:**
```json
{
  "storeId": "str_001",
  "items": [
    { "itemId": "itm_001", "name": "Classic Burger", "quantity": 2, "price": 149, "total": 298 }
  ],
  "deliveryAddress": {
    "type": "home",
    "address": "123 Main Street, City",
    "latitude": 28.6139,
    "longitude": 77.2090,
    "contactName": "John Doe",
    "contactPhone": "+919876543210"
  },
  "paymentMethod": "cod",
  "couponCode": "WELCOME50",
  "deliveryInstructions": "Leave at door",
  "needCutlery": true
}
```

### Track Order
```
GET /api/v1/orders/:id/track
```
**Sample Response:**
```json
{
  "success": true,
  "data": {
    "orderId": "ord_001",
    "currentStatus": "processing",
    "trackingSteps": [
      { "status": "pending", "label": "Order Placed", "completed": true },
      { "status": "confirmed", "label": "Confirmed", "completed": true },
      { "status": "processing", "label": "Preparing", "current": true },
      { "status": "handover", "label": "Ready", "completed": false },
      { "status": "picked_up", "label": "Picked Up", "completed": false },
      { "status": "delivered", "label": "Delivered", "completed": false }
    ],
    "deliveryMan": {
      "name": "Raj Kumar",
      "phone": "+919876543299",
      "location": { "latitude": 28.6189, "longitude": 77.2140 }
    }
  }
}
```

### Cancel Order
```
POST /api/v1/orders/:id/cancel
```
**Request Body:**
```json
{
  "reason": "Changed my mind"
}
```

### Reorder
```
POST /api/v1/orders/:id/reorder
```

---

## Customer

### Get Profile
```
GET /api/v1/customer/profile
```

### Update Profile
```
PUT /api/v1/customer/profile
```
**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com"
}
```

### List Addresses
```
GET /api/v1/customer/addresses
```

### Add Address
```
POST /api/v1/customer/addresses
```
**Request Body:**
```json
{
  "type": "home",
  "label": "Home",
  "address": "123 Main Street, City",
  "landmark": "Near Park",
  "latitude": 28.6139,
  "longitude": 77.2090,
  "contactName": "John Doe",
  "contactPhone": "+919876543210",
  "isDefault": true
}
```

### Get Wallet Info
```
GET /api/v1/customer/wallet
```

### Add Funds to Wallet
```
POST /api/v1/customer/wallet/add
```
**Request Body:**
```json
{
  "amount": 500,
  "method": "upi"
}
```

### Get Wallet Transactions
```
GET /api/v1/customer/wallet/transactions?type=credit&page=1
```

### Get Loyalty Points
```
GET /api/v1/customer/loyalty-points
```

### Convert Loyalty Points
```
POST /api/v1/customer/loyalty-points/convert
```
**Request Body:**
```json
{
  "points": 500
}
```

### Get Referral Info
```
GET /api/v1/customer/referral
```

### Get Wishlist
```
GET /api/v1/customer/wishlist
```

### Add to Wishlist
```
POST /api/v1/customer/wishlist/add
```
**Request Body:**
```json
{
  "type": "item",
  "id": "itm_001"
}
```

---

## Coupons

### List Available Coupons
```
GET /api/v1/coupons?moduleId=1
```
**Sample Response:**
```json
{
  "success": true,
  "data": {
    "coupons": [
      {
        "code": "WELCOME50",
        "title": "50% off on first order",
        "description": "Get 50% discount. Maximum ₹100.",
        "type": "percentage",
        "value": 50,
        "maxDiscount": 100,
        "minOrder": 199
      }
    ]
  }
}
```

### Apply Coupon
```
POST /api/v1/coupons/apply
```
**Request Body:**
```json
{
  "code": "WELCOME50",
  "orderAmount": 500,
  "moduleId": 1
}
```

### Remove Coupon
```
POST /api/v1/coupons/remove
```

---

## Parcel

### Get Parcel Categories
```
GET /api/v1/parcel/categories
```
**Sample Response:**
```json
{
  "success": true,
  "data": {
    "categories": [
      { "id": 1, "name": "Documents", "icon": "fa-file-alt", "baseCharge": 49 },
      { "id": 2, "name": "Electronics", "icon": "fa-laptop", "baseCharge": 99 },
      { "id": 3, "name": "Fragile", "icon": "fa-wine-glass", "baseCharge": 129 }
    ]
  }
}
```

### Calculate Parcel Charge
```
POST /api/v1/parcel/calculate
```
**Request Body:**
```json
{
  "categoryId": 1,
  "pickupLocation": { "latitude": 28.6139, "longitude": 77.2090 },
  "deliveryLocation": { "latitude": 28.6229, "longitude": 77.2195 },
  "distance": 5
}
```

### Request Parcel Delivery
```
POST /api/v1/parcel/request
```
**Request Body:**
```json
{
  "categoryId": 1,
  "sender": { "name": "John", "phone": "+919876543210" },
  "receiver": { "name": "Jane", "phone": "+919876543211" },
  "pickupAddress": { "address": "123 Main St", "latitude": 28.6139, "longitude": 77.2090 },
  "deliveryAddress": { "address": "456 Oak Ave", "latitude": 28.6229, "longitude": 77.2195 },
  "chargePayBy": "sender",
  "paymentMethod": "wallet"
}
```

### Track Parcel
```
GET /api/v1/parcel/:id/track
```

---

## Taxi/Ride

### Get Available Vehicles
```
GET /api/v1/taxi/vehicles
```
**Sample Response:**
```json
{
  "success": true,
  "data": {
    "vehicles": [
      {
        "id": "veh_001",
        "name": "Economy",
        "type": "hatchback",
        "seats": 4,
        "basePrice": 49,
        "pricePerKm": 8,
        "estimatedTime": "5-10 min"
      },
      {
        "id": "veh_002",
        "name": "Comfort",
        "type": "sedan",
        "seats": 4,
        "basePrice": 79,
        "pricePerKm": 12
      }
    ]
  }
}
```

### Estimate Fare
```
POST /api/v1/taxi/estimate
```
**Request Body:**
```json
{
  "pickupLocation": { "latitude": 28.6139, "longitude": 77.2090 },
  "dropLocation": { "latitude": 28.6229, "longitude": 77.2195 },
  "vehicleId": "veh_001"
}
```

### Book Ride
```
POST /api/v1/taxi/book
```
**Request Body:**
```json
{
  "vehicleId": "veh_002",
  "pickupLocation": { "latitude": 28.6139, "longitude": 77.2090 },
  "dropLocation": { "latitude": 28.6229, "longitude": 77.2195 },
  "pickupAddress": "123 Main Street",
  "dropAddress": "456 Business Park",
  "paymentMethod": "wallet"
}
```

### Track Ride
```
GET /api/v1/taxi/:id/track
```

### Ride History
```
GET /api/v1/taxi/history
```

---

## Chat

### Get Conversations
```
GET /api/v1/chat/conversations
```

### Get Messages
```
GET /api/v1/chat/:conversationId/messages
```

### Send Message
```
POST /api/v1/chat/:conversationId/send
```
**Request Body:**
```json
{
  "text": "Hello, I need help with my order"
}
```

### Start New Conversation
```
POST /api/v1/chat/start
```
**Request Body:**
```json
{
  "type": "admin",
  "subject": "Order inquiry"
}
```

---

## Notifications

### List Notifications
```
GET /api/v1/notifications?unread=true&page=1
```

### Mark as Read
```
PUT /api/v1/notifications/:id/read
```

### Mark All as Read
```
PUT /api/v1/notifications/read-all
```

### Delete Notification
```
DELETE /api/v1/notifications/:id
```

---

## Campaigns

### List All Campaigns
```
GET /api/v1/campaigns?moduleId=1
```

### Get Basic Campaigns (Banners)
```
GET /api/v1/campaigns/basic
```

### Get Campaign Items (Flash Sale)
```
GET /api/v1/campaigns/items?moduleId=1
```
**Sample Response:**
```json
{
  "success": true,
  "data": {
    "campaign": {
      "id": "cmp_001",
      "title": "Flash Sale",
      "description": "Up to 50% off",
      "endTime": "2024-12-04T13:00:00Z"
    },
    "items": [
      { "id": "itm_001", "name": "Classic Burger", "price": 199, "discountPrice": 99 }
    ],
    "timeRemaining": 7200000
  }
}
```

---

## Error Responses

All API endpoints return errors in this format:

```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Detailed error 1", "Detailed error 2"]
}
```

**Common HTTP Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Server Error

---

## Authentication Header

For authenticated endpoints, include the token in headers:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## Quick Start

```bash
# Install dependencies
cd api
npm install

# Start server
npm start

# Server runs on http://localhost:3000
# API base URL: http://localhost:3000/api/v1
```

