/**
 * Campaigns Routes
 * ================
 * GET /api/v1/campaigns
 * GET /api/v1/campaigns/basic
 * GET /api/v1/campaigns/items
 * GET /api/v1/campaigns/:id
 */

const express = require('express');
const router = express.Router();
const { campaigns, items } = require('../data/sampleData');

// GET /campaigns
router.get('/', (req, res) => {
    const { moduleId, type } = req.query;
    
    let filteredCampaigns = campaigns.filter(c => c.isActive);
    
    if (moduleId) {
        filteredCampaigns = filteredCampaigns.filter(c => 
            !c.moduleId || c.moduleId === parseInt(moduleId)
        );
    }
    
    if (type) {
        filteredCampaigns = filteredCampaigns.filter(c => c.type === type);
    }
    
    res.json({
        success: true,
        message: 'Campaigns retrieved',
        data: {
            campaigns: filteredCampaigns,
            total: filteredCampaigns.length
        }
    });
});

// GET /campaigns/basic
router.get('/basic', (req, res) => {
    const { moduleId } = req.query;
    
    let basicCampaigns = campaigns.filter(c => 
        c.isActive && c.type === 'basic'
    );
    
    if (moduleId) {
        basicCampaigns = basicCampaigns.filter(c => 
            !c.moduleId || c.moduleId === parseInt(moduleId)
        );
    }
    
    res.json({
        success: true,
        message: 'Basic campaigns retrieved',
        data: {
            campaigns: basicCampaigns,
            total: basicCampaigns.length
        }
    });
});

// GET /campaigns/items
router.get('/items', (req, res) => {
    const { moduleId } = req.query;
    
    // Get flash sale campaign items
    const flashSale = campaigns.find(c => c.type === 'flash_sale' && c.isActive);
    
    if (!flashSale) {
        return res.json({
            success: true,
            message: 'No item campaigns active',
            data: {
                campaign: null,
                items: []
            }
        });
    }
    
    let campaignItems = items.filter(i => flashSale.itemIds.includes(i.id));
    
    if (moduleId) {
        campaignItems = campaignItems.filter(i => i.moduleId === parseInt(moduleId));
    }
    
    res.json({
        success: true,
        message: 'Campaign items retrieved',
        data: {
            campaign: {
                id: flashSale.id,
                title: flashSale.title,
                description: flashSale.description,
                startTime: flashSale.startTime,
                endTime: flashSale.endTime,
                image: flashSale.image
            },
            items: campaignItems,
            total: campaignItems.length,
            timeRemaining: new Date(flashSale.endTime) - new Date()
        }
    });
});

// GET /campaigns/:id
router.get('/:id', (req, res) => {
    const campaign = campaigns.find(c => c.id === req.params.id);
    
    if (!campaign) {
        return res.status(404).json({
            success: false,
            message: 'Campaign not found'
        });
    }
    
    let campaignItems = [];
    if (campaign.itemIds) {
        campaignItems = items.filter(i => campaign.itemIds.includes(i.id));
    }
    
    res.json({
        success: true,
        message: 'Campaign retrieved',
        data: {
            ...campaign,
            items: campaignItems
        }
    });
});

module.exports = router;

