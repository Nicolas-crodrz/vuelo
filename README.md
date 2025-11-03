# Vuelos - App Web y Backend

## Prerrequisitos

- **Node.js** 18+ ([descargar](https://nodejs.org/))
- **MongoDB** (local o en la nube)
  - Opción 1: Instala MongoDB Community Server: [descargar](https://www.mongodb.com/try/download/community)
  - Opción 2: Usa MongoDB Atlas ([crear cuenta](https://www.mongodb.com/atlas/database)) y copia tu cadena de conexión

## Arranque rápido (modo local)

1. Asegúrate de que MongoDB esté corriendo en tu PC:
   - En Windows: busca "MongoDB" en los servicios y dale a "Iniciar"
   - O ejecuta en terminal: `net start MongoDB` o `mongod`
2. Ve a la carpeta backend:

   ```pwsh
   cd backend
   npm install
   cp .env.example .env # o copia manualmente
   # Edita .env si usas Atlas
   npm start
   ```

3. Abre tu navegador en [http://localhost:4000](http://localhost:4000)

## Registro de usuario

- Usa el formulario de registro en la web para crear tu usuario.

## Notas y solución de problemas

- Si usas MongoDB Atlas, pon tu cadena en `.env` como `MONGO_URI`.
- Si tienes problemas de conexión, revisa que MongoDB esté corriendo y el puerto sea el correcto (por defecto 27017).
- El backend sirve el frontend automáticamente, no necesitas Live Server.
- Si tienes dudas, revisa la consola del backend para ver errores de conexión o dependencias.
- Si ves errores de CORS, asegúrate de acceder a través de `http://localhost:4000` y no por file://
- Si tienes problemas con dependencias, ejecuta `npm install` en la carpeta backend.

---

**¡Listo! Ahora puedes usar la app web y backend juntos.**
