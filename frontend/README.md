# Productos - React + Vite

Aplicación sencilla que carga productos desde una API externa usando `fetch`, `useEffect` y `useState`.

## Variables de entorno

Crear (ya existente) archivo `.env` en la raíz del proyecto con:

```
VITE_API_URL=http://localhost:3000
```

La aplicación solicitará `GET /products` en esa URL.

## Ejecutar en desarrollo

Instalar dependencias (si no están instaladas) y correr Vite:

```powershell
npm install
npm run dev
```

Abrir: http://localhost:5173

## Estructura de datos esperada

El endpoint `/products` debe devolver un arreglo JSON de objetos con al menos `name` (o `title`) y `price`. Ejemplo:

```json
[
	{ "id": 1, "name": "Laptop", "price": 1200 },
	{ "id": 2, "name": "Mouse", "price": 25 }
]
```

## Notas

- Si la variable `VITE_API_URL` no está definida se mostrará un mensaje de error.
- Se manejan errores HTTP y de red básicos.
- Estilos aplicados inline para simplicidad.
