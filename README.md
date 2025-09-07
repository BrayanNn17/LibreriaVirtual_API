## Libreria virtual API 
# Books API 📚

API REST para gestionar libros.  
Incluye frontend simple en vanilla JS.

## Requisitos
- Node.js v20+
- MongoDB (Atlas)

## Instalación
```bash
git clone https://github.com/BrayanNn17/LibreriaVirtual_API.git
cd VirtualLibrary
npm install
```
## Configuración de entorno
Copiar el archivo `.env.example` y renombrarlo a `.env`, luego editar con credenciales validas:

## Ejecución
```bash
npm start
#Por defecto se ejecuta en http://localhost:3000
```

## Documentación
La documentación interactiva de la API está disponible en Swagger:
http://localhost:3000/docs

## Estructura del proyecto:

/controllers   → lógica de negocio
/models        → esquemas de MongoDB
/routes        → endpoints
/middleware    → Validadores de autenticación
public/        → frontend (JS y HTML)

## Autenticación

La API utiliza JWT (Bearer Token).
Al loguearse se recibe un token que debe enviarse en el header:

```Authorization: Bearer <token>```