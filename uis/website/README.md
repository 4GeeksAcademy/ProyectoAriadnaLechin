# TrackFlow — Sitio Web Público

## Descripción

Este directorio contiene el **sitio web público y la landing page** de TrackFlow, una empresa de gestión de almacenes y entregas de última milla con operaciones en Estados Unidos (Los Ángeles) y España (Zaragoza).

### Contenido del sitio

- **`index.html`**: Landing page en español con información de los servicios, cobertura, beneficios y datos de contacto.
- **`application.html`**: Formulario de solicitud de información para empresas interesadas (en desarrollo).
- **`BRIEFING.md`**: Especificación completa del proyecto, contenidos, campos del formulario y validaciones requeridas.

## Tecnología

- **HTML5 semántico** con estructura accesible
- **Tailwind CSS** (CDN) para todo el diseño
- **Mobile-first** con breakpoints responsive
- **Accesibilidad**: ARIA labels, navegación por teclado, menú móvil accesible, contraste suficiente
- **SEO**: Meta tags, Schema.org JSON-LD para datos estructurados
- **JavaScript mínimo**: Solo para el menú hamburguesa en dispositivos móviles

## Cómo ejecutar

Desde la raíz del repositorio:

```bash
npx http-server uis/website -p 3000 -a 0.0.0.0
```

Luego abre `http://localhost:3000` en tu navegador.

**Requisitos**:
- Node.js 14+ (para `http-server`)

## Estructura de carpetas

```
uis/website/
├── index.html          # Landing page
├── application.html    # Formulario (próximamente)
├── BRIEFING.md         # Especificación del proyecto
├── README.md           # Este archivo
└── img/                # Imágenes y assets (opcional)
```

## Notas de desarrollo

- El sitio usa **Tailwind CDN** para evitar configuración de build.
- El formulario (`application.html`) incluirá validación completa del lado del cliente y captura de datos según el BRIEFING.md.
- No hay CSS escrito a mano; todo está en clases de Tailwind.
- El menú móvil es accesible con teclado (Escape para cerrar) y soporta navegación por tabulación.

## Contacto

Para cambios o mejoras al sitio, consulta con el equipo TrackFlow Tech.
