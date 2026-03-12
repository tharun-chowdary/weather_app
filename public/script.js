let debounceTimer;

async function getWeather() {
    const city = document.getElementById('cityInput').value.trim();
    
    if (!city) {
        showError('Please enter a city name');
        return;
    }

    try {
        const response = await fetch('/weather?city=' + city);
        const data = await response.json();
        
        if (data.error) {
            showError(data.error);
            return;
        }
        
        displayWeather(data);
        hideSuggestions();
    } catch (error) {
        showError('Unable to fetch weather data');
    }
}

function displayWeather(data) {
    document.getElementById('cityName').textContent = data.name + ', ' + data.sys.country;
    document.getElementById('temperature').textContent = Math.round(data.main.temp);
    document.getElementById('condition').textContent = data.weather[0].description;
    document.getElementById('humidity').textContent = data.main.humidity + '%';
    document.getElementById('windSpeed').textContent = data.wind.speed + ' m/s';

    document.getElementById('weatherDisplay').classList.remove('hidden');
    document.getElementById('error').classList.add('hidden');
}

function showError(message) {
    document.getElementById('error').textContent = message;
    document.getElementById('error').classList.remove('hidden');
    document.getElementById('weatherDisplay').classList.add('hidden');
}

async function getSuggestions(query) {
    if (query.length < 2) {
        hideSuggestions();
        return;
    }

    try {
        const response = await fetch('/suggestions?query=' + query);
        const cities = await response.json();
        displaySuggestions(cities);
    } catch (error) {
        console.error('Error fetching suggestions:', error);
    }
}

function displaySuggestions(cities) {
    const suggestionsBox = document.getElementById('suggestions');
    suggestionsBox.innerHTML = '';
    
    if (cities.length === 0) {
        hideSuggestions();
        return;
    }

    cities.forEach(city => {
        const div = document.createElement('div');
        div.className = 'suggestion-item';
        div.textContent = city.name + ', ' + city.country;
        div.onclick = () => selectCity(city.name);
        suggestionsBox.appendChild(div);
    });
    
    suggestionsBox.classList.remove('hidden');
}

function selectCity(cityName) {
    document.getElementById('cityInput').value = cityName;
    hideSuggestions();
    getWeather();
}

function hideSuggestions() {
    document.getElementById('suggestions').classList.add('hidden');
}

const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');

searchBtn.addEventListener('click', getWeather);

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        getWeather();
    }
});

cityInput.addEventListener('input', (e) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
        getSuggestions(e.target.value);
    }, 300);
});

document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-box')) {
        hideSuggestions();
    }
});