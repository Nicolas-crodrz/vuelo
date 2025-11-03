# Backend API - Vuelos

Rápida API con Node.js + Express + MongoDB para gestionar vuelos y personal asignado.

Requisitos:
- Node.js 18+
- MongoDB (local o Atlas)

Instalación:

1. Copia `.env.example` a `.env` y configura `MONGO_URI` y `JWT_SECRET`.
2. Instala dependencias:

   npm install

3. Inicia el servidor:

   npm run dev

Rutas principales:
- POST /api/auth/register -> { username, password }
- POST /api/auth/login -> { username, password } -> devuelve token
- GET /api/vuelos -> lista vuelos (GET público)
- GET /api/vuelos/:id -> obtener vuelo (requiere token para no-GET?)
- POST /api/vuelos -> crear vuelo (Authorization: Bearer <token>)
- PUT /api/vuelos/:id -> actualizar vuelo
- DELETE /api/vuelos/:id -> eliminar vuelo

Notas:
- Esta es una base para comenzar. Mejora recomendada: validaciones con Joi, manejo de roles más fino, paginación, tests.
