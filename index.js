// API key and endpoint
const apiKey = "612754ebe43a436388a24737251108";
const apiEndpoint = "https://api.weatherapi.com/v1/forecast.json";

// HTML elements
const searchInput = document.getElementById("search");
const submitButton = document.getElementById("submit");
const forecastContainer = document.getElementById("forecast");

// Day and month names for display
const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// Function to fetch weather data
async function getWeatherData(city) {
    try {
        let response = await fetch(`${apiEndpoint}?key=${apiKey}&q=${city}&days=3`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        let data = await response.json();
        return data;
    } catch (error) {
        console.error("Failed to fetch weather data:", error);
        return null;
    }
}


function displayCurrentWeather(locationData, currentData) {
    if (!currentData) return;

    const todayDate = new Date(currentData.last_updated.replace(" ", "T"));
    const htmlContent = `
        <div class="today forecast">
            <div class="forecast-header" id="today">
                <div class="day">${days[todayDate.getDay()]}</div>
                <div class="date">${todayDate.getDate() + " " + monthNames[todayDate.getMonth()]}</div>
            </div>
            <div class="forecast-content" id="current">
                <div class="location">${locationData.name}</div>
                <div class="degree">
                    <div class="num">${currentData.temp_c}<sup>o</sup>C</div>
                    <div class="forecast-icon">
                        <img src="https:${currentData.condition.icon}" alt="" width=90>
                    </div>
                </div>
                <div class="custom">${currentData.condition.text}</div>
                <span><img src="images/icon-umberella.png" alt="">20%</span>
                <span><img src="images/icon-wind.png" alt="">${currentData.wind_kph}km/h</span>
                <span><img src="images/icon-compass.png" alt="">${currentData.wind_dir}</span>
            </div>
        </div>
    `;
    forecastContainer.innerHTML = htmlContent;
}


function displayAnotherDays(forecastDays) {
    let htmlContent = "";
    for (let i = 1; i < forecastDays.length; i++) {
        const nextDayDate = new Date(forecastDays[i].date.replace(" ", "T"));
        htmlContent += `
            <div class="forecast">
                <div class="forecast-header">
                    <div class="day">${days[nextDayDate.getDay()]}</div>
                </div>
                <div class="forecast-content">
                    <div class="forecast-icon">
                        <img src="https:${forecastDays[i].day.condition.icon}" alt="" width=48>
                    </div>
                    <div class="degree">${forecastDays[i].day.maxtemp_c}<sup>o</sup>C</div>
                    <small>${forecastDays[i].day.mintemp_c}<sup>o</sup></small>
                    <div class="custom">${forecastDays[i].day.condition.text}</div>
                </div>
            </div>
        `;
    }
    forecastContainer.innerHTML += htmlContent;
}


async function search(cityName) {
    if (cityName.length < 3) return;
    const weatherData = await getWeatherData(cityName);
    if (weatherData) {
        displayCurrentWeather(weatherData.location, weatherData.current);
        displayAnotherDays(weatherData.forecast.forecastday);
    } else {
        forecastContainer.innerHTML = `<div class="p-3 bg-danger text-white rounded">No weather data found for this city. Please try again.</div>`;
    }
}


searchInput.addEventListener("keyup", (event) => {
    search(event.target.value);
});

submitButton.addEventListener("click", () => {
    search(searchInput.value);
});


window.onload = function() {
    search("Cairo");
};