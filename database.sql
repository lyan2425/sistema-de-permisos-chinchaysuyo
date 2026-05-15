-- Active: 1745353602917@@127.0.0.1@3306@mysql
CREATE DATABASE IF NOT EXISTS permisos_chinchaysuyo;
USE permisos_chinchaysuyo;

CREATE TABLE IF NOT EXISTS alumnos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    dni VARCHAR(8) NOT NULL UNIQUE,
    ape VARCHAR(100) NOT NULL,
    nom VARCHAR(100) NOT NULL,
    grado VARCHAR(10) NOT NULL,
    sec VARCHAR(5) NOT NULL
);

CREATE TABLE IF NOT EXISTS permisos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    dni VARCHAR(8) NOT NULL,
    ape VARCHAR(100) NOT NULL,
    nom VARCHAR(100) NOT NULL,
    grado VARCHAR(10) NOT NULL,
    sec VARCHAR(5) NOT NULL,
    motivo VARCHAR(200) NOT NULL,
    fecha DATE NOT NULL,
    prof VARCHAR(100),
    estado VARCHAR(20) DEFAULT 'Pendiente',
    descripcion TEXT,
    hora VARCHAR(5) NOT NULL
);

CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    rol VARCHAR(20) DEFAULT 'admin'
);

INSERT INTO usuarios (usuario, password, rol) VALUES 
('admin', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin');

INSERT INTO alumnos (dni, ape, nom, grado, sec) VALUES 
('12345678', 'García López', 'Juan Carlos', '3°', 'B'),
('87654321', 'Pérez Torres', 'María Elena', '4°', 'B'),
('11223344', 'Rodríguez Prado', 'Luis Miguel', '1°', 'C'),
('55667788', 'Mamani Quispe', 'Ana Patricia', '2°', 'A'),
('99887766', 'Flores Ramos', 'Pedro Antonio', '2°', 'C'),
('44556677', 'Torres Huanca', 'Sofía Valentina', '5°', 'A'),
('33445566', 'Vargas Ccama', 'Diego Fabricio', '3°', 'D'),
('22334455', 'Huanca Condori', 'Rosa Mery', '4°', 'A'),
('66778899', 'Quispe Lazo', 'Carlos Alberto', '5°', 'B'),
('00112233', 'Lazo Paredes', 'Valeria Milagros', '1°', 'A');