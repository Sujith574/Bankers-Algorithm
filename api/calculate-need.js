/**
 * Vercel Serverless Function — POST /api/calculate-need
 */

const { calculateNeed } = require('../backend/services/bankerService');

module.exports = (req, res) => {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { max, allocation } = req.body;

    if (!max || !allocation) {
        return res.status(400).json({ error: 'Max and Allocation matrices required.' });
    }

    try {
        const need = calculateNeed(max, allocation);
        res.json({ need });
    } catch (err) {
        res.status(500).json({ error: 'Internal error.' });
    }
};
