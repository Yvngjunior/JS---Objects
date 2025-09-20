// server.js
const path = require('path');
const express = require('express');
const livereload = require('livereload');
const connectLivereload = require('connect-livereload');

const app = express();
const PORT = process.env.PORT || 3000;
const LR_PORT = process.env.LR_PORT || 35729;
const PUBLIC_DIR = path.join(__dirname, 'public');

/**
 * 1) Start a livereload server that watches the public folder.
 *    When files change, it will tell connected browser clients to reload.
 */
const liveReloadServer = livereload.createServer({
  // optional: extensions to watch, default watches common text files
  exts: ['html', 'css', 'js', 'png', 'svg', 'json'],
  port: LR_PORT,
});
liveReloadServer.watch(PUBLIC_DIR);

/**
 * 2) Add connect-livereload middleware BEFORE express.static.
 *    This middleware injects the livereload client <script> into HTML responses.
 */
app.use(connectLivereload({
  // src can point to the livereload script; using same host/port is typical
  src: `//localhost:${LR_PORT}/livereload.js?snipver=1`
}));

/**
 * 3) Serve static files from the public folder
 */
app.use(express.static(PUBLIC_DIR));

/**
 * 4) Start the Express server
 */
app.listen(PORT, () => {
  console.log(`App running at http://localhost:${PORT}`);
  console.log(`Livereload server running on port ${LR_PORT}`);
});

/**
 * 5) Optional small hack: when a browser connects to the livereload server,
 *    trigger a refresh shortly after so the client reloads if necessary.
 *    This helps in some setups so the client always gets a fresh page after restarts.
 */
liveReloadServer.server.once('connection', () => {
  setTimeout(() => {
    liveReloadServer.refresh('/');
  }, 100);
});
