const apiKey ='9542d617252608be74ff5a10b66c0754';
//DOM elements
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const locationElement = document.getElementById('location');
const temperatureElement = document.getElementById('temperature');
const descriptionElement = document.getElementById('description');
const iconElement = document.getElementById('icon');
const humidityElement = document.getElementById('humidity');
const windElement = document.getElementById('wind');

//function to fetch weather data
async function getWeatherData(city) {
  try{
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
    );

    if(!response.ok){
      throw new Error('City not found');
    }

    //convert response to json
    const data = await response.json();

    //update the UI with weather data
    updateWeatherUI(data);
  }catch(error){
    //handle error
    alert(error.message);
    console.error('Error fetching weather data:',error);
  }
  
}
// Function to update the UI with weather data
function updateWeatherUI(data) {
    locationElement.textContent = data.name + ', ' + data.sys.country;
    temperatureElement.textContent = `${Math.round(data.main.temp)}°C`;
    descriptionElement.textContent = data.weather[0].description;
    humidityElement.textContent = data.main.humidity;
    windElement.textContent = Math.round(data.wind.speed * 3.6); // Convert m/s to km/h
    
    // Set weather icon
    const iconCode = data.weather[0].icon;
    iconElement.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    iconElement.alt = data.weather[0].description;
}

// Event listener for search button
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeatherData(city);
    } else {
        alert('Please enter a city name');
    }
});

// Event listener for Enter key in input field
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) {
            getWeatherData(city);
        } else {
            alert('Please enter a city name');
        }
    }
});

getWeatherData('London');