// Servicio responsable de obtener los datos meteorologicos desde Open-Meteo
// y devolverlos ya enriquecidos con las unidades alternativas.

const { celsiusToFahrenheit, kmhToMs, round } = require('./converters');
const { describeWeatherCode } = require('./weatherCodes');

const OPEN_METEO_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=39.47&longitude=-0.38&current_weather=true';

async function fetchCurrentWeather() {
  // Usamos el fetch global disponible desde Node 18+.
  const response = await fetch(OPEN_METEO_URL);

  if (!response.ok) {
    throw new Error(`Open-Meteo respondio con estado ${response.status}`);
  }

  const data = await response.json();
  const current = data.current_weather;

  if (!current) {
    throw new Error('Respuesta de Open-Meteo sin campo current_weather');
  }

  // Componemos la respuesta con las unidades en Celsius/Fahrenheit y km/h - m/s.
  return {
    location: {
      latitude: data.latitude,
      longitude: data.longitude,
      timezone: data.timezone,
    },
    measuredAt: current.time,
    temperature: {
      celsius: round(current.temperature, 2),
      fahrenheit: round(celsiusToFahrenheit(current.temperature), 2),
    },
    wind: {
      kmh: round(current.windspeed, 2),
      ms: round(kmhToMs(current.windspeed), 2),
      direction: current.winddirection,
    },
    weatherCode: current.weathercode,
    weatherDescription: describeWeatherCode(current.weathercode),
  };
}

module.exports = {
  fetchCurrentWeather,
  OPEN_METEO_URL,
};
