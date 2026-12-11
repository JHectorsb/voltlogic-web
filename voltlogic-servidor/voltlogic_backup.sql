--
-- PostgreSQL database dump
--

\restrict hfbO7Dl9xaNpC2C2p3xdEba9r8UfdVKlTnndPmBLwnvjTZfy5HNm5gblWBBHJ6P

-- Dumped from database version 18.7 (Ubuntu 18.7-0ubuntu0.26.04.1)
-- Dumped by pg_dump version 18.7 (Ubuntu 18.7-0ubuntu0.26.04.1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: caracteristicas_producto; Type: TABLE; Schema: public; Owner: voltlogic_app
--

CREATE TABLE public.caracteristicas_producto (
    id integer NOT NULL,
    producto_id integer NOT NULL,
    descripcion text NOT NULL
);


ALTER TABLE public.caracteristicas_producto OWNER TO voltlogic_app;

--
-- Name: caracteristicas_producto_id_seq; Type: SEQUENCE; Schema: public; Owner: voltlogic_app
--

CREATE SEQUENCE public.caracteristicas_producto_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.caracteristicas_producto_id_seq OWNER TO voltlogic_app;

--
-- Name: caracteristicas_producto_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: voltlogic_app
--

ALTER SEQUENCE public.caracteristicas_producto_id_seq OWNED BY public.caracteristicas_producto.id;


--
-- Name: productos; Type: TABLE; Schema: public; Owner: voltlogic_app
--

CREATE TABLE public.productos (
    id integer NOT NULL,
    slug character varying(100) NOT NULL,
    nombre character varying(180) NOT NULL,
    descripcion text NOT NULL,
    categoria character varying(120) NOT NULL,
    precio numeric(12,2),
    precio_nota text,
    icono character varying(50),
    activo boolean DEFAULT true,
    fecha_creacion timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.productos OWNER TO voltlogic_app;

--
-- Name: productos_id_seq; Type: SEQUENCE; Schema: public; Owner: voltlogic_app
--

CREATE SEQUENCE public.productos_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.productos_id_seq OWNER TO voltlogic_app;

--
-- Name: productos_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: voltlogic_app
--

ALTER SEQUENCE public.productos_id_seq OWNED BY public.productos.id;


--
-- Name: solicitudes; Type: TABLE; Schema: public; Owner: voltlogic_app
--

CREATE TABLE public.solicitudes (
    id integer NOT NULL,
    usuario_id integer,
    producto_id integer,
    nombre character varying(120) NOT NULL,
    correo character varying(180) NOT NULL,
    mensaje text NOT NULL,
    estado character varying(30) DEFAULT 'pendiente'::character varying NOT NULL,
    fecha timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT solicitudes_estado_check CHECK (((estado)::text = ANY ((ARRAY['pendiente'::character varying, 'en_revision'::character varying, 'atendida'::character varying, 'cancelada'::character varying])::text[])))
);


ALTER TABLE public.solicitudes OWNER TO voltlogic_app;

--
-- Name: solicitudes_id_seq; Type: SEQUENCE; Schema: public; Owner: voltlogic_app
--

CREATE SEQUENCE public.solicitudes_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.solicitudes_id_seq OWNER TO voltlogic_app;

--
-- Name: solicitudes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: voltlogic_app
--

ALTER SEQUENCE public.solicitudes_id_seq OWNED BY public.solicitudes.id;


--
-- Name: usuarios; Type: TABLE; Schema: public; Owner: voltlogic_app
--

CREATE TABLE public.usuarios (
    id integer NOT NULL,
    nombre character varying(120) NOT NULL,
    correo character varying(180) NOT NULL,
    password_hash text NOT NULL,
    rol character varying(20) DEFAULT 'cliente'::character varying NOT NULL,
    fecha_registro timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT usuarios_rol_check CHECK (((rol)::text = ANY ((ARRAY['admin'::character varying, 'cliente'::character varying])::text[])))
);


ALTER TABLE public.usuarios OWNER TO voltlogic_app;

--
-- Name: usuarios_id_seq; Type: SEQUENCE; Schema: public; Owner: voltlogic_app
--

CREATE SEQUENCE public.usuarios_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.usuarios_id_seq OWNER TO voltlogic_app;

--
-- Name: usuarios_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: voltlogic_app
--

ALTER SEQUENCE public.usuarios_id_seq OWNED BY public.usuarios.id;


--
-- Name: caracteristicas_producto id; Type: DEFAULT; Schema: public; Owner: voltlogic_app
--

ALTER TABLE ONLY public.caracteristicas_producto ALTER COLUMN id SET DEFAULT nextval('public.caracteristicas_producto_id_seq'::regclass);


--
-- Name: productos id; Type: DEFAULT; Schema: public; Owner: voltlogic_app
--

ALTER TABLE ONLY public.productos ALTER COLUMN id SET DEFAULT nextval('public.productos_id_seq'::regclass);


--
-- Name: solicitudes id; Type: DEFAULT; Schema: public; Owner: voltlogic_app
--

ALTER TABLE ONLY public.solicitudes ALTER COLUMN id SET DEFAULT nextval('public.solicitudes_id_seq'::regclass);


--
-- Name: usuarios id; Type: DEFAULT; Schema: public; Owner: voltlogic_app
--

ALTER TABLE ONLY public.usuarios ALTER COLUMN id SET DEFAULT nextval('public.usuarios_id_seq'::regclass);


--
-- Data for Name: caracteristicas_producto; Type: TABLE DATA; Schema: public; Owner: voltlogic_app
--

COPY public.caracteristicas_producto (id, producto_id, descripcion) FROM stdin;
1	1	Análisis de flujo de potencia
2	1	Evaluación de variables eléctricas
3	1	Entrega de resultados del estudio
4	2	Diseño electrónico
5	2	Etapa de amplificación LM386
6	2	Producto de ingeniería electrónica
7	3	Desarrollo de interfaz web
8	3	Diseño e integración de base de datos
9	3	Solución adaptable a cada proyecto
10	4	Recursos según las necesidades del proyecto
11	4	Alojamiento de aplicaciones
12	4	Atención mediante solicitud de cotización
\.


--
-- Data for Name: productos; Type: TABLE DATA; Schema: public; Owner: voltlogic_app
--

COPY public.productos (id, slug, nombre, descripcion, categoria, precio, precio_nota, icono, activo, fecha_creacion) FROM stdin;
1	flujo-potencia	Estudio de flujo de potencia	Análisis de sistemas eléctricos para evaluar el comportamiento de la red y sus condiciones de operación.	Ingeniería eléctrica	15000.00	Precio de referencia del presupuesto	activity	t	2026-12-11 03:22:35.368297
2	amplificador-lm386	Amplificador de audio LM386	Solución de amplificación de audio basada en el circuito integrado LM386.	Ingeniería electrónica	2500.00	Precio de referencia del presupuesto	volume	t	2026-12-11 03:22:35.368297
3	plataformas-web	Plataformas web y bases de datos	Desarrollo de plataformas web acompañadas de una base de datos para organizar y consultar información.	Ingeniería en computación	15000.00	Precio de referencia del presupuesto	database	t	2026-12-11 03:22:35.368297
4	renta-servidores	Renta de servidores	Servicio de alojamiento e infraestructura para proyectos, aplicaciones y plataformas.	Infraestructura y servicios	\N	Planes y disponibilidad por definir	server	f	2026-12-11 03:22:35.368297
\.


--
-- Data for Name: solicitudes; Type: TABLE DATA; Schema: public; Owner: voltlogic_app
--

COPY public.solicitudes (id, usuario_id, producto_id, nombre, correo, mensaje, estado, fecha) FROM stdin;
1	2	2	Jose Hector	1@prueba.com	para tener mejor sonido	pendiente	2026-12-11 04:04:11.594073
\.


--
-- Data for Name: usuarios; Type: TABLE DATA; Schema: public; Owner: voltlogic_app
--

COPY public.usuarios (id, nombre, correo, password_hash, rol, fecha_registro) FROM stdin;
1	Cliente Prueba	cliente@prueba.com	$2b$10$RCCosUwrLwr1NX09wLbAqOcxQB/vRSFpdfT.iz3S0HJLktfZdtJgq	cliente	2026-12-11 03:35:48.549568
2	Jose Hector	1@prueba.com	$2b$10$YLXhM6lmxNteB9eHGHUWLO5sdOY4mL/sFn1M5t2xgo5fj2VUwX6yC	cliente	2026-12-11 03:53:04.648577
3	Hector Administrador	admin@voltlogic.com	$2b$10$DEz4pnYMVNv2fEPOk.FoEOgiiY9ohLkv49fhNQwKeHLNUhdOJEXxW	admin	2026-12-11 04:19:27.180653
\.


--
-- Name: caracteristicas_producto_id_seq; Type: SEQUENCE SET; Schema: public; Owner: voltlogic_app
--

SELECT pg_catalog.setval('public.caracteristicas_producto_id_seq', 12, true);


--
-- Name: productos_id_seq; Type: SEQUENCE SET; Schema: public; Owner: voltlogic_app
--

SELECT pg_catalog.setval('public.productos_id_seq', 4, true);


--
-- Name: solicitudes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: voltlogic_app
--

SELECT pg_catalog.setval('public.solicitudes_id_seq', 1, true);


--
-- Name: usuarios_id_seq; Type: SEQUENCE SET; Schema: public; Owner: voltlogic_app
--

SELECT pg_catalog.setval('public.usuarios_id_seq', 3, true);


--
-- Name: caracteristicas_producto caracteristicas_producto_pkey; Type: CONSTRAINT; Schema: public; Owner: voltlogic_app
--

ALTER TABLE ONLY public.caracteristicas_producto
    ADD CONSTRAINT caracteristicas_producto_pkey PRIMARY KEY (id);


--
-- Name: productos productos_pkey; Type: CONSTRAINT; Schema: public; Owner: voltlogic_app
--

ALTER TABLE ONLY public.productos
    ADD CONSTRAINT productos_pkey PRIMARY KEY (id);


--
-- Name: productos productos_slug_key; Type: CONSTRAINT; Schema: public; Owner: voltlogic_app
--

ALTER TABLE ONLY public.productos
    ADD CONSTRAINT productos_slug_key UNIQUE (slug);


--
-- Name: solicitudes solicitudes_pkey; Type: CONSTRAINT; Schema: public; Owner: voltlogic_app
--

ALTER TABLE ONLY public.solicitudes
    ADD CONSTRAINT solicitudes_pkey PRIMARY KEY (id);


--
-- Name: usuarios usuarios_correo_key; Type: CONSTRAINT; Schema: public; Owner: voltlogic_app
--

ALTER TABLE ONLY public.usuarios
    ADD CONSTRAINT usuarios_correo_key UNIQUE (correo);


--
-- Name: usuarios usuarios_pkey; Type: CONSTRAINT; Schema: public; Owner: voltlogic_app
--

ALTER TABLE ONLY public.usuarios
    ADD CONSTRAINT usuarios_pkey PRIMARY KEY (id);


--
-- Name: idx_solicitudes_producto; Type: INDEX; Schema: public; Owner: voltlogic_app
--

CREATE INDEX idx_solicitudes_producto ON public.solicitudes USING btree (producto_id);


--
-- Name: idx_solicitudes_usuario; Type: INDEX; Schema: public; Owner: voltlogic_app
--

CREATE INDEX idx_solicitudes_usuario ON public.solicitudes USING btree (usuario_id);


--
-- Name: caracteristicas_producto caracteristicas_producto_producto_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: voltlogic_app
--

ALTER TABLE ONLY public.caracteristicas_producto
    ADD CONSTRAINT caracteristicas_producto_producto_id_fkey FOREIGN KEY (producto_id) REFERENCES public.productos(id) ON DELETE CASCADE;


--
-- Name: solicitudes solicitudes_producto_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: voltlogic_app
--

ALTER TABLE ONLY public.solicitudes
    ADD CONSTRAINT solicitudes_producto_id_fkey FOREIGN KEY (producto_id) REFERENCES public.productos(id) ON DELETE SET NULL;


--
-- Name: solicitudes solicitudes_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: voltlogic_app
--

ALTER TABLE ONLY public.solicitudes
    ADD CONSTRAINT solicitudes_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id) ON DELETE SET NULL;


--
-- PostgreSQL database dump complete
--

\unrestrict hfbO7Dl9xaNpC2C2p3xdEba9r8UfdVKlTnndPmBLwnvjTZfy5HNm5gblWBBHJ6P

