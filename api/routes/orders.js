/**
 * Orders Routes
 * =============
 * GET /api/v1/orders
 * GET /api/v1/orders/:id
 * POST /api/v1/orders/place
 * GET /api/v1/orders/:id/track
 * POST /api/v1/orders/:id/cancel
 * POST /api/v1/orders/:id/reorder
 */

const express = require('express');
const router = express.Router();
const { orders } = require('../data/sampleData');
const { v4: uuidv4 } = require('uuid');

// GET /orders
router.get('/', (req, res) => {
    const { status, page = 1, limit = 10 } = req.query;
    
    let filteredOrders = [...orders];
    
    if (status === 'running') {
        filteredOrders = filteredOrders.filter(o => !['delivered', 'cancelled', 'refunded'].includes(o.status));
    } else if (status === 'history') {
        filteredOrders = filteredOrders.filter(o => ['delivered', 'cancelled', 'refunded'].includes(o.status));
    } else if (status) {
        filteredOrders = filteredOrders.filter(o => o.status === status);
    }
    
    // Sort by date descending
    filteredOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    const startIndex = (page - 1) * limit;
    const paginatedOrders = filteredOrders.slice(startIndex, startIndex + parseInt(limit));
    
    res.json({
        success: true,
        message: 'Orders retrieved',
        data: {
            orders: paginatedOrders,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total: filteredOrders.length,
                totalPages: Math.ceil(filteredOrders.length / limit)
            }
        }
    });
});

// GET /orders/:id
router.get('/:id', (req, res) => {
    const order = orders.find(o => o.id === req.params.id || o.orderNumber === req.params.id);
    
    if (!order) {
        return res.status(404).json({
            success: false,
            message: 'Order not found'
        });
    }
    
    res.json({
        success: true,
        message: 'Order retrieved',
        data: order
    });
});

// POST /orders/place
router.post('/place', (req, res) => {
    const {
        storeId,
        items,
        deliveryAddress,
        paymentMethod,
        couponCode,
        deliveryInstructions,
        needCutlery,
        scheduledAt,
        partialPayment
    } = req.body;
    
    const orderNumber = Math.floor(10000 + Math.random() * 90000).toString();
    const orderId = `ord_${uuidv4().slice(0, 8)}`;
    
    const subtotal = items.reduce((sum, item) => sum + item.total, 0);
    const deliveryCharge = subtotal > 499 ? 0 : 40;
    const discount = couponCode ? 50 : 0;
    const tax = Math.round(subtotal * 0.05);
    const total = subtotal + deliveryCharge - discount + tax;
    
    const newOrder = {
        id: orderId,
        orderNumber: orderNumber,
        storeId: storeId,
        items: items,
        itemsCount: items.reduce((sum, item) => sum + item.quantity, 0),
        subtotal: subtotal,
        deliveryCharge: deliveryCharge,
        discount: discount,
        couponCode: couponCode,
        tax: tax,
        total: total,
        paymentMethod: paymentMethod,
        paymentStatus: paymentMethod === 'cod' ? 'unpaid' : 'paid',
        status: 'pending',
        deliveryAddress: deliveryAddress,
        deliveryInstructions: deliveryInstructions,
        needCutlery: needCutlery,
        scheduledAt: scheduledAt,
        estimatedDelivery: '30-40 min',
        statusHistory: [
            { status: 'pending', timestamp: new Date().toISOString() }
        ],
        createdAt: new Date().toISOString()
    };
    
    res.status(201).json({
        success: true,
        message: 'Order placed successfully',
        data: {
            orderId: orderId,
            orderNumber: orderNumber,
            total: total,
            paymentStatus: newOrder.paymentStatus,
            estimatedDelivery: newOrder.estimatedDelivery,
            message: paymentMethod === 'cod' 
                ? 'Your order has been placed. Pay on delivery.' 
                : 'Your order has been placed and payment received.'
        }
    });
});

// GET /orders/:id/track
router.get('/:id/track', (req, res) => {
    const order = orders.find(o => o.id === req.params.id || o.orderNumber === req.params.id);
    
    if (!order) {
        return res.status(404).json({
            success: false,
            message: 'Order not found'
        });
    }
    
    const trackingSteps = [
        { status: 'pending', label: 'Order Placed', icon: 'fa-clipboard-check' },
        { status: 'confirmed', label: 'Confirmed', icon: 'fa-check-circle' },
        { status: 'processing', label: 'Preparing', icon: 'fa-fire' },
        { status: 'handover', label: 'Ready', icon: 'fa-box' },
        { status: 'picked_up', label: 'Picked Up', icon: 'fa-motorcycle' },
        { status: 'on_the_way', label: 'On the Way', icon: 'fa-truck' },
        { status: 'delivered', label: 'Delivered', icon: 'fa-home' }
    ];
    
    const currentStepIndex = trackingSteps.findIndex(s => s.status === order.status);
    
    res.json({
        success: true,
        message: 'Order tracking info',
        data: {
            orderId: order.id,
            orderNumber: order.orderNumber,
            currentStatus: order.status,
            statusHistory: order.statusHistory,
            trackingSteps: trackingSteps.map((step, index) => ({
                ...step,
                completed: index < currentStepIndex,
                current: index === currentStepIndex,
                timestamp: order.statusHistory.find(h => h.status === step.status)?.timestamp
            })),
            deliveryMan: order.deliveryManId ? {
                id: order.deliveryManId,
                name: order.deliveryManName,
                phone: order.deliveryManPhone,
                image: '/images/delivery-man.png',
                location: {
                    latitude: 28.6189,
                    longitude: 77.2140
                }
            } : null,
            estimatedDelivery: order.estimatedDelivery,
            deliveryAddress: order.deliveryAddress
        }
    });
});

// POST /orders/:id/cancel
router.post('/:id/cancel', (req, res) => {
    const { reason } = req.body;
    const order = orders.find(o => o.id === req.params.id);
    
    if (!order) {
        return res.status(404).json({
            success: false,
            message: 'Order not found'
        });
    }
    
    // Check if cancellable
    const cancellableStatuses = ['pending', 'confirmed'];
    if (!cancellableStatuses.includes(order.status)) {
        return res.status(400).json({
            success: false,
            message: 'Order cannot be cancelled at this stage'
        });
    }
    
    res.json({
        success: true,
        message: 'Order cancelled successfully',
        data: {
            orderId: order.id,
            status: 'cancelled',
            refundStatus: order.paymentStatus === 'paid' ? 'processing' : null,
            refundAmount: order.paymentStatus === 'paid' ? order.total : 0
        }
    });
});

// POST /orders/:id/reorder
router.post('/:id/reorder', (req, res) => {
    const order = orders.find(o => o.id === req.params.id);
    
    if (!order) {
        return res.status(404).json({
            success: false,
            message: 'Order not found'
        });
    }
    
    res.json({
        success: true,
        message: 'Items added to cart for reorder',
        data: {
            items: order.items,
            storeId: order.storeId,
            storeName: order.storeName,
            redirectTo: '/cart'
        }
    });
});

module.exports = router;

