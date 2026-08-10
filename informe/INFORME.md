# INFORME - CyberGames (Sistema de Gestión de Videojuegos)

## 1. Datos generales

**Proyecto:** Sistema de Gestión de Videojuegos (CyberGames)  
**Tecnologías:** HTML, CSS, JavaScript, Node.js, Express y MySQL  
**Modalidad:** Individual  
**Software:** Visual Studio Code

## 2. Situación problemática

La plataforma necesita optimizar la experiencia de sus usuarios al buscar, reservar y gestionar videojuegos. El sistema desarrollado propone una interfaz sencilla y una API REST que permite administrar usuarios, juegos y reservas conectándose a una base de datos relacional.

## 3. Objetivo

Desarrollar una aplicación web que facilite la administración de videojuegos y usuarios y permita registrar reservas mediante operaciones CRUD y métodos HTTP.

## 4. Arquitectura

El proyecto utiliza tres capas principales:

1. **Frontend:** HTML, CSS y JavaScript.
2. **Backend:** Node.js y Express.
3. **Persistencia:** MySQL mediante el paquete mysql2.

Flujo:

`Usuario → Frontend → API Express → Controlador → MySQL`

## 5. Estructura del proyecto

- `frontend/`: interfaz de usuario.
- `backend/routes/`: rutas HTTP.
- `backend/controllers/`: lógica de negocio.
- `backend/middleware/`: validaciones y manejo de errores.
- `backend/config/`: conexión a MySQL.
- `database/`: script SQL.
- `diagrama/`: modelo entidad-relación.

## 6. CRUD de juegos

### GET
Obtiene todos los juegos:

`GET /api/juegos`

Obtiene un juego:

`GET /api/juegos/:id`

### POST
Registra un juego:

`POST /api/juegos`

### PUT
Actualiza un juego:

`PUT /api/juegos/:id`

### DELETE
Elimina un juego:

`DELETE /api/juegos/:id`

## 7. CRUD de usuarios

Se implementaron las mismas operaciones:

- `GET /api/usuarios`
- `GET /api/usuarios/:id`
- `POST /api/usuarios`
- `PUT /api/usuarios/:id`
- `DELETE /api/usuarios/:id`

## 8. Programación asíncrona

El backend utiliza `async/await` y Promesas para realizar consultas a MySQL sin bloquear el flujo principal de la aplicación.

Además, en la creación de reservas se utiliza una transacción para mantener la integridad de los datos y asegurar la disponibilidad de los videojuegos.

## 9. Middleware

Se implementaron validaciones para juegos, usuarios y reservas.

Ejemplo: el registro de un juego exige título, desarrolladora y género.

También existe un middleware global para manejar errores.

## 10. Base de datos

La base de datos contiene:

- usuarios
- juegos
- reservas

Las claves foráneas permiten mantener las relaciones entre las entidades.

## 11. Usabilidad y accesibilidad

La interfaz utiliza:

- navegación clara y diseño visual estilo gamer
- etiquetas en formularios
- diseño adaptable a dispositivos pequeños
- mensajes de éxito y error
- tablas organizadas
- botones con acciones claras
- campos obligatorios para validar información

## 12. Pruebas

Se recomiendan realizar las siguientes pruebas en Postman:

| Prueba | Método | Ruta | Resultado esperado |
|---|---|---|---|
| Listar juegos | GET | /api/juegos | 200 |
| Crear juego | POST | /api/juegos | 201 |
| Actualizar juego | PUT | /api/juegos/1 | 200 |
| Eliminar juego | DELETE | /api/juegos/1 | 200 |
| Listar usuarios | GET | /api/usuarios | 200 |
| Crear usuario | POST | /api/usuarios | 201 |
| Crear reserva | POST | /api/alquileres | 201 |
| Ruta inexistente | GET | /api/xxxx | 404 |

## 13. Capturas que debe agregar el estudiante

Agrega capturas reales del proyecto:

1. `01-vscode-estructura.png` - estructura de carpetas.
2. `02-base-datos.png` - tablas en MySQL.
3. `03-servidor.png` - servidor ejecutándose.
4. `04-frontend.png` - página principal.
5. `05-juegos.png` - gestión de juegos.
6. `06-usuarios.png` - gestión de usuarios.
7. `07-reservas.png` - gestión de reservas y alquileres.
8. `08-postman-get.png` - prueba GET.
9. `09-postman-post.png` - prueba POST.
10. `10-postman-put.png` - prueba PUT.
11. `11-postman-delete.png` - prueba DELETE.

Debajo de cada captura explica brevemente qué se observa y cuál es su función.

## 14. Conclusión

El sistema desarrollado integra una interfaz web con temática gamer, un backend basado en Node.js y Express y una base de datos MySQL. La implementación de operaciones CRUD, validaciones, manejo de errores, consultas asíncronas y transacciones permite gestionar la información de los videojuegos y sus reservas de manera organizada y eficiente.