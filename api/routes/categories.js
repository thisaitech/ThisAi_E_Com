const express = require('express');
const router = express.Router();
const sampleData = require('../data/sampleData');

// Helper to get categories by module
const getCategoriesByModule = (moduleId) => {
  switch (moduleId) {
    case 1: return sampleData.foodCategories;
    case 2: return sampleData.groceryCategories;
    case 3: return sampleData.pharmacyCategories;
    case 4: return sampleData.girlsCategories;
    case 5: return sampleData.boysCategories;
    case 6: return sampleData.kidsCategories;
    case 7: return sampleData.accessoriesCategories;
    default: return sampleData.foodCategories;
  }
};

// Helper to get all categories
const getAllCategories = () => [
  ...sampleData.foodCategories,
  ...sampleData.groceryCategories,
  ...sampleData.pharmacyCategories,
  ...sampleData.girlsCategories,
  ...sampleData.boysCategories,
  ...sampleData.kidsCategories,
  ...sampleData.accessoriesCategories
];

// GET /categories
router.get('/', (req, res) => {
  const { moduleId } = req.query;
  
  const categories = moduleId ? getCategoriesByModule(parseInt(moduleId)) : getAllCategories();
  
  res.json({
    success: true,
    data: {
      categories,
      total: categories.length
    }
  });
});

// GET /categories/:id
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const category = getAllCategories().find(c => c.id === parseInt(id));
  
  if (!category) {
    return res.status(404).json({ success: false, message: 'Category not found' });
  }
  
  res.json({ success: true, data: category });
});

// GET /categories/:id/items
router.get('/:id/items', (req, res) => {
  const { id } = req.params;
  const { page = 1, limit = 20 } = req.query;
  const categoryId = parseInt(id);
  
  const allItems = [
    ...sampleData.foodItems,
    ...sampleData.groceryItems,
    ...sampleData.pharmacyItems,
    ...sampleData.girlsItems,
    ...sampleData.boysItems,
    ...sampleData.kidsItems,
    ...sampleData.accessoriesItems
  ];
  
  const items = allItems.filter(item => item.categoryId === categoryId);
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
