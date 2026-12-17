# English LMS – Plataforma de aprendizaje de inglés

## Descripción

English LMS es una aplicación web full stack diseñada para facilitar el aprendizaje del inglés mediante cursos estructurados en lecciones y ejercicios interactivos.

La plataforma permite a los estudiantes explorar el catálogo de cursos, consultar su contenido, realizar ejercicios y dar seguimiento a su progreso. Cada usuario cuenta con una cuenta personal y sus avances se almacenan de forma independiente.

Este proyecto fue desarrollado como proyecto final del programa de Desarrollo Web Full Stack de TripleTen.

## Funcionalidades principales

### Acceso público
- Página de inicio con información de la plataforma.
- Catálogo de cursos.
- Vista detallada de cada curso.
- Página informativa sobre el proyecto.
- Consulta de vocabulario en inglés mediante Free Dictionary API.

### Registro y autenticación
- Creación de cuentas de usuario.
- Inicio y cierre de sesión.
- Autenticación mediante JSON Web Tokens (JWT).
- Protección de rutas privadas.
- Recuperación de sesión al volver a cargar la aplicación.

### Área del estudiante
- Acceso a las lecciones de los cursos.
- Visualización del contenido educativo.
- Ejercicios interactivos de opción múltiple.
- Evaluación automática de las respuestas.
- Visualización de resultados y porcentaje de calificación.
- Registro de intentos y lecciones completadas.
- Consulta del progreso personal.

### Seguridad
- Contraseñas protegidas mediante hash con bcrypt.
- Validación de datos en el servidor.
- Rutas privadas protegidas mediante JWT.
- Separación del progreso de cada usuario.
- Las respuestas correctas de los ejercicios no se exponen al cliente.
- Manejo centralizado de errores y limitación de intentos de autenticación.

## Tecnologías utilizadas

### Frontend
- React
- TypeScript
- Vite
- React Router
- CSS
- Context API para la gestión de autenticación.

### Backend
- Node.js
- Express
- TypeScript
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- Zod
- express-rate-limit

### Servicios externos
- MongoDB Atlas para alojar la base de datos.
- Free Dictionary API para consultar definiciones de palabras en inglés.
- Vercel para el despliegue del frontend y backend.

## Arquitectura del proyecto

El proyecto está organizado en dos aplicaciones principales dentro de un mismo repositorio:

```text
final-project-LMS/
│
├── client/                 # Aplicación frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── contexts/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   └── ...
│   └── package.json
│
├── server/                 # API backend
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── scripts/
│   │   └── ...
│   └── package.json
│
├── package.json            # Comandos generales del proyecto
└── README.md
```

## Instalación y ejecución local

### Requisitos previos

- Node.js
- npm
- Una cuenta de MongoDB Atlas o una instancia local de MongoDB.

### 1. Clonar el repositorio

```bash
git clone https://github.com/uzaicj/final-project-LMS.git
cd final-project-LMS
```

### 2. Instalar las dependencias

Desde la carpeta raíz del proyecto:

```bash
npm install --prefix client
npm install --prefix server
```

### 3. Configurar las variables de entorno

Crear un archivo `.env` dentro de la carpeta `server/`:

```env
PORT=3001
NODE_ENV=development
MONGODB_URI=tu_uri_de_mongodb
JWT_SECRET=tu_secreto_jwt
CLIENT_URL=http://localhost:5173
```

Crear un archivo `.env` dentro de `client/`:

```env
VITE_API_URL=http://localhost:3001
```

Sustituye los valores de ejemplo por tus propias credenciales y direcciones.

**Importante:** los archivos `.env` contienen información privada y no deben subirse al repositorio.

### 4. Ejecutar el backend

Desde la raíz del proyecto:

```bash
npm run dev:server
```

El servidor estará disponible en:

```text
http://localhost:3001
```

Para comprobar que funciona, visita:

```text
http://localhost:3001/health
```

### 5. Ejecutar el frontend

En otra terminal, desde la raíz:

```bash
npm run dev:client
```

Vite iniciará la aplicación y mostrará la dirección local, normalmente:

```text
http://localhost:5173
```

### 6. Cargar los datos iniciales

Desde la carpeta `server/`, ejecuta:

```bash
npm run seed
```

Este comando carga los cursos, las lecciones y los ejercicios iniciales en la base de datos configurada.

## Scripts disponibles

Desde la raíz del proyecto:

| Comando | Descripción |
|---|---|
| `npm run dev:client` | Inicia el frontend. |
| `npm run dev:server` | Inicia el backend. |
| `npm run build:client` | Construye el frontend. |
| `npm run build:server` | Compila el backend. |
| `npm run build` | Construye ambas aplicaciones. |
| `npm run lint:client` | Ejecuta ESLint en el frontend. |
| `npm run lint:server` | Ejecuta ESLint en el backend. |
| `npm run lint` | Ejecuta ESLint en ambas aplicaciones. |
| `npm start` | Inicia el servidor mediante el script de producción. |

## API y persistencia de datos

El backend proporciona una API REST para gestionar la autenticación, los cursos, las lecciones y el progreso de los estudiantes.

Entre las operaciones principales se encuentran:

- Registro e inicio de sesión.
- Consulta del perfil del usuario autenticado.
- Consulta de cursos y lecciones.
- Consulta y creación del progreso del estudiante.
- Registro de intentos de ejercicios.
- Eliminación del registro de progreso del usuario autenticado.

La información se almacena en MongoDB mediante Mongoose.

El modelo de progreso está asociado a un usuario, de modo que cada estudiante consulta y modifica únicamente sus propios avances.

## Despliegue

La aplicación se despliega utilizando Vercel y MongoDB Atlas.

**Frontend:**  
[URL pública del frontend – pendiente de despliegue]

**API backend:**  
[URL pública del backend – pendiente de despliegue]

**Base de datos:**  
MongoDB Atlas.

Las direcciones públicas definitivas se agregarán una vez completado y verificado el despliegue.

## Autor

Proyecto desarrollado como parte del programa de Desarrollo Web Full Stack de TripleTen.

