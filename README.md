# PermisosApp — Sistema de Gestión de Permisos

Sistema web para gestionar permisos de salida de alumnos en una institución educativa.

## Cómo usar

1. Abre el archivo `index.html` en cualquier navegador moderno (Chrome, Edge, Firefox).
2. Ingresa la contraseña: **admin123**
3. ¡Listo! Ya puedes usar el sistema.

> No necesita servidor ni instalación. Funciona directamente desde el archivo.

---

## Estructura del proyecto

```
permisos-app/
├── index.html          ← Página principal (abre este)
├── css/
│   └── styles.css      ← Estilos de la interfaz
├── js/
│   ├── data.js         ← Datos: alumnos y permisos de ejemplo
│   └── app.js          ← Lógica principal de la aplicación
└── README.md           ← Este archivo
```

---

## Módulos del sistema

| Pantalla | Descripción |
|---|---|
| **Login** | Acceso con contraseña |
| **Dashboard** | Estadísticas generales + permisos recientes |
| **Permisos de Hoy** | Lista de permisos del día actual |
| **Nuevo Permiso** | Formulario para registrar un permiso |
| **Todos los Permisos** | Historial completo con filtro por estado |
| **Detalle** | Vista completa de cada permiso |

---

## Personalización

### Cambiar contraseña
En el archivo `js/data.js`, línea 6:
```js
const PASSWORD = 'admin123';  // ← Cambia aquí
```

### Agregar alumnos
En el archivo `js/data.js`, en el arreglo `alumnos`, agrega una nueva línea:
```js
{ dni: '12345678', ape: 'Apellido Apellido', nom: 'Nombre Nombre', grado: '3°', sec: 'B' },
```

### Agregar profesores
En el archivo `index.html`, busca el `<select id="f-pro">` y agrega:
```html
<option>Prof. NuevoProfesor</option>
```

---

## Notas

- Los datos **no se guardan** al cerrar el navegador (son solo de demostración).
- Para persistencia real, conectar a una base de datos (PHP + MySQL, Node.js, etc.).
