# Despliegue de guacamolegh.es

La página usa React, TypeScript y Vite. Con Node.js 22 actualizado, ejecuta `npm ci` y `npm run dev` para trabajar en local. Comprueba los cambios con `npm run lint`, `npm run build` y `npm run preview`.

## Servidor

Desde la carpeta del repositorio, actualiza la rama `main` y ejecuta `docker compose up -d --build`. Nginx sirve el contenido de `dist` y responde en `/healthz`.

El puerto por defecto es el 3080. Para cambiarlo, define `PORT` en `.env` y ajusta el destino del túnel de Cloudflare para `guacamolegh.es`. Con el puerto por defecto, el destino local es `http://localhost:3080`.
