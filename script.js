const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const unitC = document.getElementById('unit-c');
const unitF = document.getElementById('unit-f');
        
const initialMsg = document.getElementById('initial-msg');
const loadingMsg = document.getElementById('loading');
const errorMsg = document.getElementById('error-msg');
const weatherCard = document.getElementById('weather-card');
        
const locationEl = document.getElementById('location');
const timeEl = document.getElementById('local-time');
const tempEl = document.getElementById('temperature');
const descEl = document.getElementById('description');
const iconEl = document.getElementById('weather-icon');
        
const humidityEl = document.getElementById('humidity');
const windEl = document.getElementById('wind');
const feelsLikeEl = document.getElementById('feels-like');
const pressureEl = document.getElementById('pressure');
const lastUpdatedEl = document.getElementById('last-updated');
        
const body = document.body;

const API_KEY = "API_KEY";

searchBtn.addEventListener('click', function() {
    const city = cityInput.value.trim();
            
    if (city === '') {
        showError('Please enter a city name');
             return;
        }
            
        getWeather(city);
 });

        
cityInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        searchBtn.click();
       }
     });

unitC.addEventListener('change', function() {
        if (locationEl.textContent !== 'City Name') {
            getWeather(locationEl.textContent);
        }
    });
        
unitF.addEventListener('change', function() {
    if (locationEl.textContent !== 'City Name') {
            etWeather(locationEl.textContent);
         }
    });

        
async function getWeather(city) {
    initialMsg.classList.add('hidden');
    errorMsg.classList.add('hidden');
    weatherCard.classList.add('hidden');
    loadingMsg.classList.remove('hidden');
    
    const units = unitC.checked ? 'metric' : 'imperial';
    const unitSymbol = unitC.checked ? '°C' : '°F';
                   
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=${units}`;
            
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('City not found');
         }
                
        const data = await response.json();
        loadingMsg.classList.add('hidden');
        displayWeather(data, unitSymbol);
                
         } catch (error) {
                loadingMsg.classList.add('hidden');
                showError(error.message);
            }
        }

function displayWeather(data, unitSymbol) {
    locationEl.textContent = data.name;
    timeEl.textContent = new Date().toLocaleString();
    tempEl.textContent = `${Math.round(data.main.temp)}${unitSymbol}`;
    descEl.textContent = data.weather[0].description;

    const iconClass = getWeatherIcon(data.weather[0].main);
    iconEl.className = iconClass;
    
    feelsLikeEl.textContent = `${Math.round(data.main.feels_like)}${unitSymbol}`;
    humidityEl.textContent = `${data.main.humidity}%`;
    windEl.textContent = `${data.wind.speed} ${unitC.checked ? 'm/s' : 'mph'}`;
    pressureEl.textContent = `${data.main.pressure} hPa`;
            
    lastUpdatedEl.textContent = `Last updated: ${new Date().toLocaleTimeString()}`;
            
     weatherCard.classList.remove('hidden');
            
     updateBackground(data.weather[0].main);
 }

function showError(message) {
    errorMsg.textContent = message;
    errorMsg.classList.remove('hidden');
}

function updateBackground(weather) {
    body.classList.remove('weather-sunny', 'weather-cloudy', 'weather-rainy');
    if (weather === 'Clear') {
        body.classList.add('weather-sunny');
    } else if (weather === 'Clouds') {
        body.classList.add('weather-cloudy');
    } else if (weather === 'Rain' || weather === 'Drizzle') {
         body.classList.add('weather-rainy');
        }
}

function getWeatherIcon(weatherCondition) {
const condition = weatherCondition.toLowerCase();
    if (condition.includes('clear')) {
        return 'fas fa-sun';
    } else if (condition.includes('cloud')) {
        return 'fas fa-cloud';
    } else if (condition.includes('rain')) {
        return 'fas fa-cloud-rain';
    } else if (condition.includes('snow')) {
        return 'fas fa-snowflake';
    } else if (condition.includes('thunderstorm')) {
        return 'fas fa-bolt';
    } else if (condition.includes('drizzle')) {
        return 'fas fa-cloud-drizzle';
    } else {
        return 'fas fa-cloud'; 
    }
}