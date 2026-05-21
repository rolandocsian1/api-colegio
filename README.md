# API REST - Sistema de Colegio

API REST para gestionar las asignaciones de cursos de un colegio, desarrollada como parte del laboratorio del módulo de Bases de Datos.

## Tecnologías utilizadas

- **Node.js** + **Express** - Backend
- **PostgreSQL** - Base de datos
- **Ubuntu Server 24.04** - Sistema operativo del servidor
- **VirtualBox** - Virtualización

## Estructura de la base de datos

El sistema cuenta con 5 tablas:

- **carrera**: catálogo de carreras académicas
- **curso**: cursos asociados a carreras
- **profesor**: información de los docentes
- **estudiante**: información de los alumnos
- **asignacion**: relación entre estudiante, curso y profesor con su nota

## Instalación

1. Clonar el repositorio:
```bash
git clone https://github.com/tu_usuario/api-colegio.git
cd api-colegio
```

2. Instalar dependencias:
```bash
npm install
```

3. Crear archivo `.env` basado en `.env.example` con tus credenciales.

4. Iniciar la API:
```bash
node index.js
```

La API estará disponible en `http://localhost:3000`

## Endpoints disponibles

### CRUD Carreras
- `GET /api/carreras` - Listar todas
- `GET /api/carreras/:id` - Obtener una
- `POST /api/carreras` - Crear
- `PUT /api/carreras/:id` - Actualizar
- `DELETE /api/carreras/:id` - Eliminar

### CRUD Estudiantes, Cursos, Profesores, Asignaciones
Mismos métodos disponibles para cada tabla.

### Consultas especiales
- `GET /api/consultas/promedios-curso` - Promedio de notas por curso
- `GET /api/consultas/top-estudiantes` - Top 3 mejores estudiantes
- `GET /api/consultas/estudiantes-riesgo` - Estudiantes con nota < 80
- `GET /api/consultas/resumen-carreras` - Estadísticas por carrera
- Y más...

## Autores

- Integrante 1
- Integrante 2
- Integrante 3
- Integrante 4
- Integrante 5

## Universidad

Universidad Mariano Gálvez - 2026
