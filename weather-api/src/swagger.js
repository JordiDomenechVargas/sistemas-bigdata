// Configuracion de Swagger/OpenAPI para documentar la API.

const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Weather API',
      version: '1.0.0',
      description:
        'API REST que devuelve datos meteorologicos actuales para Valencia usando Open-Meteo.',
    },
    servers: [{ url: 'http://localhost:3000', description: 'Servidor local' }],
  },
  // Las rutas se documentan con JSDoc dentro de los ficheros del directorio src/.
  apis: ['./src/*.js'],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
