const { createServer } = require('./app');

const port = process.env.PORT || 3000;
createServer().listen(port, () => console.log(`Server khdam 3la port ${port}`));
process.on('SIGTERM', () => process.exit(0));
