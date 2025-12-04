// ThisAI E-Commerce - Complete Multi-Category Sample Data

const sampleData = {
  // App Configuration
  config: {
    appName: "ThisAI",
    appVersion: "1.0.0",
    currency: "INR",
    currencySymbol: "₹",
    minimumOrderAmount: 99,
    freeDeliveryThreshold: 499,
    baseDeliveryCharge: 30,
    taxPercent: 5,
    maintenanceMode: false,
    defaultLanguage: "en",
    supportPhone: "+91 9876543210",
    supportEmail: "support@thisai.com"
  },

  // ALL MODULES - Food, Grocery, Pharmacy, Girls, Boys, Kids, Accessories
  modules: [
    { id: 1, name: "Food", icon: "restaurant", description: "Order delicious food from nearby restaurants", color: "#EF4444", image: "food.png", active: true },
    { id: 2, name: "Grocery", icon: "basket", description: "Fresh groceries delivered to your door", color: "#22C55E", image: "grocery.png", active: true },
    { id: 3, name: "Pharmacy", icon: "medical", description: "Medicines and healthcare products", color: "#3B82F6", image: "pharmacy.png", active: true },
    { id: 4, name: "Girls", icon: "woman", description: "Fashion for Girls & Women", color: "#EC4899", image: "girls.png", active: true },
    { id: 5, name: "Boys", icon: "man", description: "Fashion for Boys & Men", color: "#6366F1", image: "boys.png", active: true },
    { id: 6, name: "Kids", icon: "happy", description: "Cute Outfits for Little Ones", color: "#F59E0B", image: "kids.png", active: true },
    { id: 7, name: "Accessories", icon: "glasses", description: "Bags, Jewelry & More", color: "#8B5CF6", image: "accessories.png", active: true }
  ],

  // ==================== FOOD CATEGORIES (Module 1) ====================
  foodCategories: [
    { id: 101, moduleId: 1, name: "Burger", icon: "fast-food", itemsCount: 45, color: "#FEF3C7", image: "burger.png" },
    { id: 102, moduleId: 1, name: "Pizza", icon: "pizza", itemsCount: 38, color: "#FEE2E2", image: "pizza.png" },
    { id: 103, moduleId: 1, name: "Biryani", icon: "restaurant", itemsCount: 52, color: "#FEF3C7", image: "biryani.png" },
    { id: 104, moduleId: 1, name: "Chinese", icon: "restaurant", itemsCount: 67, color: "#DCFCE7", image: "chinese.png" },
    { id: 105, moduleId: 1, name: "South Indian", icon: "restaurant", itemsCount: 43, color: "#FEF9C3", image: "south-indian.png" },
    { id: 106, moduleId: 1, name: "Desserts", icon: "ice-cream", itemsCount: 34, color: "#FCE7F3", image: "desserts.png" },
    { id: 107, moduleId: 1, name: "Drinks", icon: "cafe", itemsCount: 28, color: "#DBEAFE", image: "drinks.png" },
    { id: 108, moduleId: 1, name: "Healthy", icon: "leaf", itemsCount: 25, color: "#D1FAE5", image: "healthy.png" }
  ],

  // ==================== GROCERY CATEGORIES (Module 2) ====================
  groceryCategories: [
    { id: 201, moduleId: 2, name: "Fruits & Vegetables", icon: "nutrition", itemsCount: 120, color: "#DCFCE7", image: "fruits.png" },
    { id: 202, moduleId: 2, name: "Dairy & Eggs", icon: "egg", itemsCount: 45, color: "#FEF3C7", image: "dairy.png" },
    { id: 203, moduleId: 2, name: "Meat & Seafood", icon: "fish", itemsCount: 38, color: "#FEE2E2", image: "meat.png" },
    { id: 204, moduleId: 2, name: "Bakery", icon: "cafe", itemsCount: 32, color: "#FEF9C3", image: "bakery.png" },
    { id: 205, moduleId: 2, name: "Beverages", icon: "wine", itemsCount: 56, color: "#DBEAFE", image: "beverages.png" },
    { id: 206, moduleId: 2, name: "Snacks", icon: "fast-food", itemsCount: 78, color: "#FEF3C7", image: "snacks.png" },
    { id: 207, moduleId: 2, name: "Rice & Grains", icon: "leaf", itemsCount: 25, color: "#F3E8FF", image: "grains.png" },
    { id: 208, moduleId: 2, name: "Cooking Essentials", icon: "flask", itemsCount: 67, color: "#FEE2E2", image: "cooking.png" }
  ],

  // ==================== PHARMACY CATEGORIES (Module 3) ====================
  pharmacyCategories: [
    { id: 301, moduleId: 3, name: "Medicines", icon: "medical", itemsCount: 234, color: "#DBEAFE", image: "medicines.png" },
    { id: 302, moduleId: 3, name: "Healthcare", icon: "fitness", itemsCount: 89, color: "#DCFCE7", image: "healthcare.png" },
    { id: 303, moduleId: 3, name: "Personal Care", icon: "body", itemsCount: 156, color: "#FCE7F3", image: "personal-care.png" },
    { id: 304, moduleId: 3, name: "Baby Care", icon: "happy", itemsCount: 67, color: "#FEF3C7", image: "baby-care.png" },
    { id: 305, moduleId: 3, name: "Vitamins", icon: "fitness", itemsCount: 45, color: "#FEE2E2", image: "vitamins.png" },
    { id: 306, moduleId: 3, name: "First Aid", icon: "bandage", itemsCount: 34, color: "#FEE2E2", image: "first-aid.png" },
    { id: 307, moduleId: 3, name: "Ayurvedic", icon: "leaf", itemsCount: 78, color: "#D1FAE5", image: "ayurvedic.png" },
    { id: 308, moduleId: 3, name: "Medical Devices", icon: "pulse", itemsCount: 23, color: "#E0E7FF", image: "devices.png" }
  ],

  // ==================== GIRLS CATEGORIES (Module 4) ====================
  girlsCategories: [
    { id: 401, moduleId: 4, name: "Dresses", icon: "shirt", itemsCount: 156, color: "#FDF2F8", image: "dresses.png" },
    { id: 402, moduleId: 4, name: "Tops & Blouses", icon: "shirt", itemsCount: 98, color: "#FCE7F3", image: "tops.png" },
    { id: 403, moduleId: 4, name: "T-Shirts & Crop Tops", icon: "shirt", itemsCount: 124, color: "#FBCFE8", image: "tshirts.png" },
    { id: 404, moduleId: 4, name: "Skirts", icon: "woman", itemsCount: 67, color: "#F9A8D4", image: "skirts.png" },
    { id: 405, moduleId: 4, name: "Jeans & Pants", icon: "woman", itemsCount: 89, color: "#F472B6", image: "jeans.png" },
    { id: 406, moduleId: 4, name: "Leggings", icon: "woman", itemsCount: 45, color: "#EC4899", image: "leggings.png" },
    { id: 407, moduleId: 4, name: "Party Wear", icon: "sparkles", itemsCount: 78, color: "#FEF3C7", image: "partywear.png" },
    { id: 408, moduleId: 4, name: "Ethnic Wear", icon: "flower", itemsCount: 123, color: "#FEE2E2", image: "ethnic.png" }
  ],

  // ==================== BOYS CATEGORIES (Module 5) ====================
  boysCategories: [
    { id: 501, moduleId: 5, name: "T-Shirts", icon: "shirt", itemsCount: 189, color: "#DBEAFE", image: "tshirts.png" },
    { id: 502, moduleId: 5, name: "Shirts", icon: "shirt", itemsCount: 134, color: "#BFDBFE", image: "shirts.png" },
    { id: 503, moduleId: 5, name: "Jeans & Pants", icon: "man", itemsCount: 156, color: "#93C5FD", image: "jeans.png" },
    { id: 504, moduleId: 5, name: "Shorts", icon: "man", itemsCount: 78, color: "#60A5FA", image: "shorts.png" },
    { id: 505, moduleId: 5, name: "Hoodies", icon: "shirt", itemsCount: 89, color: "#3B82F6", image: "hoodies.png" },
    { id: 506, moduleId: 5, name: "Jackets", icon: "shirt", itemsCount: 67, color: "#2563EB", image: "jackets.png" },
    { id: 507, moduleId: 5, name: "Suits", icon: "briefcase", itemsCount: 45, color: "#1D4ED8", image: "suits.png" },
    { id: 508, moduleId: 5, name: "Ethnic Wear", icon: "flower", itemsCount: 78, color: "#FEF3C7", image: "ethnic.png" }
  ],

  // ==================== KIDS CATEGORIES (Module 6) ====================
  kidsCategories: [
    { id: 601, moduleId: 6, name: "Baby Dresses", icon: "happy", itemsCount: 89, color: "#FEF3C7", image: "baby-dresses.png" },
    { id: 602, moduleId: 6, name: "Rompers", icon: "happy", itemsCount: 123, color: "#FDE68A", image: "rompers.png" },
    { id: 603, moduleId: 6, name: "T-Shirts", icon: "shirt", itemsCount: 156, color: "#FCD34D", image: "tshirts.png" },
    { id: 604, moduleId: 6, name: "Shorts & Pants", icon: "happy", itemsCount: 98, color: "#FBBF24", image: "shorts.png" },
    { id: 605, moduleId: 6, name: "Frilly Dresses", icon: "sparkles", itemsCount: 67, color: "#FCE7F3", image: "frilly.png" },
    { id: 606, moduleId: 6, name: "Sleepwear", icon: "moon", itemsCount: 78, color: "#DDD6FE", image: "sleepwear.png" },
    { id: 607, moduleId: 6, name: "School Uniforms", icon: "school", itemsCount: 34, color: "#F3F4F6", image: "uniforms.png" },
    { id: 608, moduleId: 6, name: "Winter Wear", icon: "snow", itemsCount: 45, color: "#E0E7FF", image: "winter.png" }
  ],

  // ==================== ACCESSORIES CATEGORIES (Module 7) ====================
  accessoriesCategories: [
    { id: 701, moduleId: 7, name: "Handbags", icon: "bag", itemsCount: 145, color: "#F3E8FF", image: "handbags.png" },
    { id: 702, moduleId: 7, name: "Backpacks", icon: "bag", itemsCount: 89, color: "#E9D5FF", image: "backpacks.png" },
    { id: 703, moduleId: 7, name: "Jewelry", icon: "diamond", itemsCount: 234, color: "#FEF3C7", image: "jewelry.png" },
    { id: 704, moduleId: 7, name: "Watches", icon: "time", itemsCount: 78, color: "#D1D5DB", image: "watches.png" },
    { id: 705, moduleId: 7, name: "Sunglasses", icon: "sunny", itemsCount: 56, color: "#FDE68A", image: "sunglasses.png" },
    { id: 706, moduleId: 7, name: "Belts", icon: "remove", itemsCount: 67, color: "#92400E", image: "belts.png" },
    { id: 707, moduleId: 7, name: "Footwear", icon: "footsteps", itemsCount: 167, color: "#FEE2E2", image: "footwear.png" },
    { id: 708, moduleId: 7, name: "Hair Accessories", icon: "cut", itemsCount: 123, color: "#FBCFE8", image: "hair.png" }
  ],

  // ==================== ALL STORES ====================
  stores: [
    // Food Stores
    { id: 1, name: "Pizza Heaven", moduleId: 1, rating: 4.7, ratingCount: 1256, address: "MG Road, Bangalore", deliveryTime: "30-40 min", deliveryCharge: 0, discount: 0, minOrder: 199, isOpen: true, isFeatured: true, description: "Authentic Italian pizzas made with love", image: "pizza-heaven.png" },
    { id: 2, name: "Burger Palace", moduleId: 1, rating: 4.5, ratingCount: 892, address: "Koramangala, Bangalore", deliveryTime: "25-35 min", deliveryCharge: 20, discount: 20, minOrder: 149, isOpen: true, isFeatured: true, description: "Best burgers in town with 100% fresh ingredients", image: "burger-palace.png" },
    { id: 3, name: "Biryani House", moduleId: 1, rating: 4.8, ratingCount: 2341, address: "Indiranagar, Bangalore", deliveryTime: "35-45 min", deliveryCharge: 0, discount: 15, minOrder: 249, isOpen: true, isFeatured: true, description: "Authentic Hyderabadi Dum Biryani", image: "biryani-house.png" },
    { id: 4, name: "Chinese Wok", moduleId: 1, rating: 4.6, ratingCount: 567, address: "HSR Layout, Bangalore", deliveryTime: "30-40 min", deliveryCharge: 25, discount: 10, minOrder: 199, isOpen: true, isFeatured: false, description: "Indo-Chinese favorites", image: "chinese-wok.png" },
    
    // Grocery Stores
    { id: 5, name: "Fresh Mart", moduleId: 2, rating: 4.6, ratingCount: 1890, address: "Whitefield, Bangalore", deliveryTime: "45-60 min", deliveryCharge: 0, discount: 10, minOrder: 299, isOpen: true, isFeatured: true, description: "Fresh groceries at best prices", image: "fresh-mart.png" },
    { id: 6, name: "Organic Valley", moduleId: 2, rating: 4.8, ratingCount: 567, address: "JP Nagar, Bangalore", deliveryTime: "60-90 min", deliveryCharge: 30, discount: 15, minOrder: 499, isOpen: true, isFeatured: true, description: "100% organic produce", image: "organic-valley.png" },
    
    // Pharmacy Stores
    { id: 7, name: "MedPlus Pharmacy", moduleId: 3, rating: 4.7, ratingCount: 2345, address: "BTM Layout, Bangalore", deliveryTime: "30-45 min", deliveryCharge: 0, discount: 20, minOrder: 199, isOpen: true, isFeatured: true, description: "Genuine medicines at discounted prices", image: "medplus.png" },
    { id: 8, name: "Apollo Pharmacy", moduleId: 3, rating: 4.8, ratingCount: 3456, address: "Electronic City, Bangalore", deliveryTime: "45-60 min", deliveryCharge: 0, discount: 15, minOrder: 299, isOpen: true, isFeatured: true, description: "Trusted healthcare partner", image: "apollo.png" },
    
    // Girls Fashion Stores
    { id: 9, name: "Pink Petals", moduleId: 4, rating: 4.8, ratingCount: 1256, address: "Fashion Street, Mumbai", deliveryTime: "2-4 days", deliveryCharge: 0, discount: 20, minOrder: 499, isOpen: true, isFeatured: true, description: "Premium girls fashion - Dresses, Tops & Ethnic", image: "pink-petals.png" },
    { id: 10, name: "Ethnic Queen", moduleId: 4, rating: 4.7, ratingCount: 892, address: "Karol Bagh, Delhi", deliveryTime: "3-5 days", deliveryCharge: 0, discount: 35, minOrder: 999, isOpen: true, isFeatured: true, description: "Beautiful Indian ethnic wear", image: "ethnic-queen.png" },
    
    // Boys Fashion Stores
    { id: 11, name: "Blue Denim", moduleId: 5, rating: 4.6, ratingCount: 734, address: "MG Road, Bangalore", deliveryTime: "2-3 days", deliveryCharge: 49, discount: 15, minOrder: 599, isOpen: true, isFeatured: true, description: "Trendy men's fashion", image: "blue-denim.png" },
    { id: 12, name: "Street Style", moduleId: 5, rating: 4.5, ratingCount: 567, address: "Brigade Road, Bangalore", deliveryTime: "2-4 days", deliveryCharge: 49, discount: 25, minOrder: 499, isOpen: true, isFeatured: false, description: "Urban streetwear", image: "street-style.png" },
    
    // Kids Stores
    { id: 13, name: "Little Angels", moduleId: 6, rating: 4.9, ratingCount: 2341, address: "Linking Road, Mumbai", deliveryTime: "1-3 days", deliveryCharge: 0, discount: 25, minOrder: 399, isOpen: true, isFeatured: true, description: "Adorable kids clothing", image: "little-angels.png" },
    { id: 14, name: "Tiny Tots", moduleId: 6, rating: 4.8, ratingCount: 1890, address: "Jubilee Hills, Hyderabad", deliveryTime: "1-2 days", deliveryCharge: 0, discount: 40, minOrder: 299, isOpen: true, isFeatured: true, description: "Premium baby clothes", image: "tiny-tots.png" },
    
    // Accessories Stores
    { id: 15, name: "Glamour Hub", moduleId: 7, rating: 4.7, ratingCount: 567, address: "Connaught Place, Delhi", deliveryTime: "2-5 days", deliveryCharge: 29, discount: 30, minOrder: 299, isOpen: true, isFeatured: true, description: "Trendy accessories", image: "glamour.png" }
  ],

  // ==================== FOOD ITEMS ====================
  foodItems: [
    { id: 1001, storeId: 1, moduleId: 1, categoryId: 102, name: "Margherita Pizza", description: "Classic cheese pizza with fresh basil", price: 299, discountPrice: 249, discountPercent: 17, rating: 4.7, ratingCount: 234, isVeg: true, isAvailable: true, isFeatured: true, image: "margherita.png" },
    { id: 1002, storeId: 1, moduleId: 1, categoryId: 102, name: "Pepperoni Pizza", description: "Loaded with spicy pepperoni", price: 399, discountPrice: 349, discountPercent: 13, rating: 4.8, ratingCount: 189, isVeg: false, isAvailable: true, isFeatured: true, image: "pepperoni.png" },
    { id: 1003, storeId: 2, moduleId: 1, categoryId: 101, name: "Classic Burger", description: "Juicy beef patty with cheese", price: 199, discountPrice: 149, discountPercent: 25, rating: 4.5, ratingCount: 567, isVeg: false, isAvailable: true, isFeatured: true, image: "classic-burger.png" },
    { id: 1004, storeId: 2, moduleId: 1, categoryId: 101, name: "Veggie Burger", description: "Crispy veggie patty with sauces", price: 149, discountPrice: 119, discountPercent: 20, rating: 4.4, ratingCount: 345, isVeg: true, isAvailable: true, isFeatured: false, image: "veggie-burger.png" },
    { id: 1005, storeId: 3, moduleId: 1, categoryId: 103, name: "Chicken Biryani", description: "Authentic Hyderabadi dum biryani", price: 299, discountPrice: 249, discountPercent: 17, rating: 4.9, ratingCount: 890, isVeg: false, isAvailable: true, isFeatured: true, image: "chicken-biryani.png" },
    { id: 1006, storeId: 3, moduleId: 1, categoryId: 103, name: "Mutton Biryani", description: "Premium mutton dum biryani", price: 399, discountPrice: 349, discountPercent: 13, rating: 4.8, ratingCount: 567, isVeg: false, isAvailable: true, isFeatured: true, image: "mutton-biryani.png" },
    { id: 1007, storeId: 4, moduleId: 1, categoryId: 104, name: "Hakka Noodles", description: "Spicy Indo-Chinese noodles", price: 179, discountPrice: 149, discountPercent: 17, rating: 4.5, ratingCount: 234, isVeg: true, isAvailable: true, isFeatured: false, image: "hakka-noodles.png" },
    { id: 1008, storeId: 4, moduleId: 1, categoryId: 104, name: "Manchurian", description: "Crispy veg manchurian in gravy", price: 199, discountPrice: 169, discountPercent: 15, rating: 4.6, ratingCount: 189, isVeg: true, isAvailable: true, isFeatured: true, image: "manchurian.png" }
  ],

  // ==================== GROCERY ITEMS ====================
  groceryItems: [
    { id: 2001, storeId: 5, moduleId: 2, categoryId: 201, name: "Fresh Apples (1kg)", description: "Fresh Shimla apples", price: 180, discountPrice: 149, discountPercent: 17, rating: 4.6, ratingCount: 234, isVeg: true, isAvailable: true, isFeatured: true, image: "apples.png" },
    { id: 2002, storeId: 5, moduleId: 2, categoryId: 201, name: "Organic Bananas (12pcs)", description: "Naturally ripened bananas", price: 60, discountPrice: 49, discountPercent: 18, rating: 4.5, ratingCount: 567, isVeg: true, isAvailable: true, isFeatured: true, image: "bananas.png" },
    { id: 2003, storeId: 5, moduleId: 2, categoryId: 202, name: "Fresh Milk (1L)", description: "Farm fresh full cream milk", price: 65, discountPrice: 58, discountPercent: 11, rating: 4.8, ratingCount: 890, isVeg: true, isAvailable: true, isFeatured: true, image: "milk.png" },
    { id: 2004, storeId: 5, moduleId: 2, categoryId: 202, name: "Eggs (12pcs)", description: "Farm fresh brown eggs", price: 90, discountPrice: 75, discountPercent: 17, rating: 4.7, ratingCount: 456, isVeg: false, isAvailable: true, isFeatured: false, image: "eggs.png" },
    { id: 2005, storeId: 6, moduleId: 2, categoryId: 201, name: "Organic Spinach (250g)", description: "Fresh organic spinach", price: 45, discountPrice: 39, discountPercent: 13, rating: 4.6, ratingCount: 123, isVeg: true, isAvailable: true, isFeatured: true, image: "spinach.png" },
    { id: 2006, storeId: 5, moduleId: 2, categoryId: 206, name: "Potato Chips", description: "Crispy salted chips", price: 30, discountPrice: 25, discountPercent: 17, rating: 4.4, ratingCount: 789, isVeg: true, isAvailable: true, isFeatured: false, image: "chips.png" }
  ],

  // ==================== PHARMACY ITEMS ====================
  pharmacyItems: [
    { id: 3001, storeId: 7, moduleId: 3, categoryId: 301, name: "Paracetamol 500mg", description: "Fever and pain relief (10 tablets)", price: 35, discountPrice: 28, discountPercent: 20, rating: 4.8, ratingCount: 1234, isVeg: null, isAvailable: true, isFeatured: true, image: "paracetamol.png" },
    { id: 3002, storeId: 7, moduleId: 3, categoryId: 301, name: "Vitamin C 500mg", description: "Immunity booster (30 tablets)", price: 150, discountPrice: 120, discountPercent: 20, rating: 4.7, ratingCount: 567, isVeg: null, isAvailable: true, isFeatured: true, image: "vitamin-c.png" },
    { id: 3003, storeId: 8, moduleId: 3, categoryId: 302, name: "Hand Sanitizer 500ml", description: "70% alcohol based", price: 199, discountPrice: 149, discountPercent: 25, rating: 4.6, ratingCount: 890, isVeg: null, isAvailable: true, isFeatured: true, image: "sanitizer.png" },
    { id: 3004, storeId: 8, moduleId: 3, categoryId: 303, name: "Face Wash 100ml", description: "Gentle face cleanser", price: 250, discountPrice: 199, discountPercent: 20, rating: 4.5, ratingCount: 345, isVeg: null, isAvailable: true, isFeatured: false, image: "face-wash.png" },
    { id: 3005, storeId: 7, moduleId: 3, categoryId: 306, name: "First Aid Kit", description: "Complete emergency kit", price: 599, discountPrice: 449, discountPercent: 25, rating: 4.8, ratingCount: 234, isVeg: null, isAvailable: true, isFeatured: true, image: "first-aid-kit.png" }
  ],

  // ==================== GIRLS FASHION ITEMS ====================
  girlsItems: [
    { id: 4001, storeId: 9, moduleId: 4, categoryId: 401, name: "Floral Summer Dress", description: "Beautiful floral print A-line dress", price: 1299, discountPrice: 899, discountPercent: 31, rating: 4.8, ratingCount: 234, isAvailable: true, isFeatured: true, image: "floral-dress.png", sizes: ["XS", "S", "M", "L", "XL"], colors: [{ name: "Pink", code: "#EC4899" }, { name: "Blue", code: "#3B82F6" }], material: "Cotton Blend", brand: "Pink Petals" },
    { id: 4002, storeId: 9, moduleId: 4, categoryId: 402, name: "Embroidered Top", description: "Elegant white top with embroidery", price: 799, discountPrice: 599, discountPercent: 25, rating: 4.6, ratingCount: 156, isAvailable: true, isFeatured: true, image: "embroidered-top.png", sizes: ["S", "M", "L", "XL"], colors: [{ name: "White", code: "#FFFFFF" }], material: "Cotton", brand: "Pink Petals" },
    { id: 4003, storeId: 9, moduleId: 4, categoryId: 403, name: "Striped Crop Top", description: "Trendy striped crop top", price: 599, discountPrice: 449, discountPercent: 25, rating: 4.5, ratingCount: 189, isAvailable: true, isFeatured: false, image: "crop-top.png", sizes: ["XS", "S", "M", "L"], colors: [{ name: "Black/White", code: "#000000" }], material: "Cotton Jersey", brand: "Pink Petals" },
    { id: 4004, storeId: 10, moduleId: 4, categoryId: 408, name: "Designer Lehenga", description: "Stunning wedding lehenga set", price: 4999, discountPrice: 3499, discountPercent: 30, rating: 4.9, ratingCount: 567, isAvailable: true, isFeatured: true, image: "lehenga.png", sizes: ["S", "M", "L", "XL"], colors: [{ name: "Red", code: "#DC2626" }, { name: "Pink", code: "#EC4899" }], material: "Silk Blend", brand: "Ethnic Queen" },
    { id: 4005, storeId: 9, moduleId: 4, categoryId: 405, name: "High-Waist Jeans", description: "Trendy mom jeans", price: 1499, discountPrice: 1099, discountPercent: 27, rating: 4.6, ratingCount: 234, isAvailable: true, isFeatured: true, image: "mom-jeans.png", sizes: ["26", "28", "30", "32", "34"], colors: [{ name: "Light Blue", code: "#93C5FD" }], material: "Denim", brand: "Pink Petals" }
  ],

  // ==================== BOYS FASHION ITEMS ====================
  boysItems: [
    { id: 5001, storeId: 11, moduleId: 5, categoryId: 501, name: "Graphic T-Shirt", description: "Cool urban graphic tee", price: 599, discountPrice: 449, discountPercent: 25, rating: 4.5, ratingCount: 567, isAvailable: true, isFeatured: true, image: "graphic-tee.png", sizes: ["S", "M", "L", "XL", "XXL"], colors: [{ name: "Black", code: "#000000" }, { name: "White", code: "#FFFFFF" }], material: "100% Cotton", brand: "Blue Denim" },
    { id: 5002, storeId: 11, moduleId: 5, categoryId: 502, name: "Formal Shirt", description: "Slim fit formal shirt", price: 1299, discountPrice: 899, discountPercent: 31, rating: 4.7, ratingCount: 234, isAvailable: true, isFeatured: true, image: "formal-shirt.png", sizes: ["S", "M", "L", "XL"], colors: [{ name: "White", code: "#FFFFFF" }, { name: "Light Blue", code: "#93C5FD" }], material: "Cotton Blend", brand: "Blue Denim" },
    { id: 5003, storeId: 11, moduleId: 5, categoryId: 503, name: "Slim Fit Jeans", description: "Comfortable stretch jeans", price: 1799, discountPrice: 1299, discountPercent: 28, rating: 4.8, ratingCount: 456, isAvailable: true, isFeatured: true, image: "slim-jeans.png", sizes: ["28", "30", "32", "34", "36"], colors: [{ name: "Dark Blue", code: "#1E40AF" }], material: "Stretch Denim", brand: "Blue Denim" },
    { id: 5004, storeId: 12, moduleId: 5, categoryId: 505, name: "Oversized Hoodie", description: "Trendy streetwear hoodie", price: 1499, discountPrice: 999, discountPercent: 33, rating: 4.6, ratingCount: 789, isAvailable: true, isFeatured: true, image: "hoodie.png", sizes: ["S", "M", "L", "XL"], colors: [{ name: "Black", code: "#000000" }, { name: "Grey", code: "#6B7280" }], material: "Fleece Cotton", brand: "Street Style" }
  ],

  // ==================== KIDS ITEMS ====================
  kidsItems: [
    { id: 6001, storeId: 13, moduleId: 6, categoryId: 601, name: "Princess Tutu Dress", description: "Adorable sparkly dress", price: 999, discountPrice: 699, discountPercent: 30, rating: 4.9, ratingCount: 567, isAvailable: true, isFeatured: true, image: "tutu-dress.png", sizes: ["2-3Y", "3-4Y", "4-5Y", "5-6Y"], colors: [{ name: "Pink", code: "#EC4899" }], material: "Tulle & Cotton", brand: "Little Angels" },
    { id: 6002, storeId: 13, moduleId: 6, categoryId: 602, name: "Animal Onesie", description: "Soft snap-button onesie", price: 599, discountPrice: 399, discountPercent: 33, rating: 4.8, ratingCount: 890, isAvailable: true, isFeatured: true, image: "onesie.png", sizes: ["0-3M", "3-6M", "6-9M", "9-12M"], colors: [{ name: "Bear", code: "#D4A574" }], material: "100% Cotton", brand: "Little Angels" },
    { id: 6003, storeId: 14, moduleId: 6, categoryId: 605, name: "Frilly Party Dress", description: "Multiple layer ruffles", price: 1299, discountPrice: 899, discountPercent: 31, rating: 4.9, ratingCount: 456, isAvailable: true, isFeatured: true, image: "frilly-dress.png", sizes: ["1-2Y", "2-3Y", "3-4Y"], colors: [{ name: "White", code: "#FFFFFF" }], material: "Satin & Tulle", brand: "Tiny Tots" },
    { id: 6004, storeId: 13, moduleId: 6, categoryId: 603, name: "Cartoon T-Shirt Set", description: "Fun prints (3 pieces)", price: 799, discountPrice: 549, discountPercent: 31, rating: 4.6, ratingCount: 678, isAvailable: true, isFeatured: false, image: "cartoon-tshirts.png", sizes: ["2-3Y", "3-4Y", "4-5Y", "5-6Y"], colors: [{ name: "Multi", code: "#F59E0B" }], material: "100% Cotton", brand: "Little Angels" }
  ],

  // ==================== ACCESSORIES ITEMS ====================
  accessoriesItems: [
    { id: 7001, storeId: 15, moduleId: 7, categoryId: 701, name: "Designer Tote Bag", description: "Spacious leather tote", price: 1999, discountPrice: 1399, discountPercent: 30, rating: 4.7, ratingCount: 456, isAvailable: true, isFeatured: true, image: "tote-bag.png", sizes: ["One Size"], colors: [{ name: "Black", code: "#000000" }, { name: "Tan", code: "#D4A574" }], material: "Vegan Leather", brand: "Glamour" },
    { id: 7002, storeId: 15, moduleId: 7, categoryId: 703, name: "Crystal Necklace", description: "Elegant pendant necklace", price: 999, discountPrice: 699, discountPercent: 30, rating: 4.8, ratingCount: 234, isAvailable: true, isFeatured: true, image: "necklace.png", sizes: ["One Size"], colors: [{ name: "Silver", code: "#C0C0C0" }], material: "Crystal & Metal", brand: "Glamour" },
    { id: 7003, storeId: 15, moduleId: 7, categoryId: 705, name: "Aviator Sunglasses", description: "Classic UV protection", price: 1499, discountPrice: 999, discountPercent: 33, rating: 4.6, ratingCount: 567, isAvailable: true, isFeatured: true, image: "sunglasses.png", sizes: ["One Size"], colors: [{ name: "Gold", code: "#D4A574" }], material: "Metal & Glass", brand: "Glamour" },
    { id: 7004, storeId: 15, moduleId: 7, categoryId: 707, name: "White Sneakers", description: "Classic everyday sneakers", price: 2499, discountPrice: 1799, discountPercent: 28, rating: 4.8, ratingCount: 1234, isAvailable: true, isFeatured: true, image: "sneakers.png", sizes: ["6", "7", "8", "9", "10"], colors: [{ name: "White", code: "#FFFFFF" }], material: "Leather & Rubber", brand: "Glamour" }
  ],

  // Sample User
  user: {
    id: "user_001",
    firstName: "Priya",
    lastName: "Sharma",
    email: "priya@example.com",
    phone: "+919876543210",
    avatar: null,
    memberSince: "2024-01-15",
    orderCount: 23,
    walletBalance: 1250,
    loyaltyPoints: 3500,
    referralCode: "PRIYA100",
    referralEarnings: 500,
    savedAddresses: [
      { id: 1, type: "home", isDefault: true, address: "123, Rose Garden Apartments", area: "Bandra West", city: "Mumbai", state: "Maharashtra", pincode: "400050" },
      { id: 2, type: "work", isDefault: false, address: "Tech Park, Tower B", area: "Powai", city: "Mumbai", state: "Maharashtra", pincode: "400076" }
    ]
  },

  // Cart
  cart: {
    userId: "user_001",
    storeId: 1,
    storeName: "Pizza Heaven",
    items: [
      { cartItemId: "cart_001", itemId: 1001, name: "Margherita Pizza", unitPrice: 249, quantity: 2, image: "margherita.png" },
      { cartItemId: "cart_002", itemId: 1002, name: "Pepperoni Pizza", unitPrice: 349, quantity: 1, image: "pepperoni.png" }
    ],
    summary: { subtotal: 847, deliveryCharge: 0, tax: 42, discount: 100, couponCode: "SAVE100", total: 789 }
  },

  // Orders
  orders: [
    { id: "ORD-001", orderNumber: "TH24001234", userId: "user_001", storeId: 1, storeName: "Pizza Heaven", status: "delivered", createdAt: "2024-11-28T10:30:00Z", itemsCount: 3, total: 897, paymentMethod: "UPI" },
    { id: "ORD-002", orderNumber: "TH24001567", userId: "user_001", storeId: 3, storeName: "Biryani House", status: "on_the_way", createdAt: "2024-12-03T16:20:00Z", estimatedDelivery: "30-40 min", itemsCount: 2, total: 598, paymentMethod: "Card" }
  ],

  // Coupons
  coupons: [
    { code: "SAVE100", title: "₹100 OFF", description: "Flat ₹100 off on orders above ₹499", discount: 100, type: "flat", minOrder: 499, validTill: "2024-12-31" },
    { code: "FIRST50", title: "50% OFF", description: "50% off on your first order (max ₹150)", discount: 50, maxDiscount: 150, minOrder: 199, validTill: "2024-12-31" },
    { code: "FREESHIP", title: "Free Delivery", description: "Free delivery on all orders", discount: 0, freeDelivery: true, minOrder: 149, validTill: "2024-12-31" }
  ],

  // Campaigns
  campaigns: [
    { id: 1, title: "Weekend Special", subtitle: "Up to 50% OFF on Food", image: "weekend-sale.png", moduleId: 1, link: "/sale" },
    { id: 2, title: "Fresh Groceries", subtitle: "Farm Fresh at Best Prices", image: "fresh-grocery.png", moduleId: 2, link: "/grocery" },
    { id: 3, title: "Fashion Sale", subtitle: "Flat 40% OFF on All Clothing", image: "fashion-sale.png", moduleId: 4, link: "/fashion" }
  ],

  // Notifications
  notifications: [
    { id: 1, title: "Order on the way!", message: "Your Biryani House order is arriving in 30 min", type: "order", read: false, createdAt: "2024-12-04T10:00:00Z" },
    { id: 2, title: "Flash Sale!", message: "50% OFF on all pizzas today only!", type: "promo", read: false, createdAt: "2024-12-04T08:00:00Z" }
  ]
};

module.exports = sampleData;
