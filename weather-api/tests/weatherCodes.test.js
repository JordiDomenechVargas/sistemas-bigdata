// Tests para la traduccion de codigos meteorologicos WMO.

const { describeWeatherCode } = require('../src/weatherCodes');

describe('describeWeatherCode', () => {
  test('codigo 0 = Despejado', () => {
    expect(describeWeatherCode(0)).toBe('Despejado');
  });

  test('codigo 61 = Lluvia ligera', () => {
    expect(describeWeatherCode(61)).toBe('Lluvia ligera');
  });

  test('codigo 95 = Tormenta', () => {
    expect(describeWeatherCode(95)).toBe('Tormenta');
  });

  test('codigo inexistente devuelve Desconocido', () => {
    expect(describeWeatherCode(999)).toBe('Desconocido');
    expect(describeWeatherCode(-1)).toBe('Desconocido');
  });
});
