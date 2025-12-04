/**
 * Coupons Routes
 * ==============
 * GET /api/v1/coupons
 * POST /api/v1/coupons/apply
 * POST /api/v1/coupons/remove
 */

const express = require('express');
const router = express.Router();
const { coupons } = require('../data/sampleData');

// GET /coupons
router.get('/', (req, res) => {
    const { moduleId, storeId } = req.query;
    
    let availableCoupons = coupons.filter(c => c.isActive && new Date(c.endDate) > new Date());
    
    if (moduleId) {
        availableCoupons = availableCoupons.filter(c => 
            !c.moduleIds || c.moduleIds.includes(parseInt(moduleId))
        );
    }
    
    if (storeId) {
        availableCoupons = availableCoupons.filter(c =>
            !c.storeIds || c.storeIds.includes(storeId)
        );
    }
    
    res.json({
        success: true,
        message: 'Coupons retrieved',
        data: {
            coupons: availableCoupons.map(c => ({
                code: c.code,
                title: c.title,
                description: c.description,
                type: c.type,
                value: c.value,
                maxDiscount: c.maxDiscount,
                minOrder: c.minOrder,
                validTill: c.endDate
            })),
            total: availableCoupons.length
        }
    });
});

// POST /coupons/apply
router.post('/apply', (req, res) => {
    const { code, orderAmount, moduleId, storeId } = req.body;
    
    const coupon = coupons.find(c => c.code === code.toUpperCase());
    
    if (!coupon) {
        return res.status(400).json({
            success: false,
            message: 'Invalid coupon code'
        });
    }
    
    if (!coupon.isActive) {
        return res.status(400).json({
            success: false,
            message: 'This coupon is no longer active'
        });
    }
    
    if (new Date(coupon.endDate) < new Date()) {
        return res.status(400).json({
            success: false,
            message: 'This coupon has expired'
        });
    }
    
    if (orderAmount < coupon.minOrder) {
        return res.status(400).json({
            success: false,
            message: `Minimum order amount is ₹${coupon.minOrder}`
        });
    }
    
    // Calculate discount
    let discount = 0;
    if (coupon.type === 'percentage') {
        discount = (orderAmount * coupon.value) / 100;
        if (coupon.maxDiscount) {
            discount = Math.min(discount, coupon.maxDiscount);
        }
    } else if (coupon.type === 'flat') {
        discount = coupon.value;
    } else if (coupon.type === 'free_delivery') {
        discount = coupon.value; // Delivery charge waiver
    }
    
    discount = Math.round(discount);
    
    res.json({
        success: true,
        message: 'Coupon applied successfully',
        data: {
            code: coupon.code,
            type: coupon.type,
            discount: discount,
            message: `You saved ₹${discount}!`
        }
    });
});

// POST /coupons/remove
router.post('/remove', (req, res) => {
    res.json({
        success: true,
        message: 'Coupon removed',
        data: {
            discount: 0
        }
    });
});

module.exports = router;

