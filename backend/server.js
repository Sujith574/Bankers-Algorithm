/**
 * Main Server Entry
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const bankerRoutes = require('./routes/bankerRoutes');

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// Debug Path Logs
console.log('Server starting... CWD:', process.cwd());
const staticPath = path.join(process.cwd(), 'frontend', 'dist');
if (fs.existsSync(staticPath)) {
    console.log('Static dir found:', staticPath);
    console.log('Files:', fs.readdirSync(staticPath));
} else {
    console.error('CRITICAL: Static dir missing at', staticPath);
}

// 1. Precise Routes
app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.get('/api/ping', (req, res) => res.json({ status: 'pong' }));

// 2. API Routes
app.use('/api', bankerRoutes);

// 3. Static Files
app.use(express.static(staticPath));

// 4. Catch-all for SPA
app.get('*', (req, res) => {
    const indexPath = path.join(staticPath, 'index.html');
    if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
    } else {
        res.status(404).send('Banker Simulator Error: index.html not found at ' + indexPath);
    }
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on Port ${PORT}`);
});
