# POSNest

Backend API en **NestJS** para un sistema de **punto de venta (POS)**. El objetivo es centralizar catálogo, inventario y operaciones de venta detrás de una API REST clara, escalable y fácil de integrar con terminales, cajas u otros clientes.

## Visión del proyecto

**POSNest** servirá como capa de negocio y persistencia para un POS: gestión de **categorías** y **productos**, y en evolución típica hacia tickets de venta, stock, usuarios/roles y reportes. En esta fase el foco está en la base del dominio (catálogo) y en una arquitectura modular lista para crecer.

## Stack técnico

| Área | Tecnología |
|------|------------|
| Framework | [NestJS](https://nestjs.com/) |
| Lenguaje | TypeScript |
| ORM | [TypeORM](https://typeorm.io/) |
| Base de datos | PostgreSQL |
| Validación | `class-validator` / `class-transformer` |
| Configuración | `@nestjs/config` (variables de entorno) |

## Estructura relevante

- `src/categories` — CRUD y entidad de **categorías**.
- `src/products` — CRUD y entidad de **productos** (relación con categorías).
- `src/config` — configuración de TypeORM y conexión a la base de datos.
- `src/common` — utilidades compartidas (por ejemplo pipes de validación).

## Requisitos

- Node.js (LTS recomendado)
- PostgreSQL accesible desde tu entorno de desarrollo

## Configuración

1. Clona el repositorio e instala dependencias:

   ```bash
   npm install
   ```

2. Crea un archivo `.env` en la raíz (puedes partir de `.env.example`):

   ```env
   DATABASE_HOST=localhost
   DATABASE_PORT=5432
   DATABASE_USER=tu_usuario
   DATABASE_PASS=tu_contraseña
   DATABASE_NAME=posnest
   ```

   Opcional: `PORT=3000` (por defecto la app usa el puerto **3000** si no defines `PORT`).

3. Asegúrate de que la base de datos exista y que las credenciales coincidan con tu instancia de PostgreSQL.

> **Nota:** El proyecto usa `synchronize: true` en TypeORM (útil en desarrollo). Para producción conviene migraciones y `synchronize: false`.

## Ejecución

```bash
# desarrollo (recarga al cambiar archivos)
npm run start:dev

# compilación
npm run build

# producción (tras build)
npm run start:prod
```

La API escucha en `process.env.PORT` o, si no está definido, en el puerto **3000** (`main.ts`).

## Pruebas y calidad

```bash
npm run test        # unitarias
npm run test:e2e    # e2e
npm run lint        # ESLint
```

## Próximos pasos (línea natural del POS)

Ejemplos de módulos que encajan con la visión: **ventas / tickets**, **movimientos de inventario**, **autenticación y autorización**, **clientes** y **reportes**. La base actual (categorías y productos) prepara el modelo de datos para esas extensiones.

## Licencia

Privado / sin licencia pública definida (`UNLICENSED` en `package.json` salvo que indiques otra cosa).
