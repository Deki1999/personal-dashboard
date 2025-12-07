const FALLBACK_LOCATION = {
  name: "Belgrade",
  latitude: 44.787,
  longitude: 20.457,
};

export function initWeather(root) {
  root.innerHTML = `
    <div class="weather-layout">
      <div class="weather-status">
        <span>Loading weather...</span>
      </div>
    </div>
  `;

  const renderLoading = (msg = "Loading weather...") => {
    root.querySelector(".weather-layout").innerHTML = `
      <div class="weather-status">
        <span>${msg}</span>
      </div>
    `;
  };

  const renderError = (msg) => {
    root.querySelector(".weather-layout").innerHTML = `
      <div class="weather-status">
        <span>⚠️ ${msg}</span>
        <span class="weather-meta">Using fallback location: ${FALLBACK_LOCATION.name}</span>
      </div>
    `;
  };

  async function fetchWeather(lat, lon, label = "Your location") {
    try {
      renderLoading("Fetching data...");

      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&timezone=auto`;

      const res = await fetch(url);
      if (!res.ok) throw new Error("Weather request failed");

      const data = await res.json();
      const temp = Math.round(data.current.temperature_2m);
      const code = data.current.weather_code;
      const time = data.current.time;

      const { emoji, text } = mapWeatherCode(code);

      root.innerHTML = `
        <div class="weather-layout">
          <div>
            <div class="weather-main">
              <div class="weather-temp">${temp}</div>
              <div class="weather-unit">°C</div>
              <div class="weather-emoji">${emoji}</div>
            </div>
            <div class="weather-status">
              <span>${text}</span>
              <span class="weather-city">${label}</span>
            </div>
          </div>

          <div class="weather-actions">
            <button class="weather-refresh">Refresh</button>
            <span class="weather-meta">Last update: ${formatTime(time)}</span>
          </div>
        </div>
      `;

      const refreshBtn = root.querySelector(".weather-refresh");
      refreshBtn.addEventListener("click", () =>
        fetchWeather(lat, lon, label)
      );
    } catch (err) {
      console.error(err);
      renderError("Could not load weather.");
    }
  }

  function start() {
    if (!navigator.geolocation) {
      // nema geolokacije – odmah fallback
      fetchWeather(
        FALLBACK_LOCATION.latitude,
        FALLBACK_LOCATION.longitude,
        FALLBACK_LOCATION.name
      );
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        fetchWeather(latitude, longitude, "Your location");
      },
      () => {
        // user deny / error -> fallback grad
        fetchWeather(
          FALLBACK_LOCATION.latitude,
          FALLBACK_LOCATION.longitude,
          FALLBACK_LOCATION.name
        );
      },
      { timeout: 5000 }
    );
  }

  start();
}

function mapWeatherCode(code) {
  // pojednostavljena mapa
  if (code === 0) return { emoji: "☀️", text: "Clear sky" };
  if ([1, 2].includes(code)) return { emoji: "🌤️", text: "Mostly clear" };
  if (code === 3) return { emoji: "☁️", text: "Cloudy" };
  if ([45, 48].includes(code)) return { emoji: "🌫️", text: "Foggy" };
  if ([51, 53, 55].includes(code)) return { emoji: "🌦️", text: "Drizzle" };
  if ([61, 63, 65].includes(code)) return { emoji: "🌧️", text: "Rain" };
  if ([71, 73, 75, 77].includes(code)) return { emoji: "❄️", text: "Snow" };
  if ([80, 81, 82].includes(code))
    return { emoji: "🌧️", text: "Rain showers" };
  if ([95, 96, 99].includes(code))
    return { emoji: "⛈️", text: "Thunderstorm" };

  return { emoji: "🌡️", text: "Weather info" };
}

function formatTime(iso) {
  try {
    const d = new Date(iso);
    const h = String(d.getHours()).padStart(2, "0");
    const m = String(d.getMinutes()).padStart(2, "0");
    return `${h}:${m}`;
  } catch {
    return iso;
  }
}