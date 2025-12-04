const express = require('express');
const router = express.Router();
const sampleData = require('../data/sampleData');

// GET /modules - Get all modules
router.get('/', (req, res) => {
  res.json({
    success: true,
    data: {
      modules: sampleData.modules
    }
  });
});

// GET /modules/:id - Get module by ID
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const moduleId = parseInt(id);
  
  const module = sampleData.modules.find(m => m.id === moduleId);
  
  if (!module) {
    return res.status(404).json({
      success: false,
      message: 'Module not found'
    });
  }
  
  res.json({
    success: true,
    data: module
  });
});

// GET /modules/:id/categories - Get categories in a module
router.get('/:id/categories', (req, res) => {
  const { id } = req.params;
  const moduleId = parseInt(id);
  
  let categories = [];
  
  switch (moduleId) {
    case 1:
      categories = sampleData.girlsCategories;
      break;
    case 2:
      categories = sampleData.boysCategories;
      break;
    case 3:
      categories = sampleData.kidsCategories;
      break;
    case 4:
      categories = sampleData.accessoriesCategories;
      break;
    default:
      categories = [];
  }
  
  res.json({
    success: true,
    data: {
      categories,
      total: categories.length
    }
  });
});

// GET /modules/:id/stores - Get stores in a module
router.get('/:id/stores', (req, res) => {
  const { id } = req.params;
  const moduleId = parseInt(id);
  
  const stores = sampleData.stores.filter(s => s.moduleId === moduleId);
  
  res.json({
    success: true,
    data: {
      stores,
      total: stores.length
    }
  });
});

module.exports = router;
