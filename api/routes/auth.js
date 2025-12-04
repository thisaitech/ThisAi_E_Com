/**
 * Auth Routes
 * ===========
 * POST /api/v1/auth/login
 * POST /api/v1/auth/register
 * POST /api/v1/auth/social-login
 * POST /api/v1/auth/verify-otp
 * POST /api/v1/auth/forgot-password
 * POST /api/v1/auth/reset-password
 */

const express = require('express');
const router = express.Router();
const { users } = require('../data/sampleData');
const { v4: uuidv4 } = require('uuid');

// POST /auth/login
router.post('/login', (req, res) => {
    const { email, phone, password } = req.body;
    
    // Sample response
    res.json({
        success: true,
        message: 'Login successful',
        data: {
            token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJ1c3JfMDAxIiwiZW1haWwiOiJqb2huQGV4YW1wbGUuY29tIiwiaWF0IjoxNzAxNjg4MDAwfQ.sample_signature',
            tokenType: 'Bearer',
            expiresIn: 604800,
            user: {
                id: 'usr_001',
                firstName: 'John',
                lastName: 'Doe',
                email: 'john@example.com',
                phone: '+919876543210',
                avatar: null,
                referralCode: 'THISAIJOHN01',
                walletBalance: 353,
                loyaltyPoints: 1250,
                orderCount: 15,
                isVerified: true
            }
        }
    });
});

// POST /auth/register
router.post('/register', (req, res) => {
    const { firstName, lastName, email, phone, password, referralCode } = req.body;
    
    res.status(201).json({
        success: true,
        message: 'Registration successful. Please verify your phone number.',
        data: {
            userId: uuidv4(),
            email: email,
            phone: phone,
            requiresOtp: true,
            otpSentTo: phone
        }
    });
});

// POST /auth/social-login
router.post('/social-login', (req, res) => {
    const { provider, token, email, name } = req.body;
    
    res.json({
        success: true,
        message: 'Social login successful',
        data: {
            token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.social_login_token',
            tokenType: 'Bearer',
            expiresIn: 604800,
            isNewUser: false,
            user: {
                id: 'usr_001',
                firstName: name?.split(' ')[0] || 'User',
                lastName: name?.split(' ')[1] || '',
                email: email,
                phone: null,
                avatar: null,
                provider: provider
            }
        }
    });
});

// POST /auth/verify-otp
router.post('/verify-otp', (req, res) => {
    const { phone, otp } = req.body;
    
    // Demo OTP is always 123456
    if (otp === '123456') {
        res.json({
            success: true,
            message: 'OTP verified successfully',
            data: {
                token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.otp_verified_token',
                verified: true
            }
        });
    } else {
        res.status(400).json({
            success: false,
            message: 'Invalid OTP. Please try again.',
            errors: ['Invalid OTP code']
        });
    }
});

// POST /auth/forgot-password
router.post('/forgot-password', (req, res) => {
    const { email, phone } = req.body;
    
    res.json({
        success: true,
        message: 'Password reset OTP sent successfully',
        data: {
            otpSentTo: email || phone,
            expiresIn: 300
        }
    });
});

// POST /auth/reset-password
router.post('/reset-password', (req, res) => {
    const { email, phone, otp, newPassword } = req.body;
    
    res.json({
        success: true,
        message: 'Password reset successful. Please login with your new password.',
        data: {
            passwordReset: true
        }
    });
});

// POST /auth/logout
router.post('/logout', (req, res) => {
    res.json({
        success: true,
        message: 'Logged out successfully'
    });
});

module.exports = router;

