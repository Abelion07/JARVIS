export default async function getWeather() {
  const url =
    "https://api.open-meteo.com/v1/forecast?latitude=47.6667&longitude=21.5167&current=temperature_2m,rain,relative_humidity_2m,wind_speed_10m,weather_code&daily=sunrise,sunset&timezone=auto";
  const response = await fetch(url);
  const result = await response.json();

  return {
    latitude: result.latitude,
    longitude: result.longitude,
    temperature: result.current?.temperature_2m,
    weathercode: getWeatherIcon(result.current?.weather_code),
    rain: result.current?.rain,
    wind: result.current?.wind_speed_10m,
    sunrise: result.daily?.sunrise?.[0].split("T")[1],
    sunset: result.daily?.sunset?.[0].split("T")[1],
  };
}

function getWeatherIcon(weatherCode) {
  const weatherMap = {
    0: { icon: "☀️", description: "Clear sky" },
    1: { icon: "🌤️", description: "Mostly clear" },
    2: { icon: "⛅", description: "Partly cloudy" },
    3: { icon: "☁️", description: "Overcast" },
    45: { icon: "🌫️", description: "Fog" },
    48: { icon: "🌫️", description: "Rime fog" },
    51: { icon: "🌧️", description: "Light drizzle" },
    53: { icon: "🌧️", description: "Moderate drizzle" },
    55: { icon: "🌧️", description: "Dense drizzle" },
    56: { icon: "🌨️", description: "Light freezing drizzle" },
    57: { icon: "🌨️", description: "Dense freezing drizzle" },
    61: { icon: "🌦️", description: "Light rain" },
    63: { icon: "🌦️", description: "Moderate rain" },
    65: { icon: "🌧️", description: "Heavy rain" },
    66: { icon: "🌨️", description: "Light freezing rain" },
    67: { icon: "🌨️", description: "Heavy freezing rain" },
    71: { icon: "❄️", description: "Light snowfall" },
    73: { icon: "❄️", description: "Moderate snowfall" },
    75: { icon: "❄️", description: "Heavy snowfall" },
    77: { icon: "🌨️", description: "Snow grains" },
    80: { icon: "🌦️", description: "Light rain showers" },
    81: { icon: "🌦️", description: "Moderate rain showers" },
    82: { icon: "⛈️", description: "Violent rain showers" },
    85: { icon: "🌨️", description: "Light snow showers" },
    86: { icon: "🌨️", description: "Heavy snow showers" },
    95: { icon: "⛈️", description: "Thunderstorm" },
    96: { icon: "⛈️", description: "Thunderstorm with slight hail" },
    99: { icon: "⛈️", description: "Thunderstorm with heavy hail" },
  };

  return (
    weatherMap[weatherCode] || { icon: "❓", description: "Unknown weather" }
  );
}
