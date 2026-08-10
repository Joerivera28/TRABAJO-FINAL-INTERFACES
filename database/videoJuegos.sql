CREATE DATABASE IF NOT EXISTS tienda_videojuegos
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE tienda_videojuegos;

DROP TABLE IF EXISTS reservas;
DROP TABLE IF EXISTS prestamos;
DROP TABLE IF EXISTS juegos;
DROP TABLE IF EXISTS usuarios;

CREATE TABLE usuarios (
  id_usuario INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  correo VARCHAR(120) NOT NULL UNIQUE,
  telefono VARCHAR(20),
  password VARCHAR(255) NOT NULL,
  fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE juegos (
  id_juego INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(180) NOT NULL,
  desarrolladora VARCHAR(120) NOT NULL,
  genero VARCHAR(80) NOT NULL,
  anio_lanzamiento YEAR NULL,
  disponible BOOLEAN NOT NULL DEFAULT TRUE,
  fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE prestamos (
  id_prestamo INT AUTO_INCREMENT PRIMARY KEY,
  id_usuario INT NOT NULL,
  id_juego INT NOT NULL,
  fecha_prestamo DATE NOT NULL,
  fecha_devolucion DATE NULL,
  estado ENUM('ACTIVO', 'DEVUELTO') NOT NULL DEFAULT 'ACTIVO',
  CONSTRAINT fk_prestamo_usuario
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_prestamo_juego
    FOREIGN KEY (id_juego) REFERENCES juegos(id_juego)
    ON UPDATE CASCADE ON DELETE RESTRICT
);

CREATE TABLE reservas (
  id_reserva INT AUTO_INCREMENT PRIMARY KEY,
  id_usuario INT NOT NULL,
  id_juego INT NOT NULL,
  fecha_reserva TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  estado ENUM('ACTIVA', 'CANCELADA') NOT NULL DEFAULT 'ACTIVA',
  CONSTRAINT fk_reserva_usuario
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_reserva_juego
    FOREIGN KEY (id_juego) REFERENCES juegos(id_juego)
    ON UPDATE CASCADE ON DELETE RESTRICT
);

CREATE INDEX idx_juegos_titulo ON juegos(titulo);
CREATE INDEX idx_juegos_desarrolladora ON juegos(desarrolladora);
CREATE INDEX idx_reservas_usuario ON reservas(id_usuario);
CREATE INDEX idx_reservas_juego ON reservas(id_juego);

INSERT INTO usuarios (nombre, correo, telefono, password) VALUES
('Ana Torres', 'ana@tiendagaming.com', '999111222', '123456'),
('Luis García', 'luis@tiendagaming.com', '999333444', '123456'),
('María López', 'maria@tiendagaming.com', '999555666', '123456');

INSERT INTO juegos (titulo, desarrolladora, genero, anio_lanzamiento, disponible) VALUES
('The Witcher 3: Wild Hunt', 'CD Projekt Red', 'RPG', 2015, 1),
('Grand Theft Auto V', 'Rockstar North', 'Acción/Aventura', 2013, 1),
('Minecraft', 'Mojang Studios', 'Sandbox', 2011, 1),
('Cyberpunk 2077', 'CD Projekt Red', 'RPG de Acción', 2020, 1),
('God of War Ragnarök', 'Santa Monica Studio', 'Acción/Aventura', 2022, 1);

-- Datos de ejemplo para demostrar el historial
INSERT INTO prestamos
(id_usuario, id_juego, fecha_prestamo, fecha_devolucion, estado)
VALUES
(1, 1, '2026-08-01', '2026-08-05', 'DEVUELTO');
