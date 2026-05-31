// Punto de entrada del servidor Express.
// Expone GET /weather, sirve la pagina HTML estatica y la documentacion Swagger.

const path = require('path');
const express = require('express');
const swaggerUi = require('swagger-ui-express');

const swaggerSpec = require('./swagger');
const { fetchCurrentWeather } = require('./weatherService');

const app = express();
const PORT = process.env.PORT || 3000;

// Servimos la pagina HTML desde el directorio public/.
app.use(express.static(path.join(__dirname, '..', 'public')));

// Documentacion Swagger en /api-docs.
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

/**
 * @openapi
 * /weather:
 *   get:
 *     summary: Devuelve los datos meteorologicos actuales para Valencia.
 *     description: Obtiene los datos desde Open-Meteo y los enriquece con conversiones de unidades.
 *     responses:
 *       200:
 *         description: Datos meteorologicos actuales.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 location:
 *                   type: object
 *                   properties:
 *                     latitude: { type: number, example: 39.47 }
 *                     longitude: { type: number, example: -0.38 }
 *                     timezone: { type: string, example: GMT }
 *                 measuredAt:
 *                   type: string
 *                   example: "2026-05-29T10:00"
 *                 temperature:
 *                   type: object
 *                   properties:
 *                     celsius: { type: number, example: 22.5 }
 *                     fahrenheit: { type: number, example: 72.5 }
 *                 wind:
 *                   type: object
 *                   properties:
 *                     kmh: { type: number, example: 12.3 }
 *                     ms: { type: number, example: 3.42 }
 *                     direction: { type: number, example: 180 }
 *                 weatherCode:
 *                   type: integer
 *                   example: 1
 *                 weatherDescription:
 *                   type: string
 *                   example: Principalmente despejado
 *       502:
 *         description: Error al consultar Open-Meteo.
 */
app.get('/weather', async (_req, res) => {
  try {
    const weather = await fetchCurrentWeather();
    res.json(weather);
  } catch (err) {
    // Tratamos cualquier fallo del proveedor como un 502 (bad gateway).
    res.status(502).json({ error: err.message });
  }
});

// Arrancamos el servidor solo si este fichero se ejecuta directamente,
// para que los tests puedan importar la app sin abrir un puerto.
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
    console.log(`Documentacion Swagger en http://localhost:${PORT}/api-docs`);
  });
}

module.exports = app;
