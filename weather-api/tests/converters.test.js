// Tests unitarios para las funciones de conversion de unidades.

const {
  celsiusToFahrenheit,
  fahrenheitToCelsius,
  kmhToMs,
  msToKmh,
  round,
} = require('../src/converters');

describe('celsiusToFahrenheit', () => {
  test('convierte 0 C a 32 F', () => {
    expect(celsiusToFahrenheit(0)).toBe(32);
  });

  test('convierte 100 C a 212 F', () => {
    expect(celsiusToFahrenheit(100)).toBe(212);
  });

  test('soporta temperaturas negativas (-40 C = -40 F)', () => {
    expect(celsiusToFahrenheit(-40)).toBe(-40);
  });

  test('lanza TypeError con valores no numericos', () => {
    expect(() => celsiusToFahrenheit('20')).toThrow(TypeError);
    expect(() => celsiusToFahrenheit(null)).toThrow(TypeError);
    expect(() => celsiusToFahrenheit(undefined)).toThrow(TypeError);
    expect(() => celsiusToFahrenheit(NaN)).toThrow(TypeError);
  });
});

describe('fahrenheitToCelsius', () => {
  test('convierte 32 F a 0 C', () => {
    expect(fahrenheitToCelsius(32)).toBe(0);
  });

  test('convierte 212 F a 100 C', () => {
    expect(fahrenheitToCelsius(212)).toBeCloseTo(100, 10);
  });

  test('soporta temperaturas negativas', () => {
    expect(fahrenheitToCelsius(-40)).toBe(-40);
  });

  test('lanza TypeError con Infinity', () => {
    expect(() => fahrenheitToCelsius(Infinity)).toThrow(TypeError);
  });
});

describe('kmhToMs', () => {
  test('convierte 36 km/h a 10 m/s', () => {
    expect(kmhToMs(36)).toBe(10);
  });

  test('convierte 0 km/h a 0 m/s', () => {
    expect(kmhToMs(0)).toBe(0);
  });

  test('lanza RangeError con velocidades negativas', () => {
    expect(() => kmhToMs(-5)).toThrow(RangeError);
  });

  test('lanza TypeError con valores no numericos', () => {
    expect(() => kmhToMs('10')).toThrow(TypeError);
  });
});

describe('msToKmh', () => {
  test('convierte 10 m/s a 36 km/h', () => {
    expect(msToKmh(10)).toBe(36);
  });

  test('convierte 0 m/s a 0 km/h', () => {
    expect(msToKmh(0)).toBe(0);
  });

  test('lanza RangeError con velocidades negativas', () => {
    expect(() => msToKmh(-1)).toThrow(RangeError);
  });
});

describe('round', () => {
  test('redondea a 2 decimales por defecto', () => {
    expect(round(1.23456)).toBe(1.23);
  });

  test('permite indicar el numero de decimales', () => {
    expect(round(1.23456, 3)).toBe(1.235);
  });

  test('lanza TypeError con valores no numericos', () => {
    expect(() => round('1.23')).toThrow(TypeError);
  });
});
