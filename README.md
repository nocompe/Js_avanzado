# 📋 TaskMaster - Sistema de Gestión de Tareas Universitarias

Sistema avanzado de gestión de tareas y horarios académicos diseñado para estudiantes, con interfaz moderna, sistema multiventana flotante, calculadora de notas, análisis de productividad y temporizador Pomodoro integrado.

![React](https://img.shields.io/badge/React-18.3.1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-blue)
![Vite](https://img.shields.io/badge/Vite-5.4.2-646CFF)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.1-38B2AC)

---

## ✨ Características Principales

- 🔐 **Sistema de autenticación** completo (Login/Registro)
- 📊 **Dashboard interactivo** con estadísticas en tiempo real
- ✅ **Gestión completa de tareas** (Crear, Editar, Eliminar, Completar)
- 📅 **Gestión de horarios** con vista semanal tipo calendario
- 🎓 **Calculadora de notas** con porcentajes y promedios
- 🎯 **Filtros avanzados** por prioridad, estado y búsqueda
- 🖱️ **Drag & Drop** para reordenar tareas
- 🪟 **Sistema multiventana flotante** (4 ventanas independientes)
  - 🧮 Calculadora funcional
  - 💬 Chat asistente interactivo
  - 📝 Sistema de notas Post-it
  - ⏱️ Temporizador Pomodoro (25/5/15 min)
- 📅 **Vista de calendario** mensual
- 📈 **Estadísticas y analytics** con gráficos interactivos
- 🌓 **Modo oscuro/claro** con persistencia
- 📱 **Diseño 100% responsive**

---

## 🚀 Tecnologías Utilizadas

### Core
- **React 18.3.1** - Framework de interfaz de usuario
- **TypeScript 5.5.3** - Tipado estático para mejor calidad de código
- **Vite 5.4.2** - Build tool y dev server ultrarrápido

### UI y Estilos
- **Tailwind CSS 3.4.1** - Framework CSS utility-first
- **Lucide React 0.344.0** - Iconos modernos y profesionales
- **React Hot Toast 2.4.1** - Sistema de notificaciones

### Funcionalidad
- **@dnd-kit/core & sortable** - Sistema de drag and drop
- **Recharts 2.12.0** - Gráficos y visualizaciones
- **Axios 1.6.7** - Cliente HTTP
- **JSON Server 1.0.0** - Mock API REST

---

## 📦 Instalación

### Prerrequisitos

- **Node.js** versión 18 o superior
- **npm** o **yarn**

### Pasos de instalación

1. **Navegar al directorio del proyecto:**
```bash
cd proyectito
```

2. **Instalar todas las dependencias:**
```bash
npm install
```

3. **Verificar que `db.json` exista** en la raíz del proyecto (ya incluido)

---

## 🎮 Cómo Ejecutar el Programa

### Paso 1: Iniciar el servidor backend (JSON Server)

Abre una terminal y ejecuta:

```bash
npm run server
```

Deberías ver:
```
JSON Server started on PORT :3001
Resources: http://localhost:3001/users
           http://localhost:3001/tasks
           http://localhost:3001/horarios
           http://localhost:3001/gradeSubjects
```

> ⚠️ **Importante:** Mantén esta terminal abierta mientras uses la aplicación.

### Paso 2: Iniciar la aplicación frontend

Abre **otra terminal** (sin cerrar la anterior) y ejecuta:

```bash
npm run dev
```

Deberías ver:
```
  VITE v5.4.2  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Paso 3: Abrir en el navegador

Ve a **http://localhost:5173/** en tu navegador.

---

## 🔐 Credenciales de Acceso

### Usuario Demo (pre-registrado):
- **Usuario:** `admin`
- **Contraseña:** `1234`

### Registrar nuevo usuario:
1. Click en "Registrarse"
2. Completa el formulario
3. La contraseña debe tener mínimo 4 caracteres

---

## 📱 Guía de Uso

### Navegación Principal
El menú superior permite acceder a:
1. **Dashboard** - Vista general con estadísticas
2. **Tareas** - Gestión completa de tareas
3. **Horarios** - Vista semanal de clases
4. **Calendario** - Vista mensual de fechas límite
5. **Estadísticas** - Gráficos y analytics
6. **Notas** - Calculadora de calificaciones

### Crear una Tarea
1. Ve a la vista "Tareas"
2. Click en "Nueva Tarea"
3. Completa el formulario
4. Click en "Crear Tarea"

### Gestionar Horarios
1. Ve a la vista "Horarios"
2. Click en "Nuevo Horario"
3. Selecciona día, hora, curso, profesor
4. Personaliza el color
5. Guarda el horario

### Calcular Notas
1. Ve a la vista "Notas"
2. Crea una materia
3. Agrega evaluaciones con su nota y porcentaje
4. El sistema calcula automáticamente tu promedio

### Ventanas Flotantes
Los botones en la esquina inferior derecha abren:
- 🧮 **Calculadora** - Calculadora básica
- 💬 **Chat** - Asistente interactivo
- 📝 **Notas** - Post-its rápidos
- ⏱️ **Pomodoro** - Temporizador de estudio

---

## 📁 Estructura del Proyecto

```
proyectito/
├── src/
│   ├── components/        # Componentes React (25+)
│   ├── contexts/          # Contextos (Auth, Theme)
│   ├── hooks/             # Custom hooks (8)
│   ├── layouts/           # Layouts de página
│   ├── services/          # Servicios API
│   ├── types/             # Tipos TypeScript (7)
│   └── utils/             # Utilidades
├── db.json                # Base de datos mock
├── package.json           # Dependencias
├── tailwind.config.js     # Configuración Tailwind
├── tsconfig.json          # Configuración TypeScript
└── vite.config.ts         # Configuración Vite
```

---

## 🛠️ Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm install` | Instala todas las dependencias |
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run server` | Inicia JSON Server (backend) |
| `npm run build` | Compila para producción |
| `npm run preview` | Vista previa de producción |

---

## 🎯 Requisitos Cumplidos

| Requisito | Estado | Implementación |
|-----------|--------|----------------|
| Login de acceso | ✅ | LoginPage + AuthContext |
| Menú de opciones | ✅ | Header con 6 vistas |
| Dashboard de bienvenida | ✅ | Dashboard con estadísticas |
| Formularios de dominio | ✅ | TaskForm, HorarioForm, GradesForm |
| Multiventana (mínimo 3) | ✅ | 4 ventanas flotantes |
| Types divididos | ✅ | 7 archivos de tipos |
| Layouts organizados | ✅ | 3 layouts |
| Responsive | ✅ | 100% adaptable |

---

## 👥 Equipo de Desarrollo

- **Desarrollador**: Marco Antonio Gonzales Del Valle Vargas y Jhon Contreras Maytas
- **Curso**: Java Script Avanzado
- **Fecha**: Diciembre 2025

---

## 📄 Licencia

Este proyecto fue desarrollado con fines académicos.
