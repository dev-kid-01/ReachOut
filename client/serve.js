const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const BUILD_DIR = path.join(__dirname, 'build');

// Serve static assets from build directory
app.use(express.static(BUILD_DIR));

// Handle React SPA client routing
app.get('*', (req, res) => {
  res.sendFile(path.join(BUILD_DIR, 'index.html'));
});

// Protect against unhandled errors
process.on('uncaughtException', (err) => {
  console.warn('Client server process notice:', err.message);
});

process.on('unhandledRejection', (reason) => {
  console.warn('Unhandled rejection:', reason);
});

app.listen(PORT, () => {
  console.log(`ReachOut Production Client running at http://localhost:${PORT}`);
});
