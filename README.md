# English Learning Management System (LMS)

## Descripción del proyecto

English LMS es una plataforma web de aprendizaje de inglés diseñada para que los estudiantes puedan acceder a cursos, estudiar lecciones, practicar vocabulario y resolver ejercicios interactivos.

El proyecto busca ofrecer un entorno de aprendizaje sencillo y accesible, en el que los estudiantes puedan consultar su progreso y dar seguimiento a las lecciones completadas.

Esta aplicación se desarrolla como proyecto final del programa Full Stack Developer de TripleTen.

## Objetivo

Desarrollar una aplicación web Full Stack que permita gestionar una experiencia básica de aprendizaje de inglés mediante cursos, lecciones, ejercicios y seguimiento del progreso individual de cada estudiante.

## Funcionalidades principales del MVP

- **Registro e inicio de sesión:** creación de cuentas y autenticación de estudiantes.
- **Catálogo de cursos:** consulta pública de los cursos disponibles.
- **Detalle de cursos:** descripción, nivel, objetivos y lista de lecciones.
- **Lecciones:** acceso a contenido educativo estructurado para estudiantes autenticados.
- **Vocabulario:** consulta de definiciones, pronunciación, ejemplos y audio cuando esté disponible.
- **Ejercicios interactivos:** resolución de preguntas de opción múltiple y consulta de resultados.
- **Seguimiento del progreso:** registro de lecciones completadas y resultados de ejercicios.
- **Perfil del estudiante:** consulta de la información personal de la cuenta.
- **Diseño responsive:** adaptación de la interfaz a diferentes tamaños de pantalla.
- **Sobre el autor:** página informativa acerca del desarrollador.

## Tecnologías

### Frontend
- React
- TypeScript
- Vite
- React Router

### Backend
- Node.js
- Express
- TypeScript

### Base de datos
- MongoDB
- Mongoose

### Autenticación y seguridad
- JSON Web Tokens (JWT)
- bcrypt
- Validación de datos en tiempo de ejecución

### API externa
- [Free Dictionary API](https://api.dictionaryapi.dev/)

### Herramientas de desarrollo
- Git
- GitHub
- npm

## Estructura del proyecto

El repositorio está organizado en dos aplicaciones principales:

```text
final-project-LMS/
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── contexts/
│       ├── hooks/
│       ├── services/
│       └── types/
│
├── server/
│   └── src/
│       ├── controllers/
│       ├── models/
│       ├── routes/
│       ├── middlewares/
│       └── services/
│
├── README.md
├── CONTRIBUTING.md
└── .gitignore
```

### Frontend (`client/`)

Contiene la aplicación React, las páginas, los componentes reutilizables, los contextos, los hooks, los servicios y los tipos utilizados en la interfaz.

### Backend (`server/`)

Contiene el servidor Express, los modelos de datos, las rutas, los controladores, los middlewares y los servicios encargados de la lógica de negocio.

## Roles de usuario

La aplicación contempla dos tipos de acceso:

- **Visitante:** puede consultar la página principal, el catálogo de cursos, los detalles de los cursos y la información del autor. También puede registrarse e iniciar sesión.
- **Estudiante:** además de las funcionalidades públicas, puede acceder a las lecciones, realizar ejercicios, consultar vocabulario y revisar su progreso y perfil personal.

## Estado del proyecto

El proyecto se encuentra en fase de desarrollo como parte del proyecto final Full Stack de TripleTen.

Las funcionalidades, tecnologías y estructura descritas corresponden al alcance planificado del MVP y podrán actualizarse conforme avance la implementación.

## Autor

Proyecto desarrollado como parte del programa Full Stack Developer de TripleTen.