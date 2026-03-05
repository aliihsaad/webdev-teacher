export default {
  id: 'proj-07',
  module: 'projects',
  difficulty: 'intermediate',
  title: 'Weather Widget',
  description:
    'Build a weather display widget with mock data and city search functionality.',
  theory: `<p>Weather widgets are one of the most common UI patterns on the web. They appear on dashboards, homepages, and mobile apps. In real applications they fetch data from APIs, but in this project we will use <strong>mock data</strong> -- a JavaScript object that simulates API responses. This is actually how many professional developers work: you build the UI against mock data first, then connect the real API later.</p>
<p>Your mock data will be a <strong>JavaScript object with city names as keys</strong>. Each key maps to an object containing temperature, condition, humidity, and wind speed. When the user searches for a city, you look up that key in the object. This teaches a fundamental concept: using objects as <strong>lookup tables</strong> (sometimes called dictionaries or maps).</p>
<p>You will also practice <strong>conditional rendering</strong> -- showing different content based on the data. For example, displaying a sun emoji for "Sunny" and a cloud emoji for "Cloudy". This pattern of mapping data values to visual representations is used everywhere in front-end development.</p>
<p>Key skills in this project:</p>
<ul>
  <li>Object property access with bracket notation: <code>data[cityName]</code></li>
  <li>Handling user input and the <code>input</code> or <code>keydown</code> event</li>
  <li>Conditional logic to map weather conditions to icons/emojis</li>
  <li>Graceful error handling when a city is not found</li>
</ul>`,
  instructions: [
    'In your JavaScript, create a weatherData object with at least 5 cities as keys (e.g., "London", "Tokyo", "New York", "Sydney", "Paris"). Each city should have: temp (number), condition (string like "Sunny", "Cloudy", "Rainy", "Snowy"), humidity (number), and wind (number).',
    'Write a getWeatherEmoji(condition) function that returns an emoji based on the condition string: sun for Sunny, cloud for Cloudy, rain for Rainy, snow for Snowy, and a default for anything else.',
    'Grab references to the search input (#city-input), search button (#search-btn), and weather display area (#weather-display).',
    'Write a displayWeather(cityName) function that: looks up the city in weatherData (case-insensitive), and if found, renders the city name, emoji, temperature, condition, humidity, and wind speed into #weather-display.',
    'If the city is not found, show a friendly "City not found" message in #weather-display with a suggestion to try one of the available cities.',
    'Add a click listener on #search-btn and a keydown listener on #city-input (for Enter key) that both call displayWeather with the input value.',
    'Style the weather display with a card-like appearance. Use a large emoji/icon and prominent temperature display.',
    'On page load, display the weather for a default city (e.g., "London") so the widget is not empty.',
  ],
  startingCode: {
    html: `<div class="weather-app">
  <h1>Weather Widget</h1>
  <div class="search-row">
    <input type="text" id="city-input" placeholder="Search city...">
    <button id="search-btn">Search</button>
  </div>
  <div id="weather-display" class="weather-display"></div>
</div>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.weather-app {
  background: rgba(255, 255, 255, 0.95);
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  width: 100%;
  max-width: 380px;
}

.weather-app h1 {
  text-align: center;
  color: #1e293b;
  margin-bottom: 1.25rem;
  font-size: 1.3rem;
}

.search-row {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

#city-input {
  flex: 1;
  padding: 0.6rem 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 0.95rem;
  outline: none;
  transition: border-color 0.2s;
}

#city-input:focus {
  border-color: #667eea;
}

#search-btn {
  padding: 0.6rem 1.25rem;
  background: #667eea;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

#search-btn:hover {
  background: #5a67d8;
}

.weather-display {
  text-align: center;
  min-height: 180px;
}
`,
    js: `// Build the weather widget functionality\n`,
  },
  solution: {
    html: `<div class="weather-app">
  <h1>Weather Widget</h1>
  <div class="search-row">
    <input type="text" id="city-input" placeholder="Search city...">
    <button id="search-btn">Search</button>
  </div>
  <div id="weather-display" class="weather-display"></div>
</div>`,
    css: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.weather-app {
  background: rgba(255, 255, 255, 0.95);
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  width: 100%;
  max-width: 380px;
}

.weather-app h1 {
  text-align: center;
  color: #1e293b;
  margin-bottom: 1.25rem;
  font-size: 1.3rem;
}

.search-row {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

#city-input {
  flex: 1;
  padding: 0.6rem 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 0.95rem;
  outline: none;
  transition: border-color 0.2s;
}

#city-input:focus {
  border-color: #667eea;
}

#search-btn {
  padding: 0.6rem 1.25rem;
  background: #667eea;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

#search-btn:hover {
  background: #5a67d8;
}

.weather-display {
  text-align: center;
  min-height: 180px;
}

.weather-emoji {
  font-size: 4rem;
  margin-bottom: 0.5rem;
}

.weather-city {
  font-size: 1.1rem;
  color: #64748b;
  margin-bottom: 0.25rem;
}

.weather-temp {
  font-size: 3rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 0.25rem;
}

.weather-condition {
  font-size: 1rem;
  color: #64748b;
  margin-bottom: 1rem;
  text-transform: capitalize;
}

.weather-details {
  display: flex;
  justify-content: center;
  gap: 2rem;
  color: #475569;
  font-size: 0.9rem;
}

.not-found {
  padding: 2rem 0;
  color: #64748b;
}

.not-found p {
  margin-bottom: 0.5rem;
}

.not-found .suggestion {
  font-size: 0.85rem;
  color: #94a3b8;
}`,
    js: `const weatherData = {
  london: { temp: 14, condition: 'Cloudy', humidity: 72, wind: 18 },
  tokyo: { temp: 22, condition: 'Sunny', humidity: 55, wind: 12 },
  'new york': { temp: 18, condition: 'Rainy', humidity: 80, wind: 24 },
  sydney: { temp: 26, condition: 'Sunny', humidity: 45, wind: 15 },
  paris: { temp: 16, condition: 'Cloudy', humidity: 68, wind: 14 },
  moscow: { temp: -2, condition: 'Snowy', humidity: 85, wind: 20 },
  dubai: { temp: 38, condition: 'Sunny', humidity: 30, wind: 8 },
};

function getWeatherEmoji(condition) {
  switch (condition.toLowerCase()) {
    case 'sunny': return '\\u2600\\uFE0F';
    case 'cloudy': return '\\u2601\\uFE0F';
    case 'rainy': return '\\uD83C\\uDF27\\uFE0F';
    case 'snowy': return '\\u2744\\uFE0F';
    default: return '\\uD83C\\uDF24\\uFE0F';
  }
}

const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const display = document.getElementById('weather-display');

function displayWeather(cityName) {
  const key = cityName.trim().toLowerCase();
  const data = weatherData[key];

  if (!data) {
    const cities = Object.keys(weatherData).map(function (c) {
      return c.charAt(0).toUpperCase() + c.slice(1);
    }).join(', ');

    display.innerHTML =
      '<div class="not-found">' +
      '<p>City not found!</p>' +
      '<p class="suggestion">Try: ' + cities + '</p>' +
      '</div>';
    return;
  }

  const emoji = getWeatherEmoji(data.condition);
  const displayName = key.split(' ').map(function (w) {
    return w.charAt(0).toUpperCase() + w.slice(1);
  }).join(' ');

  display.innerHTML =
    '<div class="weather-emoji">' + emoji + '</div>' +
    '<div class="weather-city">' + displayName + '</div>' +
    '<div class="weather-temp">' + data.temp + '\\u00B0C</div>' +
    '<div class="weather-condition">' + data.condition + '</div>' +
    '<div class="weather-details">' +
    '<span>\\uD83D\\uDCA7 ' + data.humidity + '%</span>' +
    '<span>\\uD83C\\uDF2C\\uFE0F ' + data.wind + ' km/h</span>' +
    '</div>';
}

searchBtn.addEventListener('click', function () {
  displayWeather(cityInput.value);
});

cityInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    displayWeather(cityInput.value);
  }
});

// Show default city on load
displayWeather('London');`,
  },
  hints: [
    {
      level: 1,
      title: 'Level 1 Hint - Clue',
      content:
        'Store weather data as an object with lowercase city names as keys. Use bracket notation <code>weatherData[city.toLowerCase()]</code> to look up a city. Map conditions to emojis using a switch statement or an object.',
    },
    {
      level: 2,
      title: 'Level 2 Hint - Structure',
      content:
        'In <code>displayWeather(cityName)</code>: convert input to lowercase, look it up in <code>weatherData</code>. If not found, show "City not found" with available cities. If found, build HTML using <code>innerHTML</code> showing emoji, temp, condition, humidity, and wind.',
    },
    {
      level: 3,
      title: 'Level 3 Hint - Near Solution',
      content:
        'Key lookup: <code>const data = weatherData[cityName.trim().toLowerCase()]</code>. If <code>!data</code>, show error. Otherwise: <code>display.innerHTML = \'&lt;div class="weather-emoji"&gt;\' + getWeatherEmoji(data.condition) + \'&lt;/div&gt;&lt;div class="weather-temp"&gt;\' + data.temp + \'&deg;C&lt;/div&gt;\'</code> and so on.',
    },
  ],
  validation: [
    {
      type: 'js',
      pattern: 'weatherData|weather_data',
      message:
        'Define a weatherData object containing mock weather information for multiple cities.',
    },
    {
      type: 'js',
      pattern: 'addEventListener',
      message:
        'Use addEventListener to handle the search button click and Enter key press.',
    },
    {
      type: 'js',
      pattern: 'toLowerCase|toUpperCase',
      message:
        'Use toLowerCase() for case-insensitive city name matching.',
    },
    {
      type: 'js',
      pattern: 'innerHTML|textContent',
      message:
        'Use innerHTML or textContent to display the weather information in the DOM.',
    },
    {
      type: 'html',
      pattern: 'id="weather-display"',
      message:
        'Keep the #weather-display element -- weather info will be rendered inside it.',
    },
  ],
  enabledTabs: ['html', 'css', 'js'],
};
