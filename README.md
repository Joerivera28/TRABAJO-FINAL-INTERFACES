# Biblioteca Digital

Proyecto full-stack para gestión de una biblioteca digital.

## Tecnologías
- Frontend: HTML, CSS y JavaScript
- Backend: Node.js + Express
- Base de datos: MySQL
- API REST: GET, POST, PUT y DELETE

## Requisitos
- Node.js instalado
- MySQL / MySQL Workbench instalado
- Visual Studio Code

## Instalación

1. Abre esta carpeta en VS Code.
2. Crea la base de datos ejecutando `database/biblioteca.sql` en MySQL.
3. En `backend/.env`, coloca tus datos de conexión.
4. Abre una terminal dentro de `backend` y ejecuta:

```bash
npm install
npm start
```

5. Abre en el navegador:
`http://localhost:3000`

## Usuario de prueba de la base de datos
correo: ana@biblioteca.com
contraseña: 123456

## API principal
- GET /api/libros
- GET /api/libros/:id
- POST /api/libros
- PUT /api/libros/:id
- DELETE /api/libros/:id
- GET /api/usuarios
- GET /api/usuarios/:id
- POST /api/usuarios
- PUT /api/usuarios/:id
- DELETE /api/usuarios/:id
- GET /api/reservas
- POST /api/reservas
- DELETE /api/reservas/:id
