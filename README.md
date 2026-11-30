# Proyecto de software 2026 — Presentación final

Presentación web del **Grupo 17** para la materia Proyecto de Software, LINTI - UNLP.
El sitio acompaña la exposición del sistema desarrollado para el Servicio de Alimentación
y Dietética del Hospital Interzonal de Agudos Especializado en Pediatría Sor María Ludovica.

## Proyecto

La aplicación digitaliza el circuito de solicitud, autorización y entrega de comidas del
hospital. El repositorio del sistema reúne dos partes:

- **Aplicación privada:** backend en Flask y vistas en Jinja2 para la administración.
- **Portal público:** aplicación Vue que consume la API JSON del backend.

Esta presentación se concentra en la organización del backend, los Blueprints, la aplicación
del patrón MVC, las vistas Jinja2 y el uso responsable de herramientas de inteligencia artificial.

## Integrantes

Los nombres y perfiles coinciden con la diapositiva actual de integrantes:

- Martin Fuentes — [@aksaksa5115](https://github.com/aksaksa5115)
- Nahir Piancazza — [@nanunanis](https://github.com/nanunanis)
- Aaron Mendez — [@AaronJMDamico](https://github.com/AaronJMDamico)
- Sofia Garehichi — [@sosogarehichi](https://github.com/sosogarehichi)
- Hans Niggli — [@HansNiggli](https://github.com/HansNiggli)

## Abrir la presentación

El sitio es estático y no requiere instalar dependencias. Desde esta carpeta, iniciá un servidor
local:

```bash
python -m http.server 8000
```

Después abrí <http://localhost:8000> en el navegador. También podés usar `python3 -m http.server 8000`
si ese es el comando disponible en tu sistema.

## Navegación

- Usá las flechas izquierda y derecha, arriba y abajo, `Espacio`, `AvPág` o `RePág`.
- `Inicio` y `Fin` llevan a la primera y a la última diapositiva.
- También podés usar los botones laterales o seleccionar los indicadores de sección de la parte superior.
- En pantallas táctiles, deslizá horizontalmente.

El indicador inferior muestra la diapositiva actual y la cantidad total de diapositivas.

## Estructura del sitio

```text
.
├── index.html                 # Contenido y orden de las diapositivas
├── css/
│   └── styles.css             # Diseño, fondos y adaptación a pantallas
├── js/
│   └── main.js                # Navegación e indicadores
├── assets/
│   └── img/                   # Avatares, favicon e ilustración de portada
├── images/
│   ├── extras/                # Imagen de herramientas de IA
│   ├── MVC/                   # Imágenes del patrón MVC
│   ├── organization/          # Capturas de la aplicación privada
│   └── python_libraries/      # Recursos visuales del proyecto
└── .nojekyll                  # Evita el procesamiento de Jekyll en Pages
```
