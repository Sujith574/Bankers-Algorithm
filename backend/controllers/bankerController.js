/**
 * Banker's Algorithm Controller
 */

const { calculateNeed, checkSafety, handleRequest } = require('../services/bankerService');

const runSimulation = (req, res) => {
    const { allocation, max, available } = req.body;

    if (!allocation || !max || !available) {
        return res.status(400).json({ error: "Missing required simulation data." });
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
        res.status(500).json({ error: "Internal simulation error." });
    }
};

const processRequest = (req, res) => {
    const { processIdx, request, available, max, allocation } = req.body;

    if (processIdx === undefined || !request || !available || !max || !allocation) {
        return res.status(400).json({ error: "Missing required request data." });
    }

    try {
        const result = handleRequest(processIdx, request, available, max, allocation);
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: "Internal request processing error." });
    }
};

const getNeed = (req, res) => {
    const { max, allocation } = req.body;
    if (!max || !allocation) {
        return res.status(400).json({ error: "Max and Allocation matrices required." });
    }
    const need = calculateNeed(max, allocation);
    res.json({ need });
};

module.exports = {
    runSimulation,
    processRequest,
    getNeed
};
