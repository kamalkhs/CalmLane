import express from 'express';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import db from '../database.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'calmlane-secret-key-change-in-production';

// Middleware to verify JWT
const authenticate = (req, res, next) => {
    try {
        const token = req.headers.authorization?.replace('Bearer ', '');
        if (!token) {
            return res.status(401).json({ error: 'No token provided' });
        }

        const decoded = jwt.verify(token, JWT_SECRET);
        req.userId = decoded.userId;
        next();
    } catch (error) {
        res.status(401).json({ error: 'Invalid token' });
    }
};

// Validation schema
const metricsSchema = z.object({
    stress: z.number().min(0).max(100),
    fatigue: z.number().min(0).max(100),
    sleep: z.number().min(0).max(100),
    mood: z.string()
});

// Save metrics
router.post('/save', authenticate, (req, res) => {
    try {
        const metrics = metricsSchema.parse(req.body);
        const result = db.saveMetrics(req.userId, metrics);

        res.json({
            id: result.lastInsertRowid,
            ...metrics,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: 'Invalid input', details: error.errors });
        }
        console.error('Save metrics error:', error);
        res.status(500).json({ error: 'Failed to save metrics' });
    }
});

// Get metrics history
router.get('/history', authenticate, (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 30;
        const history = db.getMetricsHistory(req.userId, limit);
        res.json(history);
    } catch (error) {
        console.error('Get history error:', error);
        res.status(500).json({ error: 'Failed to retrieve history' });
    }
});

// Get latest metrics
router.get('/latest', authenticate, (req, res) => {
    try {
        const latest = db.getLatestMetrics(req.userId);
        res.json(latest || null);
    } catch (error) {
        console.error('Get latest error:', error);
        res.status(500).json({ error: 'Failed to retrieve latest metrics' });
    }
});

// Get metrics summary
router.get('/summary', authenticate, (req, res) => {
    try {
        const summary = db.getMetricsSummary(req.userId);
        res.json(summary);
    } catch (error) {
        console.error('Get summary error:', error);
        res.status(500).json({ error: 'Failed to retrieve summary' });
    }
});

export default router;
