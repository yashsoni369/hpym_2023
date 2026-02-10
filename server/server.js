const { createApp } = require('./app');

const app = createApp();
const port = 3001;

app.listen(port, () => {
    console.log(`[server]: HPYM Backend is running at http://localhost:${port}`);
});
