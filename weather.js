const apiKey = "30c8b2f188e5a4b067ac5889b7733af5";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather";

let cityName = document.getElementById("city-name");
let searchBtn = document.getElementById("search-btn");
let weatherValues = document.getElementById("weather-values");

searchBtn.addEventListener("click", () => {
  const city = cityName.value.trim();
  if (city) {
    fetchWeather(city);
  } else {
    weatherValues.innerHTML = `<p class="error">Please enter a city name.</p>`;
  }
});

async function fetchWeather(city) {
  // 1. Construct the full URL with the city, unit (imperial/metric), and API key
  const url = `${apiUrl}?q=${city}&units=metric&appid=${apiKey}`;

  try {
    // 2. Use the fetch() API to get the data
    const response = await fetch(url);

    // 3. Check for a valid response (404 for city not found)
    if (!response.ok) {
      throw new Error(
        `Error: City not found or API issue. Status: ${response.status}`
      );
    }

    // 4. Convert the response stream to a JavaScript object (JSON)
    const data = await response.json();

    // 5. Pass the data to the display function
    displayWeather(data);
  } catch (error) {
    // 6. Handle any errors (network, city not found, etc.)
    weatherValues.innerHTML = `<p class="error">${error.message}</p>`;
    console.error("Fetching weather failed:", error);
  }
}

function displayWeather(data) {
  console.log(data);
  const city = data.name;
  // Temperature is typically in data.main.temp (for metric/imperial units)
  // Description is in data.weather[0].description
  const description = data.weather[0].description;
  // Humidity is in data.main.humidity
  const humidity = Math.round(data.main.humidity);
  const high = Math.round(data.main.temp_max * 1.8 + 32);
  const low = Math.round(data.main.temp_min * 1.8 + 32);

  document.getElementById("city").textContent = city;
  // document.getElementById("temperature").textContent = `Temparature: ${temp}°C`;
  document.getElementById("humidity").textContent = `Humidity: ${humidity} %`;
  document.getElementById("high").textContent = `High temp: ${high} °F `;
  document.getElementById("low").textContent = `Low temp: ${low}°F `;
  // Capitalize the first letter of the description for a cleaner look
  document.getElementById("description").textContent = `Forecast: ${
    description.charAt(0).toUpperCase() + description.slice(1)
  }`;
}

//You will possibly need to change the weather data from Kelvin to Fahrenheit using this formula (Depending on the API endpoint you are accessing)

//(32K − 273.15) × 9/5 + 32 = -402.1°F
function celsiusToF(celsius) {
  return Math.round(celsius * 1.8 + 32);
}
