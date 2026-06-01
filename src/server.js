const app = require('./app');
const config = require('./config');
app.listen(config.port, () => console.log(`Policy Rating Engine listening on port ${config.port}`));