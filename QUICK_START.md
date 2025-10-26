# 🚀 Guía Rápida - SGA Website

## ⚡ Inicio Rápido (5 minutos)

### 1️⃣ Clonar o Descargar

```bash
# Si tienes el repositorio
git clone https://github.com/TU_USUARIO/sga.git
cd sga

# O simplemente descarga y descomprime el ZIP
```

### 2️⃣ Abrir Localmente

**Opción A: Doble click**
- Abre `index.html` directamente en tu navegador

**Opción B: Servidor local (recomendado)**

```bash
# Con Python
python -m http.server 8000

# Con Node.js
npx serve

# Con PHP
php -S localhost:8000
```

Visita: `http://localhost:8000`

### 3️⃣ Personalizar

#### Cambiar información de contacto

Edita `index.html` línea ~350:

```html
<form action="https://formspree.io/f/TU_FORM_ID" method="POST">
```

1. Crea cuenta en [Formspree.io](https://formspree.io)
2. Crea un formulario
3. Reemplaza `TU_FORM_ID`

#### Cambiar colores

Edita `css/styles.css` líneas 5-15:

```css
:root {
    --color-primary: #F59E0B;     /* Tu color */
    --color-secondary: #065F46;   /* Tu color */
}
```

#### Cambiar textos

Edita `index.html` y busca las secciones:
- Hero (línea ~45)
- Características (línea ~65)
- Precios (línea ~180)
- FAQ (línea ~250)

### 4️⃣ Desplegar en GitHub Pages

```bash
# Inicializar Git
git init
git add .
git commit -m "Initial commit"

# Crear repositorio en GitHub
# Luego:
git remote add origin https://github.com/TU_USUARIO/sga.git
git branch -M main
git push -u origin main

# Activar GitHub Pages
# Settings > Pages > Source: main branch > Save
```

Tu sitio estará en: `https://TU_USUARIO.github.io/sga/`

## 📋 Checklist Pre-Despliegue

- [ ] Reemplazar `YOUR_FORM_ID` en formulario de contacto
- [ ] Actualizar URLs en `sitemap.xml`
- [ ] Actualizar URL en `robots.txt`
- [ ] Actualizar metaetiquetas Open Graph en `index.html`
- [ ] Verificar enlaces de redes sociales en footer
- [ ] Probar en móvil y escritorio
- [ ] Verificar accesibilidad (navegación por teclado)

## 🎨 Personalización Avanzada

### Agregar nueva sección

1. **HTML** - Agrega en `index.html`:
```html
<section class="mi-seccion" id="mi-seccion">
    <div class="container">
        <h2 class="section-title">Mi Sección</h2>
        <!-- Tu contenido -->
    </div>
</section>
```

2. **CSS** - Agrega en `css/styles.css`:
```css
.mi-seccion {
    padding: var(--spacing-2xl) 0;
    background-color: var(--color-gray-50);
}
```

3. **Navegación** - Agrega en header:
```html
<a href="#mi-seccion" class="nav-link">Mi Sección</a>
```

### Cambiar fuentes

Agrega en `<head>` de `index.html`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
```

Actualiza en `css/styles.css`:

```css
:root {
    --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
}
```

### Agregar Google Analytics

Agrega antes de `</head>` en `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🔧 Comandos Útiles

```bash
# Validar HTML
npx html-validate index.html

# Analizar rendimiento
npx lighthouse http://localhost:8000 --view

# Verificar enlaces rotos
npx broken-link-checker http://localhost:8000

# Servidor de desarrollo
npm start
```

## 📱 Testing

### Navegadores
- ✅ Chrome/Edge (últimas 2 versiones)
- ✅ Firefox (últimas 2 versiones)
- ✅ Safari (última versión)

### Dispositivos
- ✅ iPhone (Safari)
- ✅ Android (Chrome)
- ✅ Tablet
- ✅ Desktop (1920px)

### Accesibilidad
- ✅ Navegación por teclado (Tab, Enter, Esc)
- ✅ Lector de pantalla (NVDA, JAWS, VoiceOver)
- ✅ Zoom 200%

## 🐛 Solución de Problemas

### El menú móvil no funciona
- Verifica que `js/main.js` esté cargando
- Abre la consola del navegador (F12) y busca errores

### Los estilos no se aplican
- Verifica la ruta de `css/styles.css`
- Limpia la caché del navegador (Ctrl+Shift+R)

### El formulario no envía
- Verifica que hayas reemplazado `YOUR_FORM_ID`
- Confirma que Formspree esté configurado correctamente

### GitHub Pages no actualiza
- Espera 1-2 minutos después del push
- Verifica en Settings > Pages que esté activado
- Limpia la caché del navegador

## 📚 Recursos

- [Documentación HTML](https://developer.mozilla.org/es/docs/Web/HTML)
- [Documentación CSS](https://developer.mozilla.org/es/docs/Web/CSS)
- [Documentación JavaScript](https://developer.mozilla.org/es/docs/Web/JavaScript)
- [GitHub Pages](https://pages.github.com/)
- [Formspree](https://formspree.io/guides)
- [WCAG 2.1](https://www.w3.org/WAI/WCAG21/quickref/)

## 💡 Tips

1. **Optimiza imágenes** - Usa TinyPNG o Squoosh antes de subirlas
2. **Usa SVG** - Para logos e iconos (escalables y ligeros)
3. **Minifica código** - Antes de producción (opcional)
4. **Prueba en real** - Usa dispositivos reales, no solo emuladores
5. **Monitorea rendimiento** - Usa Lighthouse regularmente

## 🆘 Ayuda

¿Problemas? Abre un issue en GitHub o contacta:
- GitHub: [@apimarket](https://github.com/apimarket)
- YouTube: [@apimarket](https://youtube.com/@apimarket)

---

**¡Listo para despegar! 🚀🐝**
