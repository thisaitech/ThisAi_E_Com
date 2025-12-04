/**
 * Config Routes
 * =============
 * GET /api/v1/config
 */

const express = require('express');
const router = express.Router();
const { config, modules } = require('../data/sampleData');

// GET /config
router.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Configuration loaded',
        data: {
            ...config,
            modules: modules.filter(m => m.isActive)
        }
    });
});

module.exports = router;

