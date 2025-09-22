# Tix — Monorepo (Concerts CRUD)

## Estructura
```
tixmonorepo/
  backend/   # Node + Express + Mongoose (CRUD conciertos)
  frontend/  # Angular 17 standalone (lista/detalle/form)
```

## Backend
- Variables en `backend/.env` (copiar desde `.env.example`):
```
PORT=4000
MONGODB_URI=mongodb://127.0.0.1:27017/tixdb
```
- Instalación:
```
cd backend
npm install
npm run seed   # (opcional) carga 3 conciertos de ejemplo
npm run start  # o npm run dev:server (si quieres nodemon, desde el monorepo usa npm run dev)
```

## Frontend
```
cd frontend
npm install
npm start
```
La app está configurada para llamar a `http://localhost:4000/api`.

## Monorepo (levantar todo a la vez)
```
npm install
npm run dev
```
(Arranca API + Angular con `concurrently`).

## Rutas API
- `GET    /api/concerts?q=&tag=&page=&limit=`
- `GET    /api/concerts/:slug`
- `POST   /api/concerts`
- `PUT    /api/concerts/:slug`
- `DELETE /api/concerts/:slug`

## Notas
- Angular usa **standalone components** y programación **reactiva** (servicio retorna `Observable`, componentes consumen con `subscribe` puntualmente o `| async` si prefieres).
- Interceptor añade `Authorization: Token <localStorage.access_token>` si existe.
