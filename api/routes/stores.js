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

// GET /stores
router.get('/', (req, res) => {
  const { moduleId, page = 1, limit = 20 } = req.query;
  
  let stores = sampleData.stores;
  if (moduleId) stores = stores.filter(s => s.moduleId === parseInt(moduleId));
  
  const startIndex = (parseInt(page) - 1) * parseInt(limit);
  
  res.json({
    success: true,
    data: {
      stores: stores.slice(startIndex, startIndex + parseInt(limit)),
      total: stores.length
    }
  });
});

// GET /stores/popular
router.get('/popular', (req, res) => {
  const { moduleId, limit = 5 } = req.query;
  
  let stores = sampleData.stores;
  if (moduleId) stores = stores.filter(s => s.moduleId === parseInt(moduleId));
  stores.sort((a, b) => b.rating - a.rating);
  
  res.json({ success: true, data: { stores: stores.slice(0, parseInt(limit)) } });
});

// GET /stores/nearby
router.get('/nearby', (req, res) => {
  const { moduleId, limit = 10 } = req.query;
  
  let stores = sampleData.stores.filter(s => s.isOpen);
  if (moduleId) stores = stores.filter(s => s.moduleId === parseInt(moduleId));
  
  res.json({ success: true, data: { stores: stores.slice(0, parseInt(limit)) } });
});

// GET /stores/:id
router.get('/:id', (req, res) => {
  const store = sampleData.stores.find(s => s.id === parseInt(req.params.id));
  
  if (!store) return res.status(404).json({ success: false, message: 'Store not found' });
  
  res.json({ success: true, data: store });
});

// GET /stores/:id/items
router.get('/:id/items', (req, res) => {
  const { page = 1, limit = 20 } = req.query;
  const storeId = parseInt(req.params.id);
  
  const items = getAllItems().filter(item => item.storeId === storeId);
  const startIndex = (parseInt(page) - 1) * parseInt(limit);
  
  res.json({
    success: true,
    data: {
      items: items.slice(startIndex, startIndex + parseInt(limit)),
      total: items.length
    }
  });
});

module.exports = router;
