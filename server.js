require('dotenv').config();
const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.static('public'));

const API_KEY = process.env.API_KEY;

app.get('/weather', async (req, res) => {
    const city = req.query.city;
    try {
        const url = 'https://api.openweathermap.org/data/2.5/weather?q=' + city + '&appid=' + API_KEY + '&units=metric';
        const response = await axios.get(url);
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: 'City not found' });
    }
});

app.get('/suggestions', async (req, res) => {
    const query = req.query.query;
    try {
        const url = 'http://api.openweathermap.org/geo/1.0/direct?q=' + query + '&limit=5&appid=' + API_KEY;
        const response = await axios.get(url);
        const cities = response.data.map(city => ({
            name: city.name,
            country: city.country,
            state: city.state || ''
        }));
        res.json(cities);
    } catch (error) {
        res.json([]);
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log('Server running on http://localhost:' + PORT);
});