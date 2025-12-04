/**
 * ThisAI E-Commerce API Server
 * Based on 6amMart Framework Analysis
 * ====================================
 */

const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Import Routes
const authRoutes = require('./routes/auth');
const configRoutes = require('./routes/config');
const moduleRoutes = require('./routes/modules');
const categoryRoutes = require('./routes/categories');
const storeRoutes = require('./routes/stores');
const itemRoutes = require('./routes/items');
const cartRoutes = require('./routes/cart');
const orderRoutes = require('./routes/orders');
const customerRoutes = require('./routes/customer');
const couponRoutes = require('./routes/coupons');
const parcelRoutes = require('./routes/parcel');
const taxiRoutes = require('./routes/taxi');
const chatRoutes = require('./routes/chat');
const notificationRoutes = require('./routes/notifications');
const campaignRoutes = require('./routes/campaigns');

// API Base URL
const API_BASE = '/api/v1';

// Use Routes
app.use(`${API_BASE}/auth`, authRoutes);
app.use(`${API_BASE}/config`, configRoutes);
app.use(`${API_BASE}/modules`, moduleRoutes);
app.use(`${API_BASE}/categories`, categoryRoutes);
app.use(`${API_BASE}/stores`, storeRoutes);
app.use(`${API_BASE}/items`, itemRoutes);
app.use(`${API_BASE}/cart`, cartRoutes);
app.use(`${API_BASE}/orders`, orderRoutes);
app.use(`${API_BASE}/customer`, customerRoutes);
app.use(`${API_BASE}/coupons`, couponRoutes);
app.use(`${API_BASE}/parcel`, parcelRoutes);
app.use(`${API_BASE}/taxi`, taxiRoutes);
app.use(`${API_BASE}/chat`, chatRoutes);
app.use(`${API_BASE}/notifications`, notificationRoutes);
app.use(`${API_BASE}/campaigns`, campaignRoutes);

// API Documentation Endpoint
app.get(`${API_BASE}`, (req, res) => {
    res.json({
        success: true,
        message: 'Welcome to ThisAI E-Commerce API',
        version: '1.0.0',
        baseUrl: `http://localhost:${PORT}${API_BASE}`,
        documentation: `http://localhost:${PORT}${API_BASE}/docs`,
        endpoints: {
            auth: {
                login: 'POST /auth/login',
                register: 'POST /auth/register',
                socialLogin: 'POST /auth/social-login',
                verifyOtp: 'POST /auth/verify-otp',
                forgotPassword: 'POST /auth/forgot-password',
                resetPassword: 'POST /auth/reset-password'
            },
            config: {
                get: 'GET /config'
            },
            modules: {
                list: 'GET /modules',
                single: 'GET /modules/:id'
            },
            categories: {
                list: 'GET /categories',
                single: 'GET /categories/:id',
                items: 'GET /categories/:id/items'
            },
            stores: {
                list: 'GET /stores',
                single: 'GET /stores/:id',
                items: 'GET /stores/:id/items',
                reviews: 'GET /stores/:id/reviews',
                popular: 'GET /stores/popular',
                nearby: 'GET /stores/nearby'
            },
            items: {
                list: 'GET /items',
                single: 'GET /items/:id',
                search: 'GET /items/search',
                popular: 'GET /items/popular',
                recommended: 'GET /items/recommended'
            },
            cart: {
                get: 'GET /cart',
                add: 'POST /cart/add',
                update: 'PUT /cart/update',
                remove: 'DELETE /cart/remove/:id',
                clear: 'DELETE /cart/clear'
            },
            orders: {
                list: 'GET /orders',
                single: 'GET /orders/:id',
                place: 'POST /orders/place',
                track: 'GET /orders/:id/track',
                cancel: 'POST /orders/:id/cancel',
                reorder: 'POST /orders/:id/reorder'
            },
            customer: {
                profile: 'GET /customer/profile',
                updateProfile: 'PUT /customer/profile',
                addresses: 'GET /customer/addresses',
                addAddress: 'POST /customer/addresses',
                wallet: 'GET /customer/wallet',
                addFunds: 'POST /customer/wallet/add',
                loyaltyPoints: 'GET /customer/loyalty-points',
                convertPoints: 'POST /customer/loyalty-points/convert',
                referral: 'GET /customer/referral',
                wishlist: 'GET /customer/wishlist'
            },
            coupons: {
                list: 'GET /coupons',
                apply: 'POST /coupons/apply',
                remove: 'POST /coupons/remove'
            },
            parcel: {
                categories: 'GET /parcel/categories',
                calculateCharge: 'POST /parcel/calculate',
                request: 'POST /parcel/request',
                track: 'GET /parcel/:id/track'
            },
            taxi: {
                vehicles: 'GET /taxi/vehicles',
                book: 'POST /taxi/book',
                track: 'GET /taxi/:id/track',
                history: 'GET /taxi/history'
            },
            chat: {
                conversations: 'GET /chat/conversations',
                messages: 'GET /chat/:id/messages',
                send: 'POST /chat/:id/send'
            },
            notifications: {
                list: 'GET /notifications',
                markRead: 'PUT /notifications/:id/read',
                markAllRead: 'PUT /notifications/read-all'
            },
            campaigns: {
                list: 'GET /campaigns',
                basic: 'GET /campaigns/basic',
                items: 'GET /campaigns/items'
            }
        }
    });
});

// API Docs
app.get(`${API_BASE}/docs`, (req, res) => {
    res.json({
        title: 'ThisAI E-Commerce API Documentation',
        version: '1.0.0',
        description: 'Complete REST API for multi-module e-commerce platform',
        baseUrl: `http://localhost:${PORT}${API_BASE}`,
        authentication: {
            type: 'Bearer Token',
            header: 'Authorization: Bearer <token>'
        },
        modules: ['Food', 'Grocery', 'Pharmacy', 'Parcel', 'Taxi'],
        responseFormat: {
            success: {
                success: true,
                message: 'Success message',
                data: {}
            },
            error: {
                success: false,
                message: 'Error message',
                errors: []
            }
        }
    });
});

// Health Check
app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint not found',
        requestedUrl: req.originalUrl
    });
});

// Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║   🚀 ThisAI E-Commerce API Server                          ║
║                                                            ║
║   Server running on: http://localhost:${PORT}               ║
║   API Base URL: http://localhost:${PORT}${API_BASE}              ║
║   API Docs: http://localhost:${PORT}${API_BASE}/docs             ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
    `);
});

module.exports = app;

