# Tema Grupo 6

> Catálogo de Servicios para Empresas de Eventos

Una aplicación web que permite a pequeñas empresas de eventos registrar y mostrar sus servicios, como salones, mantelería, música, animación, decoración, etc. Los usuarios pueden explorar el catálogo, seleccionar los servicios que desean para su evento, obtener un presupuesto referencial y realizar un pedido directamente a la empresa.

## Integrantes del grupo

- Jhordyn Marco Cordova Rivera
- Charlie Jose Lanche Jimenez
- Miguel Moises Moreira Moran
- Abel Daniel Moreira Moreno
- Abrahan Emanuel Rivera Choez


## Estructura del Proyecto

```text
DAWproyecto/
│
├── index.html                  # Página principal
├── README.md                   # Documentación del proyecto
│
├── css/
│   └── styles.css               # Estilos globales del sitio
│   ├── index.css                # Estilo para el index.html
│   ├── nosotros.css             # Estilo para el nosotros.html
│   ├── servicios.css            # Estilo para el servicios.html
│   ├── galeria.css              # Estilo para el galeria.html
│   ├── cotizador.css            # Estilo para el cotizador.html
│   ├── contacto.css             # Estilo para el contacto.html
├── js/
│   ├── # Parte 1: Interactividad
│   ├── nosotros.js             # Acordeón informativo
│   ├── servicios.js            # Filtros del catálogo
│   ├── galeria.js              # Visor y carrusel de fotos
│   ├── cotizador.js            # Cálculo de presupuestos
│   ├── contacto.js             # Preguntas frecuentes
│   │
│   ├── # Parte 2: CRUD y validaciones
│   ├── crud-servicios.js       # Gestión de servicios
│   ├── crud-clientes.js        # Gestión de clientes
│   ├── crud-pedidos.js         # Gestión de pedidos
│   ├── crud-reservas.js        # Gestión de reservas
│   └── crud-personal.js        # Gestión de personal
│
├── pages/
│   ├── # Parte 1: Páginas informativas
│   ├── nosotros.html           # Presentación institucional
│   ├── servicios.html          # Catálogo de servicios
│   ├── galeria.html            # Galería de eventos
│   ├── cotizador.html          # Cotizador interactivo
│   ├── contacto.html           # Contacto y preguntas frecuentes
│   │
│   ├── # Parte 2: Módulos CRUD
│   ├── crud-servicios.html     # Administración de servicios
│   ├── crud-clientes.html      # Administración de clientes
│   ├── crud-pedidos.html       # Gestión de pedidos
│   ├── crud-reservas.html      # Gestión de reservas
│   └── crud-personal.html      # Gestión de personal
│
└── assets/
    └── img/                    # Imágenes e iconos
```

## Distribución de Trabajo

> Cada integrante debe registrar aquí la página estática y el módulo CRUD que desarrollará:

| Integrante | Parte 1: Página Estática + JS | Parte 2: Módulo CRUD |
|---|---|---|
| Cordova Jhordyn | `nosotros.html` + `nosotros.js` (Presentación institucional) | `crud-servicios.html` + `crud-servicios.js` (Gestión de servicios) |
| Lanche Jiminez | `servicios.html` + `servicios.js` (Filtros del catálogo) | `crud-clientes.html` + `crud-clientes.js` (Gestión de clientes) |
| Moreira Miguel | `galeria.html` + `galeria.js` (Visor y carrusel de fotos) | `crud-pedidos.html` + `crud-pedidos.js` (Gestión de pedidos) |
| Moreira Abel | `cotizador.html` + `cotizador.js` (Cálculo de presupuestos) | `crud-reservas.html` + `crud-reservas.js` (Gestión de reservas) |
| Rivera Abraham | `contacto.html` + `contacto.js` (Preguntas frecuentes) | `crud-personal.html` + `crud-personal.js` (Gestión de personal) |

## Enlaces Rápidos (desde cualquier archivo en `pages/`)

- **Volver al Inicio:** `<a href="../index.html">Inicio</a>`
- **Hoja de estilos externa:** `<link rel="stylesheet" href="../css/styles.css">`
- **Script individual:** `<script src="../js/mi-script.js"></script>`
- **Imágenes:** `<img src="../assets/img/foto.jpg" alt="Descripción">`


## Checklist

### Parte 1: Página Estática
- [ ] `<meta name="author" content="Nombre Completo">` en el `<head>`.
- [ ] 3 tipos de estilos: Hoja externa (`styles.css`), bloque `<style>` interno y atributo `style=""` en línea.
- [ ] Maquetación con Flexbox o Grid (prohibido maquetar con `<table>`).
- [ ] Al menos una función interactiva con JavaScript (DOM y eventos).

### Parte 2: CRUD Simulado
- [ ] Funciones: Crear, Leer (tabla o lista), Actualizar y Eliminar.
- [ ] Datos guardados en `localStorage` o arrays en memoria.
- [ ] Formulario con mínimo 6 campos y al menos 4 tipos de inputs (`text`, `radio`, `checkbox`, `select`, etc.).
- [ ] Validaciones hechas 100% en JavaScript (no usar atributos HTML `required`, `pattern`).
- [ ] Mensajes de error claros al usuario.
