/**
 * Customer Routes
 * ===============
 * GET /api/v1/customer/profile
 * PUT /api/v1/customer/profile
 * GET /api/v1/customer/addresses
 * POST /api/v1/customer/addresses
 * PUT /api/v1/customer/addresses/:id
 * DELETE /api/v1/customer/addresses/:id
 * GET /api/v1/customer/wallet
 * POST /api/v1/customer/wallet/add
 * GET /api/v1/customer/wallet/transactions
 * GET /api/v1/customer/loyalty-points
 * POST /api/v1/customer/loyalty-points/convert
 * GET /api/v1/customer/referral
 * GET /api/v1/customer/wishlist
 * POST /api/v1/customer/wishlist/add
 * DELETE /api/v1/customer/wishlist/:id
 */

const express = require('express');
const router = express.Router();
const { users, addresses, walletTransactions, items, stores } = require('../data/sampleData');
const { v4: uuidv4 } = require('uuid');

// GET /customer/profile
router.get('/profile', (req, res) => {
    const user = users[0]; // Demo user
    
    res.json({
        success: true,
        message: 'Profile retrieved',
        data: {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            phone: user.phone,
            avatar: user.avatar,
            referralCode: user.referralCode,
            walletBalance: 353,
            loyaltyPoints: 1250,
            orderCount: 15,
            memberSince: user.createdAt,
            isVerified: user.isVerified
        }
    });
});

// PUT /customer/profile
router.put('/profile', (req, res) => {
    const { firstName, lastName, email, avatar } = req.body;
    
    res.json({
        success: true,
        message: 'Profile updated successfully',
        data: {
            firstName: firstName || users[0].firstName,
            lastName: lastName || users[0].lastName,
            email: email || users[0].email,
            avatar: avatar
        }
    });
});

// GET /customer/addresses
router.get('/addresses', (req, res) => {
    res.json({
        success: true,
        message: 'Addresses retrieved',
        data: {
            addresses: addresses,
            total: addresses.length
        }
    });
});

// POST /customer/addresses
router.post('/addresses', (req, res) => {
    const { type, label, address, landmark, latitude, longitude, contactName, contactPhone, isDefault } = req.body;
    
    const newAddress = {
        id: `addr_${uuidv4().slice(0, 8)}`,
        userId: 'usr_001',
        type: type || 'other',
        label: label,
        address: address,
        landmark: landmark,
        latitude: latitude,
        longitude: longitude,
        contactName: contactName,
        contactPhone: contactPhone,
        isDefault: isDefault || false,
        createdAt: new Date().toISOString()
    };
    
    res.status(201).json({
        success: true,
        message: 'Address added successfully',
        data: newAddress
    });
});

// PUT /customer/addresses/:id
router.put('/addresses/:id', (req, res) => {
    const addressId = req.params.id;
    const updates = req.body;
    
    const address = addresses.find(a => a.id === addressId);
    
    if (!address) {
        return res.status(404).json({
            success: false,
            message: 'Address not found'
        });
    }
    
    res.json({
        success: true,
        message: 'Address updated successfully',
        data: { ...address, ...updates }
    });
});

// DELETE /customer/addresses/:id
router.delete('/addresses/:id', (req, res) => {
    const addressId = req.params.id;
    
    res.json({
        success: true,
        message: 'Address deleted successfully'
    });
});

// GET /customer/wallet
router.get('/wallet', (req, res) => {
    const balance = walletTransactions.reduce((sum, txn) => {
        return txn.type === 'credit' ? sum + txn.amount : sum - txn.amount;
    }, 0);
    
    res.json({
        success: true,
        message: 'Wallet info retrieved',
        data: {
            balance: balance,
            currency: 'INR',
            recentTransactions: walletTransactions.slice(0, 5)
        }
    });
});

// POST /customer/wallet/add
router.post('/wallet/add', (req, res) => {
    const { amount, method } = req.body;
    
    if (amount <= 0) {
        return res.status(400).json({
            success: false,
            message: 'Amount must be greater than 0'
        });
    }
    
    res.json({
        success: true,
        message: 'Fund added to wallet successfully',
        data: {
            transactionId: `txn_${uuidv4().slice(0, 8)}`,
            amount: amount,
            method: method,
            newBalance: 353 + amount,
            status: 'completed'
        }
    });
});

// GET /customer/wallet/transactions
router.get('/wallet/transactions', (req, res) => {
    const { type, page = 1, limit = 20 } = req.query;
    
    let transactions = [...walletTransactions];
    
    if (type) {
        transactions = transactions.filter(t => t.type === type);
    }
    
    res.json({
        success: true,
        message: 'Transactions retrieved',
        data: {
            transactions: transactions,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total: transactions.length
            }
        }
    });
});

// GET /customer/loyalty-points
router.get('/loyalty-points', (req, res) => {
    res.json({
        success: true,
        message: 'Loyalty points info retrieved',
        data: {
            points: 1250,
            convertibleAmount: 12.50,
            conversionRate: '100 points = ₹1',
            minConvertiblePoints: 100,
            history: [
                { id: 1, type: 'earned', points: 50, description: 'Order #12345', date: '2024-12-04' },
                { id: 2, type: 'earned', points: 75, description: 'Order #12344', date: '2024-12-03' },
                { id: 3, type: 'converted', points: -500, description: 'Converted to wallet', date: '2024-12-01' }
            ]
        }
    });
});

// POST /customer/loyalty-points/convert
router.post('/loyalty-points/convert', (req, res) => {
    const { points } = req.body;
    
    if (points < 100) {
        return res.status(400).json({
            success: false,
            message: 'Minimum 100 points required for conversion'
        });
    }
    
    const amount = points / 100;
    
    res.json({
        success: true,
        message: 'Points converted successfully',
        data: {
            pointsConverted: points,
            amountCredited: amount,
            remainingPoints: 1250 - points,
            newWalletBalance: 353 + amount
        }
    });
});

// GET /customer/referral
router.get('/referral', (req, res) => {
    res.json({
        success: true,
        message: 'Referral info retrieved',
        data: {
            referralCode: 'THISAIJOHN01',
            referralLink: 'https://thisai.com/ref/THISAIJOHN01',
            bonusPerReferral: 100,
            totalReferrals: 5,
            totalEarned: 500,
            pendingReferrals: 2,
            referralHistory: [
                { id: 1, name: 'Jane S.', status: 'completed', earned: 100, date: '2024-12-01' },
                { id: 2, name: 'Mike D.', status: 'completed', earned: 100, date: '2024-11-28' },
                { id: 3, name: 'Sarah K.', status: 'pending', earned: 0, date: '2024-12-03' }
            ]
        }
    });
});

// GET /customer/wishlist
router.get('/wishlist', (req, res) => {
    const wishlistItems = items.slice(0, 3);
    const wishlistStores = stores.slice(0, 2);
    
    res.json({
        success: true,
        message: 'Wishlist retrieved',
        data: {
            items: wishlistItems,
            stores: wishlistStores,
            itemCount: wishlistItems.length,
            storeCount: wishlistStores.length
        }
    });
});

// POST /customer/wishlist/add
router.post('/wishlist/add', (req, res) => {
    const { type, id } = req.body;
    
    res.json({
        success: true,
        message: `${type === 'item' ? 'Item' : 'Store'} added to wishlist`,
        data: {
            type: type,
            id: id
        }
    });
});

// DELETE /customer/wishlist/:id
router.delete('/wishlist/:id', (req, res) => {
    res.json({
        success: true,
        message: 'Removed from wishlist'
    });
});

module.exports = router;

