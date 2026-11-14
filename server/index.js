require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

// MIDDLEWARES
app.use(cors());
app.use(express.json());

// API STATUS & HEALTH
app.get('/api/status', (req, res) => {
  res.json({
    status: 'online',
    service: 'ReachOut Central API Gateway',
    timestamp: new Date().toISOString(),
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', uptime: process.uptime() });
});

// API ROUTES
app.use('/schemes', require('./routes/schemes'));
app.use('/auth', require('./routes/auth'));
app.use('/jobs', require('./routes/jobs'));
app.use('/grievance', require('./routes/grievances'));
app.use('/beneficiary', require('./routes/beneficiary'));
app.use('/govt', require('./routes/govt'));

// CLIENT STATIC ASSETS & SPA ROUTING
const clientBuildPath = path.join(__dirname, '../client/build');
app.use(express.static(clientBuildPath));

app.get('*', (req, res) => {
  res.sendFile(path.join(clientBuildPath, 'index.html'));
});

const port = parseInt(process.env.PORT, 10) || 5050;
const clientPort = parseInt(process.env.CLIENT_PORT, 10) || 3000;

const mainServer = app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`ReachOut unified service running at port ${port}`);
});

mainServer.on('error', (err) => {
  console.warn(`ReachOut server port ${port} warning:`, err.message);
});

if (clientPort !== port) {
  const clientServer = app.listen(clientPort, () => {
    // eslint-disable-next-line no-console
    console.log(`ReachOut client portal running at port ${clientPort}`);
  });
  clientServer.on('error', (err) => {
    console.warn(`ReachOut client port ${clientPort} warning:`, err.message);
  });
}
