# WebStore - E-commerce API

API RESTful para una tienda en línea construida con Node.js, Express y TypeScript.

## Características

- **Autenticación**: JWT con refresh tokens
- **Base de datos**: MySQL con Sequelize ORM
- **Control de acceso**: RBAC (Role-Based Access Control)
- **Validación**: Zod schemas
- **Tests**: 233 pruebas unitarias con Vitest
- **Docker**: Preparado para despliegue

## Tecnologías

- Node.js
- Express.js
- TypeScript
- MySQL
- Sequelize
- Zod
- Vitest
- Docker

## Requisitos

- Node.js 20+
- MySQL
- npm

## Installation

```bash
# Clonar el repositorio
git clone <repo-url>

# Instalar dependencias
npm install
```

## Configuración

1. Crear base de datos MySQL:

```bash
mysql -u root -p
CREATE DATABASE webstore;
```

2. Configurar variables de entorno en `.env`:

```env
PORT=4000
NODE_ENV=development

DB_NAME=webstore
DB_USER=root
DB_PASSWORD=tu_password
DB_HOST=localhost
DB_PORT=3306
DB_DIALECT=mysql

ACCESS_TOKEN_SECRET=tu-secret-key
ACCESS_TOKEN_EXPIRATION=15m
REFRESH_TOKEN_SECRET=tu-refresh-secret
REFRESH_TOKEN_EXPIRATION=7d
```

## Comandos

### Desarrollo

```bash
# Iniciar servidor en modo desarrollo
npm run dev
```

El servidor corre en `http://localhost:4000`

### Base de datos

```bash
# Crear base de datos
npm run db:create

# Ejecutar migraciones
npm run db:migrate

# Ejecutar seeders (datos iniciales)
npm run db:seed

# Revertir migraciones
npx sequelize db:migrate:undo:all --migrations-path=src/migrations
```

### Tests

```bash
# Ejecutar tests
npm test

# Modo watch
npm run test:watch
```

### Build

```bash
# Compilar TypeScript
npm run build

# Iniciar producción
npm start
```

## Estructura del Proyecto

```
src/
├── config/          # Configuración
├── controllers/    # Controladores API
├── data/         # Conexión aBD
├── errors/       # Manejo de errores
├── helpers/      # Funciones utilidad
├── middlewares/  # Middlewares Express
├── migrations/  # Migraciones Sequelize
├── models/       # Modelos Sequelize
├── routes/      # Rutas API
├── schemas/     # Schemas Zod
├── seeders/     # Seeders Sequelize
├── services/    # Lógica de negocio
├── tests/      # Pruebas unitarias
└── utils/      # Utilidades
```

## Endpoints API

### Autenticación

| Método | Ruta | Descripción |
|--------|-----|------------|
| POST | `/auth/login` | Iniciar sesión |
| POST | `/auth/register` | Registrarse |
| POST | `/auth/refresh` | Refresh token |
| POST | `/auth/logout` | Cerrar sesión |

### Usuarios

| Método | Ruta | Descripción |
|--------|-----|------------|
| GET | `/users` | Listar usuarios |
| GET | `/users/:id` | Obtener usuario |
| POST | `/users` | Crear usuario |
| PUT | `/users/:id` | Actualizar usuario |
| DELETE | `/users/:id` | Eliminar usuario |

### Roles

| Método | Ruta | Descripción |
|--------|-----|------------|
| GET | `/roles` | Listar roles |
| GET | `/roles/:id` | Obtener rol |
| POST | `/roles` | Crear rol |
| PUT | `/roles/:id` | Actualizar rol |
| DELETE | `/roles/:id` | Eliminar rol |

### Permisos

| Método | Ruta | Descripción |
|--------|-----|------------|
| GET | `/permissions` | Listar permisos |
| GET | `/permissions/:id` | Obtener permiso |
| POST | `/permissions` | Crear permiso |
| PUT | `/permissions/:id` | Actualizar permiso |
| DELETE | `/permissions/:id` | Eliminar permiso |

### Categorías

| Método | Ruta | Descripción |
|--------|-----|------------|
| GET | `/categories` | Listar categorías |
| GET | `/categories/:id` | Obtener categoría |
| POST | `/categories` | Crear categoría |
| PUT | `/categories/:id` | Actualizar categoría |
| DELETE | `/categories/:id` | Eliminar categoría |

### Customers

| Método | Ruta | Descripción |
|--------|-----|------------|
| GET | `/customers` | Listar clientes |
| GET | `/customers/:id` | Obtener cliente |
| POST | `/customers` | Crear cliente |
| PUT | `/customers/:id` | Actualizar cliente |
| DELETE | `/customers/:id` | Eliminar cliente |

### Pedidos

| Método | Ruta | Descripción |
|--------|-----|------------|
| GET | `/orders` | Listar pedidos |
| GET | `/orders/:id` | Obtener pedido |
| POST | `/orders` | Crear pedido |
| PUT | `/orders/:id` | Actualizar pedido |
| DELETE | `/orders/:id` | Eliminar pedido |

### Carrito

| Método | Ruta | Descripción |
|--------|-----|------------|
| GET | `/cart` | Obtener carrito |
| POST | `/cart/items` | Agregar item |
| PUT | `/cart/items/:id` | Actualizar item |
| DELETE | `/cart/items/:id` | Eliminar item |

### Pagos

| Método | Ruta | Descripción |
|--------|-----|------------|
| GET | `/payments` | Listar pagos |
| GET | `/payments/:id` | Obtener pago |
| POST | `/payments` | Procesar pago |
| PUT | `/payments/:id` | Actualizar pago |

### Health Check

| Método | Ruta | Descripción |
|--------|-----|------------|
| GET | `/health` | Estado del servidor |
| GET | `/ready` | Estado de готовitud |

## Desarrollo futuro

- [ ] Documentación con Swagger
- [ ] Tests de integración
- [ ] Autenticación con Google/Facebook
- [ ] Upload de imágenes
- [ ] Email transactional
- [ ] WebSocket para notificaciones

## Licencia

ISC