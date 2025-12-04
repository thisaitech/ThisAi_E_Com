/**
 * Parcel Routes
 * =============
 * GET /api/v1/parcel/categories
 * POST /api/v1/parcel/calculate
 * POST /api/v1/parcel/request
 * GET /api/v1/parcel/:id
 * GET /api/v1/parcel/:id/track
 * POST /api/v1/parcel/:id/cancel
 */

const express = require('express');
const router = express.Router();
const { parcelCategories } = require('../data/sampleData');
const { v4: uuidv4 } = require('uuid');

// GET /parcel/categories
router.get('/categories', (req, res) => {
    res.json({
        success: true,
        message: 'Parcel categories retrieved',
        data: {
            categories: parcelCategories,
            total: parcelCategories.length
        }
    });
});

// POST /parcel/calculate
router.post('/calculate', (req, res) => {
    const { categoryId, pickupLocation, deliveryLocation, distance } = req.body;
    
    const category = parcelCategories.find(c => c.id === categoryId);
    
    if (!category) {
        return res.status(400).json({
            success: false,
            message: 'Invalid category'
        });
    }
    
    const distanceKm = distance || 5; // Default 5km if not provided
    const perKmCharge = 5;
    const totalCharge = category.baseCharge + (distanceKm * perKmCharge);
    
    res.json({
        success: true,
        message: 'Charge calculated',
        data: {
            category: category.name,
            baseCharge: category.baseCharge,
            distance: distanceKm,
            perKmCharge: perKmCharge,
            distanceCharge: distanceKm * perKmCharge,
            totalCharge: totalCharge,
            estimatedTime: `${20 + (distanceKm * 3)}-${30 + (distanceKm * 4)} min`
        }
    });
});

// POST /parcel/request
router.post('/request', (req, res) => {
    const {
        categoryId,
        sender,
        receiver,
        pickupAddress,
        deliveryAddress,
        chargePayBy,
        note,
        paymentMethod
    } = req.body;
    
    const parcelId = `prc_${uuidv4().slice(0, 8)}`;
    const trackingNumber = `TRK${Date.now().toString().slice(-8)}`;
    
    res.status(201).json({
        success: true,
        message: 'Parcel request submitted successfully',
        data: {
            parcelId: parcelId,
            trackingNumber: trackingNumber,
            status: 'pending',
            charge: 74, // Sample charge
            estimatedPickup: '15-20 min',
            estimatedDelivery: '45-60 min',
            message: 'A delivery partner will be assigned shortly'
        }
    });
});

// GET /parcel/:id
router.get('/:id', (req, res) => {
    const parcelId = req.params.id;
    
    // Sample parcel data
    const parcel = {
        id: parcelId,
        trackingNumber: 'TRK12345678',
        category: 'Documents',
        status: 'picked_up',
        sender: {
            name: 'John Doe',
            phone: '+919876543210',
            address: '123 Main Street, City'
        },
        receiver: {
            name: 'Jane Smith',
            phone: '+919876543211',
            address: '456 Oak Avenue, Town'
        },
        charge: 74,
        chargePayBy: 'sender',
        paymentStatus: 'paid',
        deliveryMan: {
            id: 'dm_001',
            name: 'Raj Kumar',
            phone: '+919876543299',
            vehicleNumber: 'DL01AB1234'
        },
        createdAt: '2024-12-04T10:00:00Z',
        pickedAt: '2024-12-04T10:20:00Z',
        estimatedDelivery: '2024-12-04T11:00:00Z'
    };
    
    res.json({
        success: true,
        message: 'Parcel details retrieved',
        data: parcel
    });
});

// GET /parcel/:id/track
router.get('/:id/track', (req, res) => {
    const parcelId = req.params.id;
    
    res.json({
        success: true,
        message: 'Parcel tracking info',
        data: {
            parcelId: parcelId,
            trackingNumber: 'TRK12345678',
            currentStatus: 'picked_up',
            statusHistory: [
                { status: 'pending', label: 'Request Placed', timestamp: '2024-12-04T10:00:00Z' },
                { status: 'confirmed', label: 'Confirmed', timestamp: '2024-12-04T10:05:00Z' },
                { status: 'assigned', label: 'Delivery Partner Assigned', timestamp: '2024-12-04T10:10:00Z' },
                { status: 'picked_up', label: 'Parcel Picked Up', timestamp: '2024-12-04T10:20:00Z' }
            ],
            upcomingSteps: [
                { status: 'on_the_way', label: 'On the Way' },
                { status: 'delivered', label: 'Delivered' }
            ],
            deliveryMan: {
                name: 'Raj Kumar',
                phone: '+919876543299',
                currentLocation: {
                    latitude: 28.6189,
                    longitude: 77.2140
                }
            },
            estimatedDelivery: '2024-12-04T11:00:00Z'
        }
    });
});

// POST /parcel/:id/cancel
router.post('/:id/cancel', (req, res) => {
    const { reason } = req.body;
    
    res.json({
        success: true,
        message: 'Parcel request cancelled',
        data: {
            parcelId: req.params.id,
            status: 'cancelled',
            refundStatus: 'processing',
            refundAmount: 74
        }
    });
});

module.exports = router;

