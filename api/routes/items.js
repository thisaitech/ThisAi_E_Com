const express = require('express');
const router = express.Router();
const sampleData = require('../data/sampleData');

// Helper to get all items
const getAllItems = () => [
  ...sampleData.foodItems,
  ...sampleData.groceryItems,
  ...sampleData.pharmacyItems,
  ...sampleData.girlsItems,
  ...sampleData.boysItems,
  ...sampleData.kidsItems,
  ...sampleData.accessoriesItems
];

// GET /items
router.get('/', (req, res) => {
  const { moduleId, categoryId, page = 1, limit = 20, sort = 'popular' } = req.query;
  
  let items = getAllItems();
  
  if (moduleId) items = items.filter(item => item.moduleId === parseInt(moduleId));
  if (categoryId) items = items.filter(item => item.categoryId === parseInt(categoryId));
  
  // Sort
  switch (sort) {
    case 'price_low': items.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price)); break;
    case 'price_high': items.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price)); break;
    case 'rating': items.sort((a, b) => b.rating - a.rating); break;
    default: items.sort((a, b) => b.ratingCount - a.ratingCount);
  }
  
  const startIndex = (parseInt(page) - 1) * parseInt(limit);
  
  res.json({
    success: true,
    data: {
      items: items.slice(startIndex, startIndex + parseInt(limit)),
      total: items.length
    }
  });
});

// GET /items/popular
router.get('/popular', (req, res) => {
  const { moduleId, limit = 10 } = req.query;
  
  let items = getAllItems();
  if (moduleId) items = items.filter(item => item.moduleId === parseInt(moduleId));
  items.sort((a, b) => b.ratingCount - a.ratingCount);
  
  res.json({ success: true, data: { items: items.slice(0, parseInt(limit)) } });
});

// GET /items/recommended
router.get('/recommended', (req, res) => {
  const { moduleId, limit = 10 } = req.query;
  
  let items = getAllItems();
  if (moduleId) items = items.filter(item => item.moduleId === parseInt(moduleId));
  items.sort((a, b) => b.rating - a.rating);
  
  res.json({ success: true, data: { items: items.slice(0, parseInt(limit)) } });
});

// GET /items/search
router.get('/search', (req, res) => {
  const { q, moduleId } = req.query;
  
  if (!q) return res.json({ success: true, data: { items: [], stores: [] } });
  
  const searchTerm = q.toLowerCase();
  let items = getAllItems().filter(item => 
    item.name.toLowerCase().includes(searchTerm) ||
    item.description.toLowerCase().includes(searchTerm)
  );
  
  let stores = sampleData.stores.filter(store =>
    store.name.toLowerCase().includes(searchTerm)
  );
  
  if (moduleId) {
    items = items.filter(item => item.moduleId === parseInt(moduleId));
    stores = stores.filter(store => store.moduleId === parseInt(moduleId));
  }
  
  res.json({ success: true, data: { items: items.slice(0, 20), stores: stores.slice(0, 5) } });
});

// GET /items/:id
router.get('/:id', (req, res) => {
  const item = getAllItems().find(i => i.id === parseInt(req.params.id));
  
  if (!item) return res.status(404).json({ success: false, message: 'Item not found' });
  
  const store = sampleData.stores.find(s => s.id === item.storeId);
  
  res.json({
    success: true,
    data: {
      ...item,
      store: store ? { id: store.id, name: store.name, rating: store.rating, deliveryTime: store.deliveryTime } : null
    }
  });
});

module.exports = router;
