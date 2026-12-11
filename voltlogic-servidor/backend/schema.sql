
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(120) NOT NULL,
    correo VARCHAR(180) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    rol VARCHAR(20) NOT NULL DEFAULT 'cliente'
        CHECK (rol IN ('admin', 'cliente')),
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE productos (
    id SERIAL PRIMARY KEY,
    slug VARCHAR(100) UNIQUE NOT NULL,
    nombre VARCHAR(180) NOT NULL,
    descripcion TEXT NOT NULL,
    categoria VARCHAR(120) NOT NULL,
    precio NUMERIC(12,2),
    precio_nota TEXT,
    icono VARCHAR(50),
    activo BOOLEAN DEFAULT TRUE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE caracteristicas_producto (
    id SERIAL PRIMARY KEY,
    producto_id INTEGER NOT NULL
        REFERENCES productos(id) ON DELETE CASCADE,
    descripcion TEXT NOT NULL
);

CREATE TABLE solicitudes (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER REFERENCES usuarios(id) ON DELETE SET NULL,
    producto_id INTEGER REFERENCES productos(id) ON DELETE SET NULL,
    nombre VARCHAR(120) NOT NULL,
    correo VARCHAR(180) NOT NULL,
    mensaje TEXT NOT NULL,
    estado VARCHAR(30) NOT NULL DEFAULT 'pendiente'
        CHECK (estado IN ('pendiente', 'en_revision', 'atendida', 'cancelada')),
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_solicitudes_usuario
ON solicitudes(usuario_id);

CREATE INDEX idx_solicitudes_producto
ON solicitudes(producto_id);


INSERT INTO productos
(slug, nombre, descripcion, categoria, precio, precio_nota, icono)
VALUES
(
    'flujo-potencia',
    'Estudio de flujo de potencia',
    'Análisis de sistemas eléctricos para evaluar el comportamiento de la red y sus condiciones de operación.',
    'Ingeniería eléctrica',
    15000,
    'Precio de referencia del presupuesto',
    'activity'
),
(
    'amplificador-lm386',
    'Amplificador de audio LM386',
    'Solución de amplificación de audio basada en el circuito integrado LM386.',
    'Ingeniería electrónica',
    2500,
    'Precio de referencia del presupuesto',
    'volume'
),
(
    'plataformas-web',
    'Plataformas web y bases de datos',
    'Desarrollo de plataformas web acompañadas de una base de datos para organizar y consultar información.',
    'Ingeniería en computación',
    15000,
    'Precio de referencia del presupuesto',
    'database'
),
(
    'renta-servidores',
    'Renta de servidores',
    'Servicio de alojamiento e infraestructura para proyectos, aplicaciones y plataformas.',
    'Infraestructura y servicios',
    NULL,
    'Planes y disponibilidad por definir',
    'server'
);
