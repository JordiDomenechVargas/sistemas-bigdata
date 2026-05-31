// Funciones de conversion de unidades meteorologicas.
// Cada funcion valida que el valor recibido sea un numero finito;
// si no lo es, lanza un TypeError para que el llamador lo gestione.

function ensureNumber(value, paramName) {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new TypeError(`El parametro "${paramName}" debe ser un numero finito`);
  }
}

// Convierte grados Celsius a grados Fahrenheit.
function celsiusToFahrenheit(celsius) {
  ensureNumber(celsius, 'celsius');
  return celsius * 9 / 5 + 32;
}

// Convierte grados Fahrenheit a grados Celsius.
function fahrenheitToCelsius(fahrenheit) {
  ensureNumber(fahrenheit, 'fahrenheit');
  return (fahrenheit - 32) * 5 / 9;
}

// Convierte velocidad de km/h a m/s.
function kmhToMs(kmh) {
  ensureNumber(kmh, 'kmh');
  if (kmh < 0) {
    throw new RangeError('La velocidad del viento no puede ser negativa');
  }
  return kmh / 3.6;
}

// Convierte velocidad de m/s a km/h.
function msToKmh(ms) {
  ensureNumber(ms, 'ms');
  if (ms < 0) {
    throw new RangeError('La velocidad del viento no puede ser negativa');
  }
  return ms * 3.6;
}

// Redondea a un numero fijo de decimales y devuelve un Number.
function round(value, decimals = 2) {
  ensureNumber(value, 'value');
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

module.exports = {
  celsiusToFahrenheit,
  fahrenheitToCelsius,
  kmhToMs,
  msToKmh,
  round,
};
