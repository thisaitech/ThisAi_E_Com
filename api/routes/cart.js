/**
 * Cart Routes
 * ===========
 * GET /api/v1/cart
 * POST /api/v1/cart/add
 * PUT /api/v1/cart/update
 * DELETE /api/v1/cart/remove/:id
 * DELETE /api/v1/cart/clear
 */

const express = require('express');
const router = express.Router();

// In-memory cart (would be stored in database/session in production)
let cart = {
    items: [],
    storeId: null,
    storeName: null,
    moduleId: null
};

// GET /cart
router.get('/', (req, res) => {
    const subtotal = cart.items.reduce((sum, item) => sum + item.total, 0);
    const deliveryCharge = subtotal > 499 ? 0 : 40;
    const tax = Math.round(subtotal * 0.05);
    
    res.json({
        success: true,
        message: 'Cart retrieved',
        data: {
            cart: {
                items: cart.items,
                storeId: cart.storeId,
                storeName: cart.storeName,
                moduleId: cart.moduleId,
                itemCount: cart.items.reduce((sum, item) => sum + item.quantity, 0)
            },
            summary: {
                subtotal: subtotal,
                deliveryCharge: deliveryCharge,
                tax: tax,
                discount: 0,
                total: subtotal + deliveryCharge + tax
            }
        }
    });
});

// POST /cart/add
router.post('/add', (req, res) => {
    const { itemId, name, price, quantity, storeId, storeName, moduleId, variations, addons, image } = req.body;
    
    // Check if item from different store
    if (cart.storeId && cart.storeId !== storeId) {
        return res.status(400).json({
            success: false,
            message: 'You have items from another store. Clear cart to add items from this store.',
            data: {
                currentStore: cart.storeName,
                newStore: storeName
            }
        });
    }
    
    // Check if item already exists
    const existingIndex = cart.items.findIndex(i => 
        i.itemId === itemId && 
        JSON.stringify(i.variations) === JSON.stringify(variations) &&
        JSON.stringify(i.addons) === JSON.stringify(addons)
    );
    
    if (existingIndex > -1) {
        cart.items[existingIndex].quantity += quantity;
        cart.items[existingIndex].total = cart.items[existingIndex].quantity * cart.items[existingIndex].unitPrice;
    } else {
        const addonsTotal = (addons || []).reduce((sum, a) => sum + a.price, 0);
        const variationsTotal = (variations || []).reduce((sum, v) => sum + (v.selectedOption?.price || 0), 0);
        const unitPrice = price + addonsTotal + variationsTotal;
        
        cart.items.push({
            cartItemId: `cart_${Date.now()}`,
            itemId,
            name,
            image,
            unitPrice,
            quantity,
            total: unitPrice * quantity,
            variations,
            addons
        });
    }
    
    cart.storeId = storeId;
    cart.storeName = storeName;
    cart.moduleId = moduleId;
    
    res.json({
        success: true,
        message: 'Item added to cart',
        data: {
            cart: cart,
            itemCount: cart.items.reduce((sum, item) => sum + item.quantity, 0)
        }
    });
});

// PUT /cart/update
router.put('/update', (req, res) => {
    const { cartItemId, quantity } = req.body;
    
    const itemIndex = cart.items.findIndex(i => i.cartItemId === cartItemId);
    
    if (itemIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'Cart item not found'
        });
    }
    
    if (quantity <= 0) {
        cart.items.splice(itemIndex, 1);
    } else {
        cart.items[itemIndex].quantity = quantity;
        cart.items[itemIndex].total = cart.items[itemIndex].unitPrice * quantity;
    }
    
    // Clear cart metadata if empty
    if (cart.items.length === 0) {
        cart.storeId = null;
        cart.storeName = null;
        cart.moduleId = null;
    }
    
    res.json({
        success: true,
        message: quantity <= 0 ? 'Item removed from cart' : 'Cart updated',
        data: {
            cart: cart,
            itemCount: cart.items.reduce((sum, item) => sum + item.quantity, 0)
        }
    });
});

// DELETE /cart/remove/:id
router.delete('/remove/:id', (req, res) => {
    const cartItemId = req.params.id;
    
    cart.items = cart.items.filter(i => i.cartItemId !== cartItemId);
    
    if (cart.items.length === 0) {
        cart.storeId = null;
        cart.storeName = null;
        cart.moduleId = null;
    }
    
    res.json({
        success: true,
        message: 'Item removed from cart',
        data: {
            cart: cart,
            itemCount: cart.items.reduce((sum, item) => sum + item.quantity, 0)
        }
    });
});

// DELETE /cart/clear
router.delete('/clear', (req, res) => {
    cart = {
        items: [],
        storeId: null,
        storeName: null,
        moduleId: null
    };
    
    res.json({
        success: true,
        message: 'Cart cleared',
        data: {
            cart: cart
        }
    });
});

module.exports = router;

