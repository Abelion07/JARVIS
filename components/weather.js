export default function Weather(data = {}) {
  const {
    latitude,
    longitude,
    temperature, 
    weathercode,
    rain,
    wind,
    sunrise,
    sunset,
    location = "Hajdúböszörmény / Hungary"
  } = data;

  return `<div class="card weather-card">
            <h3>Environment Scan</h3>
            <div class="weather-content card-scroll">
                <div class="weather-summary">
                <div class="weather-big">${temperature}°C</div>
                <p>${location}</p>
                </div>
                <div class="data-row"><span>Coordinates:</span> <span>${latitude}; ${longitude}</span></div>
                <div class="data-row"><span>Weather:</span> <span>${weathercode.icon} ${weathercode.description}</span></div>
                <div class="data-row"><span>Rain:</span> <span>${rain} %</span></div>
                <div class="data-row"><span>Wind:</span> <span>${wind} km/h</span></div>
                <div class="data-row"><span>Sunrise:</span> <span>${sunrise}</span></div>
                <div class="data-row"><span>Sunset:</span> <span>${sunset}</span></div>
            </div>
        </div>`;
}
