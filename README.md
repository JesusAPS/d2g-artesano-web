# D2G Artesano Web (V2 Beta) 🌌

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-black?style=for-the-badge&logo=next.js&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)
![UploadThing](https://img.shields.io/badge/UploadThing-EB364B?style=for-the-badge&logo=uploadthing&logoColor=white)
![Status](https://img.shields.io/badge/Status-Beta%20%2F%20MVP-success)

> **"Master the Arts of the Cosmic Universe"**

Plataforma LMS (Learning Management System) moderna y "mística" para la educación espiritual y astrológica. Construida con una arquitectura escalable y una interfaz premium.

## 📋 Tabla de Contenidos

- [✨ Características Principales](#-características-principales)
- [🛠 Stack Tecnológico](#-stack-tecnológico)
- [🏗 Arquitectura del Proyecto](#-arquitectura-del-proyecto)
- [🚀 Instalación y Despliegue](#-instalación-y-despliegue)
- [🔮 Roadmap](#-roadmap)

## ✨ Características Principales

El sistema está completamente operativo con las siguientes funcionalidades:

### 🔐 Autenticación y Usuarios
*   **Smart Registration**: Registro inteligente que calcula automáticamente el **Signo Zodiacal** y valida la edad (+18) basado en la fecha de nacimiento.
*   **Roles Seguros**: Sistema robusto de permisos (Estudiante, Instructor, Admin).
*   **Perfiles Personalizados**: Avatares de usuario y datos biográficos editables.

### 🌌 Experiencia del Estudiante (Cosmic Hub)
*   **Dashboard Personalizado**: Visualización del signo zodiacal con iconografía premium.
*   **Mis Cursos**: Acceso rápido a las inscripciones activas.
*   **Aula Virtual**: Reproductor de lecciones con video, barra lateral de navegación y seguimiento de progreso ("Marcar como visto").

### 👨‍🏫 Modo Instructor (Studio)
*   **Gestión de Cursos**: Creación y edición de cursos con múltiples módulos y lecciones.
*   **Gestión de Contenido (UploadThing)**: Subida real de archivos (Portadas de cursos, Videos de lecciones) a la nube.
*   **Publicación**: Control de estado (Borrador/Publicado) para los cursos.

### 🛡️ Panel de Administración
*   **Gestión de Usuarios**: Tabla centralizada para promover/degradar roles (ej: convertir alumno en profesor).
*   **Control de Ventas**: Aprobación o rechazo manual de órdenes de compra.

### 💳 Sistema de Pagos Híbrido
*   **Pasarela Adaptada a LATAM**: Soporte para reportar pagos manuales (Zinli, Pago Móvil, Binance).
*   **Flujo de Aprobación**: El estudiante reporta -> Admin verifica -> Acceso concedido automáticamente.

## 🛠 Stack Tecnológico

Utilizamos las últimas versiones estables ("Cutting-edge") para garantizar longevidad y rendimiento:

*   **Framework**: Next.js 15+ (App Router).
*   **Lenguaje**: TypeScript 5.
*   **Base de Datos**: PostgreSQL (vía Prisma ORM).
*   **Autenticación**: NextAuth.js v5 (Beta).
*   **Almacenamiento**: UploadThing (S3-compatible).
*   **Estilos**: Tailwind CSS 3.4 + `clsx` + `tailwind-merge`.
*   **Componentes UI**: Radix UI (Base) + Lucide Icons + Sonner (Toasts).

## 🏗 Arquitectura del Proyecto

El código sigue una **Arquitectura Basada en Features** (`Feature-Based Architecture`), organizando los archivos por dominio de negocio en lugar de tipo técnico.

```bash
src/
├── app/                  # Rutas (Pages/Layouts) agrupadas por funcionalidad
│   ├── (auth)/           # Login, Register
│   ├── (dashboard)/      # Rutas privadas del estudiante
│   ├── (teacher)/        # Rutas del instructor
│   └── (marketing)/      # Landing page pública
│
├── features/             # 🧠 Lógica de Negocio (El corazón de la app)
│   ├── auth/             # Servicios de autenticación
│   ├── courses/          # Lógica de consumo de cursos
│   ├── teacher/          # Lógica de gestión/creación
│   ├── checkout/         # Pagos y órdenes
│   └── users/            # Perfil y configuración
│
└── shared/               # Componentes y utilidades reutilizables
    ├── ui/               # Button, Car, FileUpload, etc.
    └── lib/              # Prisma, UploadThing, Utils
```

## 🚀 Instalación y Despliegue

### Requisitos Previos
*   Node.js 18+
*   Base de datos PostgreSQL (Local o Neon/Supabase)
*   Cuenta en UploadThing (para subida de archivos)

### Pasos
1.  **Clonar el repositorio**:
    ```bash
    git clone <repo-url>
    cd d2g-artesano-v2
    npm install
    ```

2.  **Configurar Variables de Entorno (.env)**:
    ```env
    DATABASE_URL="postgresql://..."
    AUTH_SECRET="tu_secreto_super_seguro"
    UPLOADTHING_SECRET="sk_live_..."
    UPLOADTHING_APP_ID="app_id..."
    ```

3.  **Configurar Base de Datos**:
    ```bash
    npx prisma generate
    npx prisma db push
    npm run db:seed  # Crea usuario Admin y Signos Zodiacales
    ```

4.  **Iniciar Servidor**:
    ```bash
    npm run dev
    ```

## 🔮 Roadmap

Próximos pasos para la versión 3.0:

- [ ] **Email Marketing**: Envío de correos de bienvenida (Resend).
- [ ] **Certificados PDF**: Generación automática al completar curso.
- [ ] **Comentarios**: Interacción en las lecciones.
- [ ] **Pagos Automáticos**: Integración total con MercadoPago API.

---
Desarrollado con ❤️ mucha cafeína ☕✨ y uno que otro shot de Whisky 🍸
