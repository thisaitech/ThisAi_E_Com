/**
 * Chat Routes
 * ===========
 * GET /api/v1/chat/conversations
 * GET /api/v1/chat/:id
 * GET /api/v1/chat/:id/messages
 * POST /api/v1/chat/:id/send
 * POST /api/v1/chat/start
 */

const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

// Sample conversations
const conversations = [
    {
        id: 'conv_001',
        type: 'admin',
        title: 'Support',
        lastMessage: 'How can we help you?',
        lastMessageTime: '2024-12-04T10:30:00Z',
        unreadCount: 1,
        participant: {
            name: 'ThisAI Support',
            image: '/images/support.png'
        }
    },
    {
        id: 'conv_002',
        type: 'store',
        title: 'Burger Palace',
        orderId: 'ord_001',
        lastMessage: 'Your order is being prepared',
        lastMessageTime: '2024-12-04T10:15:00Z',
        unreadCount: 0,
        participant: {
            name: 'Burger Palace',
            image: '/images/stores/burger-palace-logo.png'
        }
    },
    {
        id: 'conv_003',
        type: 'delivery',
        title: 'Delivery Partner',
        orderId: 'ord_002',
        lastMessage: 'On my way!',
        lastMessageTime: '2024-12-03T19:40:00Z',
        unreadCount: 0,
        participant: {
            name: 'Raj Kumar',
            image: '/images/delivery-man.png'
        }
    }
];

// GET /chat/conversations
router.get('/conversations', (req, res) => {
    res.json({
        success: true,
        message: 'Conversations retrieved',
        data: {
            conversations: conversations,
            total: conversations.length
        }
    });
});

// GET /chat/:id
router.get('/:id', (req, res) => {
    const conversation = conversations.find(c => c.id === req.params.id);
    
    if (!conversation) {
        return res.status(404).json({
            success: false,
            message: 'Conversation not found'
        });
    }
    
    res.json({
        success: true,
        message: 'Conversation retrieved',
        data: conversation
    });
});

// GET /chat/:id/messages
router.get('/:id/messages', (req, res) => {
    const { page = 1, limit = 50 } = req.query;
    
    // Sample messages
    const messages = [
        {
            id: 'msg_001',
            sender: 'user',
            text: 'Hello, I have a question about my order',
            timestamp: '2024-12-04T10:25:00Z',
            status: 'read'
        },
        {
            id: 'msg_002',
            sender: 'admin',
            text: 'Hello! Thank you for contacting ThisAI Support. How can we help you today?',
            timestamp: '2024-12-04T10:26:00Z',
            status: 'read'
        },
        {
            id: 'msg_003',
            sender: 'user',
            text: 'I want to know the status of order #12345',
            timestamp: '2024-12-04T10:27:00Z',
            status: 'read'
        },
        {
            id: 'msg_004',
            sender: 'admin',
            text: 'Let me check that for you. Your order #12345 is currently being prepared and will be dispatched soon.',
            timestamp: '2024-12-04T10:28:00Z',
            status: 'read'
        },
        {
            id: 'msg_005',
            sender: 'admin',
            text: 'How can we help you?',
            timestamp: '2024-12-04T10:30:00Z',
            status: 'delivered'
        }
    ];
    
    res.json({
        success: true,
        message: 'Messages retrieved',
        data: {
            messages: messages,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total: messages.length,
                hasMore: false
            }
        }
    });
});

// POST /chat/:id/send
router.post('/:id/send', (req, res) => {
    const { text, attachments } = req.body;
    
    const message = {
        id: `msg_${uuidv4().slice(0, 8)}`,
        sender: 'user',
        text: text,
        attachments: attachments || [],
        timestamp: new Date().toISOString(),
        status: 'sent'
    };
    
    res.status(201).json({
        success: true,
        message: 'Message sent',
        data: message
    });
});

// POST /chat/start
router.post('/start', (req, res) => {
    const { type, orderId, storeId, subject } = req.body;
    
    const newConversation = {
        id: `conv_${uuidv4().slice(0, 8)}`,
        type: type,
        orderId: orderId,
        storeId: storeId,
        subject: subject,
        createdAt: new Date().toISOString()
    };
    
    res.status(201).json({
        success: true,
        message: 'Conversation started',
        data: newConversation
    });
});

module.exports = router;

