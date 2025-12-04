/**
 * Taxi Routes
 * ===========
 * GET /api/v1/taxi/vehicles
 * POST /api/v1/taxi/estimate
 * POST /api/v1/taxi/book
 * GET /api/v1/taxi/:id
 * GET /api/v1/taxi/:id/track
 * POST /api/v1/taxi/:id/cancel
 * GET /api/v1/taxi/history
 */

const express = require('express');
const router = express.Router();
const { taxiVehicles } = require('../data/sampleData');
const { v4: uuidv4 } = require('uuid');

// GET /taxi/vehicles
router.get('/vehicles', (req, res) => {
    const { type, seats, ac } = req.query;
    
    let vehicles = [...taxiVehicles];
    
    if (type) {
        vehicles = vehicles.filter(v => v.type === type);
    }
    
    if (seats) {
        vehicles = vehicles.filter(v => v.seats >= parseInt(seats));
    }
    
    if (ac === 'true') {
        vehicles = vehicles.filter(v => v.ac);
    }
    
    res.json({
        success: true,
        message: 'Vehicles retrieved',
        data: {
            vehicles: vehicles.filter(v => v.isAvailable),
            total: vehicles.length
        }
    });
});

// POST /taxi/estimate
router.post('/estimate', (req, res) => {
    const { pickupLocation, dropLocation, vehicleId, tripType, duration } = req.body;
    
    const vehicle = taxiVehicles.find(v => v.id === vehicleId) || taxiVehicles[0];
    const distance = 12; // Sample distance in km
    const estimatedTime = 25; // Sample time in minutes
    
    let fare;
    if (tripType === 'hourly') {
        const hours = duration || 1;
        fare = vehicle.basePrice + (hours * 150);
    } else {
        fare = vehicle.basePrice + (distance * vehicle.pricePerKm) + (estimatedTime * vehicle.pricePerMin);
    }
    
    res.json({
        success: true,
        message: 'Fare estimated',
        data: {
            vehicle: {
                id: vehicle.id,
                name: vehicle.name,
                type: vehicle.type
            },
            distance: `${distance} km`,
            duration: `${estimatedTime} min`,
            tripType: tripType || 'distance',
            fareBreakdown: {
                baseFare: vehicle.basePrice,
                distanceCharge: distance * vehicle.pricePerKm,
                timeCharge: estimatedTime * vehicle.pricePerMin,
                total: Math.round(fare)
            },
            estimatedPickupTime: `${vehicle.estimatedTime}`
        }
    });
});

// POST /taxi/book
router.post('/book', (req, res) => {
    const {
        vehicleId,
        pickupLocation,
        dropLocation,
        pickupAddress,
        dropAddress,
        tripType,
        scheduledTime,
        paymentMethod,
        couponCode
    } = req.body;
    
    const bookingId = `trip_${uuidv4().slice(0, 8)}`;
    const vehicle = taxiVehicles.find(v => v.id === vehicleId) || taxiVehicles[0];
    
    res.status(201).json({
        success: true,
        message: 'Trip booked successfully',
        data: {
            bookingId: bookingId,
            vehicle: {
                name: vehicle.name,
                type: vehicle.type,
                image: vehicle.image
            },
            status: scheduledTime ? 'scheduled' : 'searching',
            estimatedFare: 245,
            estimatedPickup: scheduledTime || '5-8 min',
            driver: null, // Will be assigned
            message: scheduledTime 
                ? `Your ride is scheduled for ${scheduledTime}`
                : 'Searching for nearby drivers...'
        }
    });
});

// GET /taxi/:id
router.get('/:id', (req, res) => {
    const tripId = req.params.id;
    
    // Sample trip data
    const trip = {
        id: tripId,
        status: 'on_trip',
        vehicle: {
            id: 'veh_002',
            name: 'Comfort',
            type: 'sedan',
            number: 'DL01AB5678'
        },
        driver: {
            id: 'drv_001',
            name: 'Amit Sharma',
            phone: '+919876543288',
            image: '/images/driver.png',
            rating: 4.8,
            trips: 1250
        },
        pickup: {
            address: '123 Main Street, City',
            latitude: 28.6139,
            longitude: 77.2090
        },
        drop: {
            address: '456 Business Park, Downtown',
            latitude: 28.6229,
            longitude: 77.2195
        },
        fare: 245,
        paymentMethod: 'wallet',
        paymentStatus: 'pending',
        otp: '4521',
        startedAt: '2024-12-04T10:30:00Z',
        estimatedArrival: '2024-12-04T10:55:00Z'
    };
    
    res.json({
        success: true,
        message: 'Trip details retrieved',
        data: trip
    });
});

// GET /taxi/:id/track
router.get('/:id/track', (req, res) => {
    res.json({
        success: true,
        message: 'Trip tracking info',
        data: {
            tripId: req.params.id,
            status: 'on_trip',
            driverLocation: {
                latitude: 28.6189,
                longitude: 77.2140
            },
            eta: '12 min',
            distanceRemaining: '4.5 km',
            route: [
                { lat: 28.6139, lng: 77.2090 },
                { lat: 28.6150, lng: 77.2100 },
                { lat: 28.6189, lng: 77.2140 },
                { lat: 28.6229, lng: 77.2195 }
            ]
        }
    });
});

// POST /taxi/:id/cancel
router.post('/:id/cancel', (req, res) => {
    const { reason } = req.body;
    
    res.json({
        success: true,
        message: 'Trip cancelled',
        data: {
            tripId: req.params.id,
            status: 'cancelled',
            cancellationFee: 25,
            reason: reason
        }
    });
});

// GET /taxi/history
router.get('/history', (req, res) => {
    const { page = 1, limit = 10 } = req.query;
    
    const trips = [
        {
            id: 'trip_001',
            date: '2024-12-03T15:30:00Z',
            pickup: 'Central Mall',
            drop: 'Airport Terminal 3',
            fare: 450,
            status: 'completed',
            vehicleName: 'Premium',
            driverName: 'Raj Kumar',
            rating: 5
        },
        {
            id: 'trip_002',
            date: '2024-12-01T09:15:00Z',
            pickup: 'Home',
            drop: 'Office',
            fare: 180,
            status: 'completed',
            vehicleName: 'Economy',
            driverName: 'Amit Sharma',
            rating: 4
        },
        {
            id: 'trip_003',
            date: '2024-11-28T20:00:00Z',
            pickup: 'Restaurant',
            drop: 'Home',
            fare: 145,
            status: 'cancelled',
            vehicleName: 'Comfort',
            driverName: null,
            rating: null
        }
    ];
    
    res.json({
        success: true,
        message: 'Trip history retrieved',
        data: {
            trips: trips,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total: trips.length
            }
        }
    });
});

module.exports = router;

