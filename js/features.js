/**
 * ThisAI E-Commerce - Extended Features Module
 * Based on 6amMart Flutter App Analysis
 * ============================================
 * 
 * FRAMEWORK STRUCTURE:
 * - Flutter-based mobile app converted to responsive web
 * - Multi-module architecture (Food, Grocery, Pharmacy, Parcel, Taxi)
 * - Firebase integration (Auth, Messaging, Analytics)
 * - Google Maps integration
 * - Multiple payment gateways
 * - Real-time order tracking
 * - Multi-language support (i18n)
 */

// =========================================
// Module Configuration
// =========================================
const ModuleConfig = {
    food: {
        name: 'Food',
        icon: 'fa-utensils',
        color: '#0D9488',
        description: 'Order delicious food from nearby restaurants',
        features: ['restaurants', 'menu', 'offers', 'reviews']
    },
    grocery: {
        name: 'Grocery',
        icon: 'fa-shopping-basket',
        color: '#10B981',
        description: 'Fresh groceries delivered to your door',
        features: ['stores', 'categories', 'brands', 'flash-sale']
    },
    pharmacy: {
        name: 'Pharmacy',
        icon: 'fa-pills',
        color: '#3B82F6',
        description: 'Medicines & healthcare products',
        features: ['prescription-upload', 'otc', 'healthcare']
    },
    parcel: {
        name: 'Parcel',
        icon: 'fa-box',
        color: '#F59E0B',
        description: 'Send parcels anywhere instantly',
        features: ['pickup', 'delivery', 'tracking']
    },
    taxi: {
        name: 'Taxi',
        icon: 'fa-car',
        color: '#8B5CF6',
        description: 'Book rides & car rentals',
        features: ['ride-booking', 'car-rental', 'trip-history']
    }
};

// =========================================
// Wallet System
// =========================================
const WalletSystem = {
    balance: 0,
    transactions: [],
    
    init() {
        this.loadBalance();
    },
    
    loadBalance() {
        const saved = localStorage.getItem('wallet_balance');
        this.balance = saved ? parseFloat(saved) : 0;
        this.updateUI();
    },
    
    addFunds(amount, method = 'digital') {
        this.balance += amount;
        this.transactions.push({
            id: Date.now(),
            type: 'credit',
            amount: amount,
            method: method,
            date: new Date().toISOString(),
            description: `Added via ${method}`
        });
        this.save();
        showToast(`₹${amount} added to wallet`);
    },
    
    deductFunds(amount, orderId) {
        if (this.balance >= amount) {
            this.balance -= amount;
            this.transactions.push({
                id: Date.now(),
                type: 'debit',
                amount: amount,
                orderId: orderId,
                date: new Date().toISOString(),
                description: `Order #${orderId}`
            });
            this.save();
            return true;
        }
        return false;
    },
    
    save() {
        localStorage.setItem('wallet_balance', this.balance.toString());
        localStorage.setItem('wallet_transactions', JSON.stringify(this.transactions));
        this.updateUI();
    },
    
    updateUI() {
        const walletElements = document.querySelectorAll('.wallet-value');
        walletElements.forEach(el => {
            if (el.closest('.wallet-item')?.querySelector('.wallet-icon.wallet')) {
                el.textContent = `₹${this.balance.toFixed(2)}`;
            }
        });
    }
};

// =========================================
// Loyalty Points System
// =========================================
const LoyaltySystem = {
    points: 0,
    pointsPerRupee: 1, // Points earned per rupee spent
    conversionRate: 100, // Points needed for ₹1
    
    init() {
        this.loadPoints();
    },
    
    loadPoints() {
        const saved = localStorage.getItem('loyalty_points');
        this.points = saved ? parseInt(saved) : 0;
        this.updateUI();
    },
    
    earnPoints(orderAmount) {
        const earned = Math.floor(orderAmount * this.pointsPerRupee);
        this.points += earned;
        this.save();
        showToast(`You earned ${earned} loyalty points!`);
        return earned;
    },
    
    convertToWallet(pointsToConvert) {
        if (pointsToConvert <= this.points && pointsToConvert >= this.conversionRate) {
            const amount = pointsToConvert / this.conversionRate;
            this.points -= pointsToConvert;
            WalletSystem.addFunds(amount, 'loyalty-conversion');
            this.save();
            showToast(`${pointsToConvert} points converted to ₹${amount}`);
            return true;
        }
        return false;
    },
    
    save() {
        localStorage.setItem('loyalty_points', this.points.toString());
        this.updateUI();
    },
    
    updateUI() {
        const pointsElements = document.querySelectorAll('.wallet-value');
        pointsElements.forEach(el => {
            if (el.closest('.wallet-item')?.querySelector('.wallet-icon.points')) {
                el.textContent = this.points.toString();
            }
        });
    }
};

// =========================================
// Referral System
// =========================================
const ReferralSystem = {
    code: null,
    referrals: [],
    earnPerReferral: 100,
    
    init() {
        this.generateCode();
        this.loadReferrals();
    },
    
    generateCode() {
        const userId = localStorage.getItem('user_id') || this.generateUserId();
        this.code = `THISAI${userId.toUpperCase().slice(0, 6)}`;
    },
    
    generateUserId() {
        const id = Math.random().toString(36).substring(2, 10);
        localStorage.setItem('user_id', id);
        return id;
    },
    
    loadReferrals() {
        const saved = localStorage.getItem('referrals');
        this.referrals = saved ? JSON.parse(saved) : [];
    },
    
    applyReferralCode(code) {
        // Validate and apply referral code
        if (code && code.startsWith('THISAI')) {
            showToast('Referral code applied! You\'ll get ₹100 on first order');
            localStorage.setItem('applied_referral', code);
            return true;
        }
        showToast('Invalid referral code');
        return false;
    },
    
    copyCode() {
        if (navigator.clipboard && this.code) {
            navigator.clipboard.writeText(this.code).then(() => {
                showToast('Referral code copied!');
            });
        }
    },
    
    shareCode() {
        const shareData = {
            title: 'ThisAI E-Commerce',
            text: `Use my referral code ${this.code} to get ₹100 off on your first order!`,
            url: window.location.origin
        };
        
        if (navigator.share) {
            navigator.share(shareData);
        } else {
            this.copyCode();
        }
    }
};

// =========================================
// Address Management
// =========================================
const AddressManager = {
    addresses: [],
    selectedAddress: null,
    
    init() {
        this.loadAddresses();
    },
    
    loadAddresses() {
        const saved = localStorage.getItem('addresses');
        this.addresses = saved ? JSON.parse(saved) : [
            {
                id: 1,
                type: 'home',
                label: 'Home',
                address: '123 Main Street, City, State 12345',
                lat: 0,
                lng: 0,
                isDefault: true
            },
            {
                id: 2,
                type: 'office',
                label: 'Office',
                address: '456 Business Park, Suite 100',
                lat: 0,
                lng: 0,
                isDefault: false
            }
        ];
        this.selectedAddress = this.addresses.find(a => a.isDefault) || this.addresses[0];
    },
    
    addAddress(addressData) {
        const newAddress = {
            id: Date.now(),
            ...addressData,
            isDefault: this.addresses.length === 0
        };
        this.addresses.push(newAddress);
        this.save();
        showToast('Address added successfully');
        return newAddress;
    },
    
    updateAddress(id, updates) {
        const index = this.addresses.findIndex(a => a.id === id);
        if (index !== -1) {
            this.addresses[index] = { ...this.addresses[index], ...updates };
            this.save();
            showToast('Address updated');
        }
    },
    
    deleteAddress(id) {
        this.addresses = this.addresses.filter(a => a.id !== id);
        this.save();
        showToast('Address deleted');
    },
    
    setDefault(id) {
        this.addresses.forEach(a => a.isDefault = a.id === id);
        this.selectedAddress = this.addresses.find(a => a.id === id);
        this.save();
        this.updateLocationUI();
    },
    
    save() {
        localStorage.setItem('addresses', JSON.stringify(this.addresses));
    },
    
    updateLocationUI() {
        const locationAddress = document.querySelector('.location-address');
        if (locationAddress && this.selectedAddress) {
            locationAddress.textContent = this.selectedAddress.label || this.selectedAddress.address.substring(0, 20) + '...';
        }
    }
};

// =========================================
// Coupon System
// =========================================
const CouponSystem = {
    availableCoupons: [
        {
            code: 'WELCOME50',
            type: 'percentage',
            value: 50,
            maxDiscount: 100,
            minOrder: 199,
            validTill: '2025-12-31',
            description: '50% off on first order',
            usageLimit: 1
        },
        {
            code: 'FLAT100',
            type: 'flat',
            value: 100,
            minOrder: 499,
            validTill: '2025-12-31',
            description: 'Flat ₹100 off on orders above ₹499'
        },
        {
            code: 'FREEDEL',
            type: 'delivery',
            value: 100,
            minOrder: 299,
            validTill: '2025-12-31',
            description: 'Free delivery on orders above ₹299'
        },
        {
            code: 'THISAI20',
            type: 'percentage',
            value: 20,
            maxDiscount: 200,
            minOrder: 399,
            validTill: '2025-12-31',
            description: '20% off up to ₹200'
        }
    ],
    appliedCoupon: null,
    
    validateCoupon(code, orderAmount) {
        const coupon = this.availableCoupons.find(c => c.code === code.toUpperCase());
        
        if (!coupon) {
            return { valid: false, message: 'Invalid coupon code' };
        }
        
        if (new Date(coupon.validTill) < new Date()) {
            return { valid: false, message: 'Coupon has expired' };
        }
        
        if (orderAmount < coupon.minOrder) {
            return { valid: false, message: `Minimum order amount is ₹${coupon.minOrder}` };
        }
        
        return { valid: true, coupon };
    },
    
    applyCoupon(code, orderAmount) {
        const result = this.validateCoupon(code, orderAmount);
        
        if (result.valid) {
            this.appliedCoupon = result.coupon;
            const discount = this.calculateDiscount(orderAmount);
            showToast(`Coupon applied! You save ₹${discount}`);
            return { success: true, discount };
        }
        
        showToast(result.message);
        return { success: false, discount: 0 };
    },
    
    calculateDiscount(orderAmount) {
        if (!this.appliedCoupon) return 0;
        
        const coupon = this.appliedCoupon;
        
        if (coupon.type === 'percentage') {
            let discount = (orderAmount * coupon.value) / 100;
            if (coupon.maxDiscount) {
                discount = Math.min(discount, coupon.maxDiscount);
            }
            return Math.round(discount);
        }
        
        if (coupon.type === 'flat') {
            return coupon.value;
        }
        
        return 0;
    },
    
    removeCoupon() {
        this.appliedCoupon = null;
        showToast('Coupon removed');
    }
};

// =========================================
// Order Tracking System
// =========================================
const OrderTracker = {
    activeOrders: [],
    
    statuses: {
        pending: { label: 'Order Placed', icon: 'fa-clipboard-check', color: '#F59E0B' },
        confirmed: { label: 'Confirmed', icon: 'fa-check-circle', color: '#10B981' },
        processing: { label: 'Preparing', icon: 'fa-fire', color: '#F97316' },
        handover: { label: 'Ready', icon: 'fa-box', color: '#3B82F6' },
        picked_up: { label: 'Picked Up', icon: 'fa-motorcycle', color: '#8B5CF6' },
        on_the_way: { label: 'On the Way', icon: 'fa-truck', color: '#0D9488' },
        delivered: { label: 'Delivered', icon: 'fa-home', color: '#10B981' },
        cancelled: { label: 'Cancelled', icon: 'fa-times-circle', color: '#EF4444' }
    },
    
    trackOrder(orderId) {
        const order = this.activeOrders.find(o => o.id === orderId);
        if (order) {
            this.showTrackingModal(order);
        }
    },
    
    updateStatus(orderId, newStatus) {
        const order = this.activeOrders.find(o => o.id === orderId);
        if (order) {
            order.status = newStatus;
            order.statusHistory.push({
                status: newStatus,
                timestamp: new Date().toISOString()
            });
            this.notifyStatusChange(order);
        }
    },
    
    notifyStatusChange(order) {
        const status = this.statuses[order.status];
        showToast(`Order #${order.id}: ${status.label}`);
        
        // Push notification if supported
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('Order Update', {
                body: `Your order is now: ${status.label}`,
                icon: '/favicon.ico'
            });
        }
    },
    
    getEstimatedTime(order) {
        const baseTime = 30; // minutes
        const statusIndex = Object.keys(this.statuses).indexOf(order.status);
        return Math.max(5, baseTime - (statusIndex * 5));
    },
    
    showTrackingModal(order) {
        openModal('tracking');
        // Update tracking modal content
        document.querySelector('.order-id').textContent = `Order #${order.id}`;
    }
};

// =========================================
// Payment Gateway Integration
// =========================================
const PaymentGateway = {
    methods: [
        { id: 'cod', name: 'Cash on Delivery', icon: 'fa-money-bill', enabled: true },
        { id: 'wallet', name: 'Wallet', icon: 'fa-wallet', enabled: true },
        { id: 'upi', name: 'UPI', icon: 'fa-mobile-alt', enabled: true },
        { id: 'card', name: 'Credit/Debit Card', icon: 'fa-credit-card', enabled: true },
        { id: 'netbanking', name: 'Net Banking', icon: 'fa-university', enabled: true },
        { id: 'paypal', name: 'PayPal', icon: 'fab fa-paypal', enabled: false }
    ],
    
    selectedMethod: null,
    partialPayment: {
        enabled: false,
        walletAmount: 0
    },
    
    selectMethod(methodId) {
        this.selectedMethod = this.methods.find(m => m.id === methodId);
    },
    
    enablePartialPayment(walletAmount) {
        if (WalletSystem.balance >= walletAmount) {
            this.partialPayment = {
                enabled: true,
                walletAmount: walletAmount
            };
            return true;
        }
        return false;
    },
    
    processPayment(amount, orderId) {
        return new Promise((resolve, reject) => {
            // Simulate payment processing
            setTimeout(() => {
                if (this.selectedMethod.id === 'cod') {
                    resolve({ success: true, method: 'cod' });
                } else if (this.selectedMethod.id === 'wallet') {
                    if (WalletSystem.deductFunds(amount, orderId)) {
                        resolve({ success: true, method: 'wallet' });
                    } else {
                        reject({ error: 'Insufficient wallet balance' });
                    }
                } else {
                    // Simulate online payment
                    resolve({ success: true, method: this.selectedMethod.id, transactionId: `TXN${Date.now()}` });
                }
            }, 1500);
        });
    }
};

// =========================================
// Delivery Instructions
// =========================================
const DeliveryInstructions = {
    presetInstructions: [
        { id: 1, text: 'Deliver to front door', icon: 'fa-door-open' },
        { id: 2, text: 'Deliver to the reception desk', icon: 'fa-concierge-bell' },
        { id: 3, text: 'Call me if I\'m not available', icon: 'fa-phone' },
        { id: 4, text: 'Avoid calling me', icon: 'fa-phone-slash' },
        { id: 5, text: 'Come with no sound', icon: 'fa-bell-slash' },
        { id: 6, text: 'Leave at door', icon: 'fa-box' }
    ],
    
    selectedInstruction: null,
    customNote: '',
    needCutlery: false,
    
    selectInstruction(id) {
        this.selectedInstruction = this.presetInstructions.find(i => i.id === id);
    },
    
    setCustomNote(note) {
        this.customNote = note;
    },
    
    setCutlery(need) {
        this.needCutlery = need;
    },
    
    getInstructions() {
        return {
            preset: this.selectedInstruction,
            custom: this.customNote,
            cutlery: this.needCutlery
        };
    }
};

// =========================================
// Chat System
// =========================================
const ChatSystem = {
    conversations: [],
    activeConversation: null,
    
    types: {
        admin: { name: 'Support', icon: 'fa-headset', color: '#3B82F6' },
        store: { name: 'Store', icon: 'fa-store', color: '#10B981' },
        delivery: { name: 'Delivery', icon: 'fa-motorcycle', color: '#F97316' }
    },
    
    startConversation(type, orderId = null) {
        const conversation = {
            id: Date.now(),
            type: type,
            orderId: orderId,
            messages: [],
            createdAt: new Date().toISOString()
        };
        this.conversations.push(conversation);
        this.activeConversation = conversation;
        return conversation;
    },
    
    sendMessage(text, attachments = []) {
        if (!this.activeConversation) return;
        
        const message = {
            id: Date.now(),
            text: text,
            sender: 'user',
            attachments: attachments,
            timestamp: new Date().toISOString(),
            status: 'sent'
        };
        
        this.activeConversation.messages.push(message);
        this.save();
        
        // Simulate auto-reply
        setTimeout(() => {
            this.receiveMessage('Thanks for your message! We\'ll get back to you shortly.');
        }, 1000);
        
        return message;
    },
    
    receiveMessage(text) {
        if (!this.activeConversation) return;
        
        const message = {
            id: Date.now(),
            text: text,
            sender: this.activeConversation.type,
            timestamp: new Date().toISOString()
        };
        
        this.activeConversation.messages.push(message);
        showToast('New message received');
    },
    
    save() {
        localStorage.setItem('chat_conversations', JSON.stringify(this.conversations));
    }
};

// =========================================
// Prescription Upload (Pharmacy Module)
// =========================================
const PrescriptionUpload = {
    prescriptions: [],
    
    upload(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const prescription = {
                    id: Date.now(),
                    file: e.target.result,
                    filename: file.name,
                    type: file.type,
                    uploadedAt: new Date().toISOString(),
                    status: 'pending'
                };
                this.prescriptions.push(prescription);
                showToast('Prescription uploaded successfully');
                resolve(prescription);
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    },
    
    remove(id) {
        this.prescriptions = this.prescriptions.filter(p => p.id !== id);
    },
    
    getForOrder() {
        return this.prescriptions.filter(p => p.status === 'pending');
    }
};

// =========================================
// Parcel Delivery System
// =========================================
const ParcelSystem = {
    categories: [
        { id: 1, name: 'Documents', icon: 'fa-file-alt', maxWeight: '2kg' },
        { id: 2, name: 'Electronics', icon: 'fa-laptop', maxWeight: '10kg' },
        { id: 3, name: 'Clothing', icon: 'fa-tshirt', maxWeight: '5kg' },
        { id: 4, name: 'Food Items', icon: 'fa-utensils', maxWeight: '5kg' },
        { id: 5, name: 'Fragile', icon: 'fa-wine-glass', maxWeight: '3kg' },
        { id: 6, name: 'Others', icon: 'fa-box', maxWeight: '15kg' }
    ],
    
    currentParcel: null,
    
    createParcel(data) {
        this.currentParcel = {
            id: Date.now(),
            category: data.category,
            sender: data.sender,
            receiver: data.receiver,
            pickupAddress: data.pickupAddress,
            deliveryAddress: data.deliveryAddress,
            chargePayBy: data.chargePayBy || 'sender',
            note: data.note,
            status: 'pending',
            createdAt: new Date().toISOString()
        };
        return this.currentParcel;
    },
    
    calculateCharge(distance) {
        const baseCharge = 49;
        const perKmCharge = 5;
        return baseCharge + (distance * perKmCharge);
    }
};

// =========================================
// Store/Delivery Registration
// =========================================
const RegistrationSystem = {
    storeTypes: ['Restaurant', 'Grocery Store', 'Pharmacy', 'General Store'],
    vehicleTypes: ['Bicycle', 'Motorcycle', 'Car', 'Van'],
    
    registerStore(data) {
        const store = {
            id: Date.now(),
            ...data,
            status: 'pending',
            createdAt: new Date().toISOString()
        };
        localStorage.setItem('store_registration', JSON.stringify(store));
        showToast('Registration submitted! We\'ll review and get back to you.');
        return store;
    },
    
    registerDeliveryMan(data) {
        const deliveryMan = {
            id: Date.now(),
            ...data,
            status: 'pending',
            createdAt: new Date().toISOString()
        };
        localStorage.setItem('deliveryman_registration', JSON.stringify(deliveryMan));
        showToast('Registration submitted! We\'ll review and get back to you.');
        return deliveryMan;
    }
};

// =========================================
// Notifications System
// =========================================
const NotificationSystem = {
    notifications: [],
    unreadCount: 0,
    
    init() {
        this.loadNotifications();
        this.requestPermission();
    },
    
    loadNotifications() {
        const saved = localStorage.getItem('notifications');
        this.notifications = saved ? JSON.parse(saved) : [
            {
                id: 1,
                type: 'order',
                title: 'Order Confirmed!',
                message: 'Your order #12345 has been confirmed',
                time: '2 min ago',
                read: false
            },
            {
                id: 2,
                type: 'promo',
                title: 'Flash Sale Started!',
                message: 'Get up to 50% off on selected items',
                time: '1 hour ago',
                read: false
            },
            {
                id: 3,
                type: 'delivery',
                title: 'Out for Delivery',
                message: 'Your order #12344 is on the way',
                time: 'Yesterday',
                read: true
            }
        ];
        this.updateUnreadCount();
    },
    
    requestPermission() {
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission();
        }
    },
    
    add(notification) {
        this.notifications.unshift({
            id: Date.now(),
            ...notification,
            time: 'Just now',
            read: false
        });
        this.save();
        this.showPush(notification);
    },
    
    markAsRead(id) {
        const notif = this.notifications.find(n => n.id === id);
        if (notif) {
            notif.read = true;
            this.save();
        }
    },
    
    markAllAsRead() {
        this.notifications.forEach(n => n.read = true);
        this.save();
        showToast('All notifications marked as read');
    },
    
    updateUnreadCount() {
        this.unreadCount = this.notifications.filter(n => !n.read).length;
        const badge = document.querySelector('.notification-btn .badge');
        if (badge) {
            badge.textContent = this.unreadCount;
            badge.style.display = this.unreadCount > 0 ? 'flex' : 'none';
        }
    },
    
    save() {
        localStorage.setItem('notifications', JSON.stringify(this.notifications));
        this.updateUnreadCount();
    },
    
    showPush(notification) {
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(notification.title, {
                body: notification.message,
                icon: '/favicon.ico'
            });
        }
    }
};

// =========================================
// Search & Filter System
// =========================================
const SearchFilter = {
    recentSearches: [],
    filters: {
        sortBy: 'popularity',
        priceRange: { min: 0, max: 1000 },
        rating: 0,
        vegOnly: false,
        freeDelivery: false,
        discounted: false
    },
    
    init() {
        this.loadRecentSearches();
    },
    
    loadRecentSearches() {
        const saved = localStorage.getItem('recent_searches');
        this.recentSearches = saved ? JSON.parse(saved) : [];
    },
    
    search(query) {
        if (query && query.trim()) {
            // Add to recent searches
            this.recentSearches = this.recentSearches.filter(s => s !== query);
            this.recentSearches.unshift(query);
            this.recentSearches = this.recentSearches.slice(0, 10);
            localStorage.setItem('recent_searches', JSON.stringify(this.recentSearches));
        }
        return this.performSearch(query);
    },
    
    performSearch(query) {
        // Filter products and stores based on query and filters
        const results = {
            products: SampleData.products.filter(p => 
                p.name.toLowerCase().includes(query.toLowerCase()) ||
                p.store.toLowerCase().includes(query.toLowerCase())
            ),
            stores: SampleData.stores.filter(s =>
                s.name.toLowerCase().includes(query.toLowerCase()) ||
                s.category.toLowerCase().includes(query.toLowerCase())
            )
        };
        
        // Apply filters
        if (this.filters.vegOnly) {
            results.products = results.products.filter(p => p.veg);
        }
        
        if (this.filters.freeDelivery) {
            results.stores = results.stores.filter(s => s.promo?.includes('Free Delivery'));
        }
        
        // Sort results
        results.products = this.sortProducts(results.products);
        results.stores = this.sortStores(results.stores);
        
        return results;
    },
    
    sortProducts(products) {
        switch (this.filters.sortBy) {
            case 'price_low':
                return products.sort((a, b) => a.price - b.price);
            case 'price_high':
                return products.sort((a, b) => b.price - a.price);
            case 'rating':
                return products.sort((a, b) => b.rating - a.rating);
            default:
                return products;
        }
    },
    
    sortStores(stores) {
        switch (this.filters.sortBy) {
            case 'rating':
                return stores.sort((a, b) => b.rating - a.rating);
            case 'nearest':
                return stores.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
            default:
                return stores;
        }
    },
    
    clearRecentSearches() {
        this.recentSearches = [];
        localStorage.removeItem('recent_searches');
    }
};

// =========================================
// Review System
// =========================================
const ReviewSystem = {
    submitReview(data) {
        const review = {
            id: Date.now(),
            ...data,
            createdAt: new Date().toISOString()
        };
        
        // Save review
        const reviews = JSON.parse(localStorage.getItem('reviews') || '[]');
        reviews.push(review);
        localStorage.setItem('reviews', JSON.stringify(reviews));
        
        showToast('Thank you for your review!');
        return review;
    },
    
    getReviews(type, itemId) {
        const reviews = JSON.parse(localStorage.getItem('reviews') || '[]');
        return reviews.filter(r => r.type === type && r.itemId === itemId);
    }
};

// =========================================
// Language System (i18n)
// =========================================
const LanguageSystem = {
    currentLanguage: 'en',
    languages: {
        en: { name: 'English', flag: '🇬🇧' },
        ar: { name: 'العربية', flag: '🇸🇦', rtl: true },
        bn: { name: 'বাংলা', flag: '🇧🇩' },
        es: { name: 'Español', flag: '🇪🇸' }
    },
    
    init() {
        const saved = localStorage.getItem('language');
        if (saved) {
            this.setLanguage(saved);
        }
    },
    
    setLanguage(lang) {
        this.currentLanguage = lang;
        localStorage.setItem('language', lang);
        
        const langConfig = this.languages[lang];
        if (langConfig?.rtl) {
            document.documentElement.dir = 'rtl';
        } else {
            document.documentElement.dir = 'ltr';
        }
        
        showToast(`Language changed to ${langConfig.name}`);
    }
};

// =========================================
// Flash Sale System
// =========================================
const FlashSaleSystem = {
    sales: [],
    currentSale: null,
    
    init() {
        this.loadActiveSale();
        this.startCountdown();
    },
    
    loadActiveSale() {
        this.currentSale = {
            id: 1,
            name: 'Midnight Flash Sale',
            startTime: new Date(),
            endTime: new Date(Date.now() + 3 * 60 * 60 * 1000), // 3 hours from now
            discount: 50,
            products: [1, 2, 3, 4, 5]
        };
    },
    
    startCountdown() {
        setInterval(() => {
            if (this.currentSale) {
                const remaining = this.currentSale.endTime - new Date();
                if (remaining > 0) {
                    const hours = Math.floor(remaining / (1000 * 60 * 60));
                    const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
                    const seconds = Math.floor((remaining % (1000 * 60)) / 1000);
                    
                    this.updateCountdownUI(hours, minutes, seconds);
                }
            }
        }, 1000);
    },
    
    updateCountdownUI(hours, minutes, seconds) {
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');
        
        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
        if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
        if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
    }
};

// =========================================
// Initialize All Features
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    WalletSystem.init();
    LoyaltySystem.init();
    ReferralSystem.init();
    AddressManager.init();
    NotificationSystem.init();
    SearchFilter.init();
    LanguageSystem.init();
    FlashSaleSystem.init();
    
    // Update location UI
    AddressManager.updateLocationUI();
    
    console.log('ThisAI E-Commerce Features Loaded');
    console.log('Available Modules:', Object.keys(ModuleConfig));
});

// Export for global use
window.WalletSystem = WalletSystem;
window.LoyaltySystem = LoyaltySystem;
window.ReferralSystem = ReferralSystem;
window.AddressManager = AddressManager;
window.CouponSystem = CouponSystem;
window.OrderTracker = OrderTracker;
window.PaymentGateway = PaymentGateway;
window.DeliveryInstructions = DeliveryInstructions;
window.ChatSystem = ChatSystem;
window.PrescriptionUpload = PrescriptionUpload;
window.ParcelSystem = ParcelSystem;
window.RegistrationSystem = RegistrationSystem;
window.NotificationSystem = NotificationSystem;
window.SearchFilter = SearchFilter;
window.ReviewSystem = ReviewSystem;
window.LanguageSystem = LanguageSystem;
window.FlashSaleSystem = FlashSaleSystem;
window.ModuleConfig = ModuleConfig;

