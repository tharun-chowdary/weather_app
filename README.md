# Weather App with Secure API Key

A weather application using Node.js + Express with API key stored securely in .env file.

## Project Structure
```n weather-app
  |-- .env
  |-- .gitignore
  |-- package.json
  |-- server.js
  |-- public
      |-- index.html
      |-- style.css
      |-- script.js
```n
## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```n
2. Your API key is already in .env file:
   ```env
   API_KEY=05bffccb365608febe0e7a780cbbcd66
   PORT=3000
   ```n
3. Start the server:
   ```bash
   npm start
   ```n
4. Open browser:
   ```text
   http://localhost:3000
   ```n
## Technologies Used

- Node.js - Backend runtime
- Express - Web framework
- Axios - HTTP client
- dotenv - Environment variables
- CORS - Cross-origin resource sharing
- HTML/CSS/JavaScript - Frontend

## Why .env?

The .env file stores sensitive information like API keys securely:
- Keeps secrets out of source code
- Easy to change without modifying code
- Can be excluded from version control (.gitignore)

## Usage

1. Enter a city name (e.g., London, New York, Hyderabad)
2. Click Search or press Enter
3. View temperature, humidity, wind speed, and weather condition