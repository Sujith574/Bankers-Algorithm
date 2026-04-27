/**
 * Vercel Serverless Function — POST /api/request
 */

const { handleRequest } = require('../backend/services/bankerService');

module.exports = (req, res) => {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { processIdx, request, available, max, allocation } = req.body;

    if (processIdx === undefined || !request || !available || !max || !allocation) {
        return res.status(400).json({ error: 'Missing required request data.' });
    }

    try {
        const result = handleRequest(processIdx, request, available, max, allocation);
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: 'Internal request processing error.' });
    }
};
