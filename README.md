# 🐝 Sistema de Gestión de Apiarios (SGA)

[![GitHub Pages](https://img.shields.io/badge/GitHub-Pages-green)](https://apimarket.github.io/sga)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

Sitio web estático profesional para presentar el Sistema de Gestión de Apiarios desarrollado por **ApiMarket S.A.S**.

## 📋 Características

- ✅ **HTML5 semántico** con estructura accesible
- ✅ **CSS3 puro** con variables personalizadas y diseño responsive
- ✅ **JavaScript vanilla** sin dependencias externas
- ✅ **Mobile-first** y completamente responsive
- ✅ **Accesibilidad WCAG 2.1 AA**
- ✅ **SEO optimizado** con metaetiquetas, Open Graph y JSON-LD
- ✅ **Rendimiento óptimo** (< 1s de carga)
- ✅ **Paleta de colores** miel + verde bosque
- ✅ **Animaciones suaves** con IntersectionObserver
- ✅ **Listo para GitHub Pages**

## 🎨 Paleta de Colores

```css
--color-primary: #F59E0B;        /* Miel/Ámbar */
--color-primary-dark: #D97706;   /* Miel oscuro */
--color-primary-light: #FCD34D;  /* Miel claro */
--color-secondary: #065F46;      /* Verde bosque */
--color-secondary-dark: #064E3B; /* Verde bosque oscuro */
--color-secondary-light: #10B981;/* Verde esmeralda */
```

## 📁 Estructura del Proyecto

```
SGI-WEB-API/
├── index.html          # Página principal
├── 404.html            # Página de error 404
├── robots.txt          # Configuración para bots
├── sitemap.xml         # Mapa del sitio
├── README.md           # Este archivo
├── assets/
│   └── favicon.svg     # Icono del sitio (hexágono/panal)
├── css/
│   └── styles.css      # Estilos principales
└── js/
    └── main.js         # JavaScript principal
```

## 🚀 Despliegue en GitHub Pages

### Opción 1: Desde la interfaz de GitHub

1. **Sube el proyecto a GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: SGA website"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/sga.git
   git push -u origin main
   ```

2. **Activa GitHub Pages:**
   - Ve a `Settings` > `Pages`
   - En `Source`, selecciona `main` branch
   - Guarda los cambios
   - Tu sitio estará disponible en: `https://TU_USUARIO.github.io/sga/`

### Opción 2: Con GitHub CLI

```bash
gh repo create sga --public --source=. --remote=origin --push
gh browse --settings
# Activa GitHub Pages desde la configuración
```

## 🛠️ Configuración Adicional

### 1. Formulario de Contacto (Formspree)

1. Crea una cuenta en [Formspree](https://formspree.io/)
2. Crea un nuevo formulario
3. Reemplaza `YOUR_FORM_ID` en `index.html` (línea ~350):
   ```html
   <form class="contact-form" action="https://formspree.io/f/TU_FORM_ID" method="POST">
   ```

### 2. Actualizar URLs

Reemplaza las URLs de ejemplo en:

- **`index.html`**: Metaetiquetas Open Graph (línea ~13)
- **`sitemap.xml`**: URLs del sitio (todas las líneas `<loc>`)
- **`robots.txt`**: URL del sitemap (línea ~7)

### 3. Integración con Backend

El archivo `js/main.js` define una variable global para la API:

```javascript
window.__API_BASE__ = 'https://api.apimarket.com/v1';
```

Actualiza esta URL cuando conectes el backend.

## 📱 Secciones del Sitio

1. **Hero** - Presentación principal con CTAs
2. **Características** - 7 tarjetas con funcionalidades clave
3. **Demo** - Explicación de la versión estática
4. **Precios** - 3 planes (Comunidad, Profesional, Empresas)
5. **FAQ** - 4 preguntas frecuentes con accordion
6. **Contacto** - Formulario funcional con Formspree
7. **Footer** - Enlaces y derechos

## ⚡ Optimizaciones de Rendimiento

- **Sin dependencias externas** - Todo el código es nativo
- **CSS minificable** - Variables CSS y código limpio
- **JavaScript modular** - Funciones independientes y reutilizables
- **Lazy loading** - Preparado para imágenes (cuando se agreguen)
- **IntersectionObserver** - Animaciones eficientes al scroll
- **Preload crítico** - Recursos importantes precargados

## ♿ Accesibilidad

- ✅ Estructura semántica HTML5
- ✅ Atributos ARIA apropiados
- ✅ Navegación por teclado
- ✅ Focus visible
- ✅ Contraste de colores WCAG AA
- ✅ Textos alternativos
- ✅ Formularios etiquetados correctamente
- ✅ Soporte para `prefers-reduced-motion`

## 🔍 SEO

- ✅ Metaetiquetas completas
- ✅ Open Graph para redes sociales
- ✅ JSON-LD Schema (SoftwareApplication)
- ✅ Sitemap.xml
- ✅ Robots.txt
- ✅ URLs semánticas
- ✅ Títulos y descripciones únicos

## 📊 Funcionalidades JavaScript

- **Navegación móvil** - Menú hamburguesa responsive
- **Scroll reveal** - Animaciones al hacer scroll
- **FAQ accordion** - Preguntas expandibles
- **Smooth scroll** - Navegación suave entre secciones
- **Header dinámico** - Se oculta/muestra al hacer scroll
- **Navegación activa** - Resalta la sección actual
- **Validación de formulario** - Validación básica del contacto
- **Año dinámico** - Footer con año actual automático

## 🧪 Testing Local

Abre `index.html` directamente en el navegador o usa un servidor local:

```bash
# Con Python 3
python -m http.server 8000

# Con Node.js (npx)
npx serve

# Con PHP
php -S localhost:8000
```

Luego visita: `http://localhost:8000`

## 📝 Personalización

### Cambiar colores

Edita las variables CSS en `css/styles.css` (líneas 5-15):

```css
:root {
    --color-primary: #TU_COLOR;
    --color-secondary: #TU_COLOR;
}
```

### Agregar secciones

1. Agrega el HTML en `index.html`
2. Agrega los estilos en `css/styles.css`
3. Si necesitas interactividad, agrega funciones en `js/main.js`

### Agregar imágenes

1. Coloca las imágenes en `assets/`
2. Usa `<img>` con atributo `alt` descriptivo
3. Para lazy loading, usa `data-src` en lugar de `src`

## 🤝 Contribución

Este es un proyecto de presentación. Para contribuir:

1. Fork el repositorio
2. Crea una rama: `git checkout -b feature/nueva-funcionalidad`
3. Commit: `git commit -m 'Agrega nueva funcionalidad'`
4. Push: `git push origin feature/nueva-funcionalidad`
5. Abre un Pull Request

## 📄 Licencia

Copyright © 2025 ApiMarket S.A.S. Todos los derechos reservados.

## 📞 Contacto

- **YouTube**: [@apimarket](https://youtube.com/@apimarket)
- **GitHub**: [@apimarket](https://github.com/apimarket)
- **Web**: [apimarket.github.io/sga](https://apimarket.github.io/sga)

---

**Desarrollado con 🐝 por ApiMarket S.A.S**
