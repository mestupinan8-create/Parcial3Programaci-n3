# Sistema de reservas de salones

Proyecto full stack para gestionar reservas académicas de salones con backend en Node.js + Express y frontend en React. El sistema cubre el flujo completo para estudiantes, profesores y administrador, usando persistencia en un archivo JSON para simplificar la ejecución local y dejar visible la arquitectura.

## Objetivo funcional

El sistema resuelve estos casos de uso:

1. Estudiante o profesor solicita una reserva indicando fecha, hora y motivo.
2. El administrador gestiona la disponibilidad de los salones.
3. El administrador aprueba solicitudes y asigna un salon disponible.
4. El estudiante o profesor ve el salon que le fue asignado cuando la solicitud se aprueba.
5. Existe registro e inicio de sesión para estudiante y profesor, y un acceso único para administrador.
6. El sistema parte con 10 salones ya registrados en el archivo de datos.

## Estructura general

La aplicación está dividida en dos carpetas:

- frontend: interfaz React que consume la API.
- backend: API REST con Express y persistencia JSON.

La separación permite mantener responsabilidades claras y una arquitectura fácil de escalar.

## Backend

El backend usa una arquitectura MVC extendida con repository y service layer:

- routes: define las rutas HTTP.
- controllers: traduce peticiones HTTP a llamadas de negocio.
- services: concentra las reglas del dominio.
- repositories: lee y escribe el archivo JSON.
- middleware: maneja autenticación y errores.
- data: contiene el archivo con toda la información persistida.

### Responsabilidad de cada archivo del backend

- backend/package.json: scripts y dependencias del backend.
- backend/src/server.js: punto de entrada del servidor Express.
- backend/src/app.js: configuración global de Express, CORS, rutas y manejo de errores.
- backend/src/config/dataFile.js: resuelve la ruta del archivo de datos.
- backend/src/data/data.json: persistencia principal del sistema.
- backend/src/repositories/dataRepository.js: lectura, escritura y actualización del JSON.
- backend/src/repositories/authRepository.js: operaciones de usuarios y administrador.
- backend/src/repositories/roomRepository.js: operaciones sobre salones.
- backend/src/repositories/reservationRepository.js: operaciones sobre solicitudes.
- backend/src/services/cryptoService.js: hash de contraseñas y tokens.
- backend/src/services/authService.js: registro, login y recuperación de cuenta activa.
- backend/src/services/roomService.js: listado, creación y disponibilidad de salones.
- backend/src/services/reservationService.js: creación, aprobación, rechazo y resumen de reservas.
- backend/src/controllers/authController.js: endpoints de autenticación.
- backend/src/controllers/roomController.js: endpoints de salones.
- backend/src/controllers/reservationController.js: endpoints de solicitudes y dashboard.
- backend/src/middleware/authMiddleware.js: protección por token y por rol.
- backend/src/middleware/errorMiddleware.js: respuestas consistentes de error.
- backend/src/routes/authRoutes.js: rutas de autenticación.
- backend/src/routes/roomRoutes.js: rutas de salones.
- backend/src/routes/reservationRoutes.js: rutas de reservas y administración.

### Endpoints del backend

Autenticación:

- POST /api/auth/register: registra un estudiante o profesor y devuelve token.
- POST /api/auth/login: inicia sesión de estudiante, profesor o administrador.
- GET /api/auth/me: devuelve la cuenta activa según el token.

Salones:

- GET /api/rooms: lista los salones registrados.
- POST /api/rooms: crea un salon, solo administrador.
- PATCH /api/rooms/:roomId: cambia disponibilidad, solo administrador.

Reservas:

- POST /api/reservations: crea una solicitud, solo estudiante o profesor.
- GET /api/reservations/my: lista las solicitudes del usuario activo.
- GET /api/reservations/pending: lista solicitudes pendientes, solo administrador.
- PATCH /api/reservations/:reservationId/approve: aprueba y asigna salon, solo administrador.
- PATCH /api/reservations/:reservationId/reject: rechaza una solicitud, solo administrador.
- GET /api/reservations/dashboard: resumen general para administración.

### Lógica de negocio implementada

Las reglas importantes se manejan en los services, no en los controllers. Eso evita mezclar HTTP con negocio y facilita pruebas o cambios posteriores.

- Solo estudiante y profesor pueden crear solicitudes.
- El administrador tiene un acceso único con credenciales propias.
- Al aprobar una solicitud, el salon asignado pasa a ocupado.
- El usuario ve el salon asignado cuando la reserva cambia a aprobada.
- La información se guarda y recupera desde backend/src/data/data.json.

### Datos iniciales del backend

El archivo backend/src/data/data.json inicia con:

- 1 administrador.
- 2 usuarios de ejemplo, uno estudiante y uno profesor.
- 10 salones ya cargados.
- Lista vacía de reservas para empezar a operar.

Credenciales de ejemplo:

- administrador: admin / demo123
- estudiante de ejemplo: ana@universidad.edu / demo123
- profesor de ejemplo: luis@universidad.edu / demo123

## Frontend

El frontend está construido con React y usa fetch para consumir la API. La interfaz se diseñó como un dashboard operativo y no como una landing genérica.

### Responsabilidad de cada archivo del frontend

- frontend/src/App.jsx: orquesta estado, autenticación y consumo de la API.
- frontend/src/App.css: estilos principales de la interfaz.
- frontend/src/index.css: variables globales, tipografía y fondo base.
- frontend/src/api/client.js: cliente HTTP reutilizable para toda la app.
- frontend/src/components/AuthPanel.jsx: registro e inicio de sesión por rol.
- frontend/src/components/ReservationForm.jsx: formulario de solicitud de reserva.
- frontend/src/components/RoomsBoard.jsx: tablero visual de salones.
- frontend/src/components/ReservationFeed.jsx: feed de reservas y panel administrativo.
- frontend/src/components/SummaryStrip.jsx: métricas rápidas del sistema.

### Flujo de uso en el frontend

1. El usuario selecciona si entra como estudiante, profesor o administrador.
2. En estudiante y profesor puede registrarse o iniciar sesión.
3. El administrador inicia sesión con usuario y contraseña únicos.
4. El frontend guarda el token en localStorage.
5. Se cargan salones, reservas y métricas según el rol autenticado.
6. El estudiante o profesor crea solicitudes de reserva.
7. El administrador revisa solicitudes pendientes, asigna un salon y aprueba o rechaza.
8. El usuario ve el salon asignado cuando la solicitud está aprobada.

### UX y UI

La interfaz se construyó con una intención visual clara:

- hero inicial con contexto del sistema,
- bloques de métricas rápidas,
- tarjetas con glassmorphism sutil,
- estados visuales para disponible, ocupado, pendiente, aprobado y rechazado,
- formulario compacto y legible,
- tablero responsive para escritorio y móvil.

## Cómo ejecutar el proyecto

Backend:

```bash
cd backend
pnpm install
pnpm dev
```

Frontend:

```bash
cd frontend
pnpm install
pnpm dev
```

Por defecto el frontend apunta a http://localhost:3001/api. Si cambias el puerto del backend, define la variable VITE_API_URL.

## Validación realizada

Se validó la compilación del frontend con éxito.

## Motivo de la arquitectura elegida

Se eligió MVC con services y repositories para separar responsabilidades:

- los controllers sólo atienden HTTP,
- los services resuelven reglas de negocio,
- los repositories encapsulan el almacenamiento JSON,
- el frontend consume una API limpia y predecible.

Esto hace que el sistema sea fácil de entender, mantener y extender sin mezclar la lógica de negocio con la capa de presentación.
