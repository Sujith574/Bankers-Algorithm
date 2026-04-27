/**
 * Vercel Serverless Function — POST /api/run
 */

const { checkSafety } = require('../backend/services/bankerService');

module.exports = (req, res) => {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { allocation, max, available } = req.body;

    if (!allocation || !max || !available) {
        return res.status(400).json({ error: 'Missing required simulation data.' });
    }

    try {
        const result = checkSafety(available, max, allocation);
        res.json({
            safe: result.safe,
            sequence: result.sequence,
            steps: result.steps,
            message: result.message
        });
    } catch (err) {
        res.status(500).json({ error: 'Internal simulation error.' });
    }
};
