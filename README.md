# Turismo Imbabura
Proyecto académico full stack. Backend Express en backend/ y frontend React + Vite + Bootstrap en frontend/. Requiere Node.js 20+.
## Inicio
Terminal 1: cd backend; npm install; npm run dev
Terminal 2: cd frontend; npm install; npm run dev
API http://localhost:3000; Vite http://localhost:5173. Usa datos en memoria que se reinician al reiniciar servidor. No copiar secretos ni node_modules.
La colección Postman está en postman/coleccion-turismo-imbabura.json. El borrador de análisis está en docs/ANALISIS_DISENO.md.

## Organización del frontend

- `src/App.jsx`: rutas principales de React.
- `src/components/`: `Encabezado`, `PiePagina`, `TarjetaTour`, `Mensaje` y `EstadoCarga`.
- `src/pages/`: una página por flujo (`Inicio`, `Tours`, `DetalleTour`, `ReservaTour`, `NuevoTour` y página no encontrada).
- `src/services/api.js`: funciones reutilizables para consumir la API.
- `src/utils/formato.js`: formato de moneda y fecha mínima para formularios.
Antes de entregar: prueben rutas con Postman, validen HTML con W3C, hagan revisión de teclado, corran Lighthouse, capturen pantallas e incorporen resultados reales al informe.
