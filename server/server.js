// server/server.js

const express = require('express');
require('dotenv').config(); // Betölti a .env fájlban lévő változókat
const cors = require('cors');

const app = express();

// Middleware-ek
app.use(cors()); // Engedélyezi a cross-origin kéréseket
app.use(express.json()); // Engedélyezi a JSON formátumú kérések body-jának olvasását

// Egyszerű teszt útvonal (route)
app.get('/api/test', (req, res) => {
    res.json({ message: 'Szia a Peer backend szerveréről! 👋' });
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
    console.log(`🚀 A szerver fut a ${PORT}-es porton...`);
});