/**
 * Notifications Routes
 * ====================
 * GET /api/v1/notifications
 * GET /api/v1/notifications/:id
 * PUT /api/v1/notifications/:id/read
 * PUT /api/v1/notifications/read-all
 * DELETE /api/v1/notifications/:id
 */

const express = require('express');
const router = express.Router();
const { notifications } = require('../data/sampleData');

// GET /notifications
router.get('/', (req, res) => {
    const { page = 1, limit = 20, unread } = req.query;
    
    let filteredNotifications = [...notifications];
    
    if (unread === 'true') {
        filteredNotifications = filteredNotifications.filter(n => !n.isRead);
    }
    
    // Sort by date descending
    filteredNotifications.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    const startIndex = (page - 1) * limit;
    const paginatedNotifications = filteredNotifications.slice(startIndex, startIndex + parseInt(limit));
    
    res.json({
        success: true,
        message: 'Notifications retrieved',
        data: {
            notifications: paginatedNotifications,
            unreadCount: notifications.filter(n => !n.isRead).length,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total: filteredNotifications.length,
                totalPages: Math.ceil(filteredNotifications.length / limit)
            }
        }
    });
});

// GET /notifications/:id
router.get('/:id', (req, res) => {
    const notification = notifications.find(n => n.id === req.params.id);
    
    if (!notification) {
        return res.status(404).json({
            success: false,
            message: 'Notification not found'
        });
    }
    
    res.json({
        success: true,
        message: 'Notification retrieved',
        data: notification
    });
});

// PUT /notifications/:id/read
router.put('/:id/read', (req, res) => {
    const notification = notifications.find(n => n.id === req.params.id);
    
    if (!notification) {
        return res.status(404).json({
            success: false,
            message: 'Notification not found'
        });
    }
    
    res.json({
        success: true,
        message: 'Notification marked as read',
        data: {
            id: notification.id,
            isRead: true
        }
    });
});

// PUT /notifications/read-all
router.put('/read-all', (req, res) => {
    res.json({
        success: true,
        message: 'All notifications marked as read',
        data: {
            updatedCount: notifications.filter(n => !n.isRead).length
        }
    });
});

// DELETE /notifications/:id
router.delete('/:id', (req, res) => {
    res.json({
        success: true,
        message: 'Notification deleted'
    });
});

module.exports = router;

