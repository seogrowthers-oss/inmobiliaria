# Proyecto Inmobiliaria - Entorno de Desarrollo Profesional

Este proyecto ha sido configurado siguiendo las mejores prácticas de Ingeniería de Plataformas y Automatización.

## Stack Tecnológico

- **Core**: Next.js 16+ (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **Calidad de Código**: ESLint, Prettier, Husky, lint-staged
- **Arquitectura de Datos**: Prisma ORM
- **Validación**: Zod
- **Infraestructura**: Docker & Docker Compose

## Primeros Pasos

### 1. Clonar el repositorio e instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

Copia el archivo `.env.example` a `.env` y configura tus credenciales.

```bash
cp .env.example .env
```

### 3. Iniciar la base de datos (Docker)

Si tienes Docker instalado:

```bash
docker-compose up -d
```

### 4. Generar el cliente de Prisma

```bash
npx prisma generate
```

### 5. Iniciar el servidor de desarrollo

```bash
npm run dev
```

## Automatización y Herramientas

### Monitoreo de Salud

Puedes ejecutar el bot de salud para verificar los endpoints locales:

```bash
npx tsx scripts/health-check.ts
```

### Hooks de Git

El proyecto utiliza **Husky** para asegurar que no se suba código con errores. Cada commit ejecutará automáticamente:

- `eslint --fix`
- `prettier --write`

## Estructura de Carpetas

- `/src`: Código fuente de la aplicación.
- `/prisma`: Esquemas y migraciones de base de datos.
- `/scripts`: Scripts de automatización y mantenimiento.
- `Dockerfile` & `docker-compose.yml`: Configuración de contenedores.
