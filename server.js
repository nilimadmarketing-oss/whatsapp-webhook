const express = require('express');
const app = express();

app.use(express.json());

// 1. The Verification (GET Request)
app.get('/webhook', (req, res) => {
    const VERIFY_TOKEN = "my_secret_whatsapp_token_123"; // You can change this text later

    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];

    if (mode && token) {
        if (mode === 'subscribe' && token === VERIFY_TOKEN) {
            console.log('--- Webhook Verified Successfully! ---');
            return res.status(200).send(challenge);
        } else {
            return res.sendStatus(403);
        }
    }
});

// 2. Receiving Data (POST Request)
app.post('/webhook', (req, res) => {
    console.log('--- Incoming WhatsApp Webhook Data ---');
    console.log(JSON.stringify(req.body, null, 2));
    res.sendStatus(200);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running and listening on port ${PORT}`);
});