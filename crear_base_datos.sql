-- Crear base de datos y tablas según el diagrama enviado
CREATE DATABASE IF NOT EXISTS instituto;

USE instituto;

CREATE TABLE IF NOT EXISTS personas (
    idpersona INT AUTO_INCREMENT PRIMARY KEY,
    apepaterno VARCHAR(100) NOT NULL,
    apematerno VARCHAR(100) NOT NULL,
    nombres VARCHAR(150) NOT NULL,
    tipodoc VARCHAR(20),
    nrodoc VARCHAR(50),
    direccion VARCHAR(200),
    fechanac DATE,
    sexo VARCHAR(20)
);

CREATE TABLE IF NOT EXISTS grupos (
    idgrupo INT AUTO_INCREMENT PRIMARY KEY,
    anio INT,
    grado VARCHAR(50),
    seccion VARCHAR(50),
    vacantes INT
);

CREATE TABLE IF NOT EXISTS matriculas (
    idmatricula INT AUTO_INCREMENT PRIMARY KEY,
    fechamatricula DATE,
    idpersona INT,
    idgrupo INT,
    estado VARCHAR(50),
    CONSTRAINT fk_matriculas_personas FOREIGN KEY (idpersona) REFERENCES personas(idpersona),
    CONSTRAINT fk_matriculas_grupos FOREIGN KEY (idgrupo) REFERENCES grupos(idgrupo)
);

CREATE TABLE IF NOT EXISTS apoderados (
    idapoderado INT AUTO_INCREMENT PRIMARY KEY,
    idmatricula INT,
    idpersona INT,
    parentesco VARCHAR(100),
    CONSTRAINT fk_apoderados_matriculas FOREIGN KEY (idmatricula) REFERENCES matriculas(idmatricula),
    CONSTRAINT fk_apoderados_personas FOREIGN KEY (idpersona) REFERENCES personas(idpersona)
);

CREATE TABLE IF NOT EXISTS alumnos (
    idalumno INT AUTO_INCREMENT PRIMARY KEY,
    idpersona INT NOT NULL,
    idmatricula INT,
    idgrupo INT,
    nivel VARCHAR(100),
    estado VARCHAR(50) DEFAULT 'activo',
    CONSTRAINT fk_alumnos_personas FOREIGN KEY (idpersona) REFERENCES personas(idpersona),
    CONSTRAINT fk_alumnos_matriculas FOREIGN KEY (idmatricula) REFERENCES matriculas(idmatricula),
    CONSTRAINT fk_alumnos_grupos FOREIGN KEY (idgrupo) REFERENCES grupos(idgrupo)
);

CREATE TABLE IF NOT EXISTS roles (
    idrol INT AUTO_INCREMENT PRIMARY KEY,
    nombrerol VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS usuarios (
    idusuario INT AUTO_INCREMENT PRIMARY KEY,
    idpersona INT,
    username VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL,
    idrol INT,
    CONSTRAINT fk_usuarios_personas FOREIGN KEY (idpersona) REFERENCES personas(idpersona),
    CONSTRAINT fk_usuarios_roles FOREIGN KEY (idrol) REFERENCES roles(idrol)
);

CREATE TABLE IF NOT EXISTS motivospermiso (
    idmotivo INT AUTO_INCREMENT PRIMARY KEY,
    motivo VARCHAR(200) NOT NULL
);

CREATE TABLE IF NOT EXISTS permisos (
    idpermiso INT AUTO_INCREMENT PRIMARY KEY,
    idalumno INT,
    idmatricula INT,
    idmotivo INT,
    motivo VARCHAR(200),
    descripcion TEXT,
    fechahorasalida DATETIME,
    fechahoraretorno DATETIME,
    idautorizapermiso INT,
    idapoderadopermiso INT,
    estado VARCHAR(50) DEFAULT 'pendiente',
    CONSTRAINT fk_permisos_alumnos FOREIGN KEY (idalumno) REFERENCES alumnos(idalumno),
    CONSTRAINT fk_permisos_matriculas FOREIGN KEY (idmatricula) REFERENCES matriculas(idmatricula),
    CONSTRAINT fk_permisos_motivos FOREIGN KEY (idmotivo) REFERENCES motivospermiso(idmotivo),
    CONSTRAINT fk_permisos_autorizador FOREIGN KEY (idautorizapermiso) REFERENCES usuarios(idusuario),
    CONSTRAINT fk_permisos_apoderado FOREIGN KEY (idapoderadopermiso) REFERENCES apoderados(idapoderado)
);

CREATE TABLE IF NOT EXISTS profesores (
    id_profesor INT AUTO_INCREMENT PRIMARY KEY,
    nombres VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    especialidad VARCHAR(100),
    telefono VARCHAR(20),
    email VARCHAR(150),
    fecha_ingreso DATE,
    estado VARCHAR(50) DEFAULT 'activo'
);
