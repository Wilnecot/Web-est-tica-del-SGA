# Guía de Contribución

¡Gracias por tu interés en contribuir al Sistema de Gestión de Apiarios (SGA)! 🐝

## 🚀 Cómo Contribuir

### 1. Fork y Clone

```bash
# Fork el repositorio desde GitHub
# Luego clona tu fork
git clone https://github.com/TU_USUARIO/sga.git
cd sga
```

### 2. Crea una Rama

```bash
git checkout -b feature/nombre-de-tu-feature
# o
git checkout -b fix/nombre-del-bug
```

### 3. Realiza tus Cambios

- Sigue las convenciones de código existentes
- Mantén el código limpio y comentado
- Asegúrate de que tu código sea accesible (WCAG 2.1 AA)
- Prueba en diferentes navegadores y dispositivos

### 4. Commit

Usa mensajes de commit descriptivos:

```bash
git commit -m "feat: agrega nueva sección de testimonios"
git commit -m "fix: corrige bug en menú móvil"
git commit -m "docs: actualiza README con nuevas instrucciones"
```

**Prefijos recomendados:**
- `feat:` - Nueva funcionalidad
- `fix:` - Corrección de bug
- `docs:` - Cambios en documentación
- `style:` - Cambios de formato (sin afectar código)
- `refactor:` - Refactorización de código
- `test:` - Agregar o modificar tests
- `perf:` - Mejoras de rendimiento
- `chore:` - Tareas de mantenimiento

### 5. Push y Pull Request

```bash
git push origin feature/nombre-de-tu-feature
```

Luego abre un Pull Request en GitHub con:
- Título descriptivo
- Descripción de los cambios
- Screenshots (si aplica)
- Referencias a issues relacionados

## 📋 Estándares de Código

### HTML
- Usa HTML5 semántico
- Incluye atributos `alt` en imágenes
- Usa atributos ARIA cuando sea necesario
- Mantén la indentación consistente (2 espacios)

### CSS
- Usa variables CSS para colores y valores reutilizables
- Sigue la metodología BEM para nombres de clases (opcional)
- Mobile-first: escribe estilos base para móvil primero
- Agrupa estilos relacionados con comentarios
- Evita `!important` a menos que sea absolutamente necesario

### JavaScript
- Usa JavaScript vanilla (sin frameworks)
- Escribe código modular y reutilizable
- Comenta funciones complejas
- Usa nombres descriptivos para variables y funciones
- Evita variables globales innecesarias
- Maneja errores apropiadamente

## ♿ Accesibilidad

Todos los cambios deben cumplir con WCAG 2.1 AA:

- ✅ Contraste de colores adecuado (mínimo 4.5:1)
- ✅ Navegación por teclado funcional
- ✅ Atributos ARIA apropiados
- ✅ Textos alternativos en imágenes
- ✅ Formularios correctamente etiquetados
- ✅ Focus visible en elementos interactivos
- ✅ Soporte para lectores de pantalla

## 🧪 Testing

Antes de enviar tu PR, prueba:

- ✅ Chrome/Edge (últimas 2 versiones)
- ✅ Firefox (últimas 2 versiones)
- ✅ Safari (última versión)
- ✅ Dispositivos móviles (iOS y Android)
- ✅ Diferentes tamaños de pantalla (320px - 1920px)
- ✅ Navegación por teclado
- ✅ Lector de pantalla (NVDA, JAWS, o VoiceOver)

## 📝 Documentación

Si agregas nuevas funcionalidades:

- Actualiza el `README.md`
- Agrega comentarios en el código
- Actualiza el `CHANGELOG.md`
- Documenta nuevas variables CSS o funciones JS

## 🐛 Reportar Bugs

Usa GitHub Issues con la siguiente información:

- **Descripción clara** del problema
- **Pasos para reproducir** el bug
- **Comportamiento esperado** vs **comportamiento actual**
- **Screenshots** (si aplica)
- **Navegador y versión**
- **Sistema operativo**

## 💡 Sugerir Funcionalidades

Abre un GitHub Issue con:

- **Descripción detallada** de la funcionalidad
- **Casos de uso** y beneficios
- **Mockups o ejemplos** (si aplica)
- **Consideraciones técnicas**

## 🎨 Diseño

Si propones cambios de diseño:

- Mantén la paleta de colores existente (miel + verde bosque)
- Asegura que sea responsive
- Considera la accesibilidad
- Proporciona mockups o prototipos

## ⚡ Optimización

Mantén el rendimiento óptimo:

- ✅ Sin dependencias externas innecesarias
- ✅ Imágenes optimizadas (usa SVG cuando sea posible)
- ✅ CSS y JS minificables
- ✅ Lazy loading para recursos pesados
- ✅ Código eficiente y limpio

## 📜 Licencia

Al contribuir, aceptas que tus contribuciones serán licenciadas bajo la misma licencia del proyecto.

## 🤝 Código de Conducta

- Sé respetuoso y profesional
- Acepta críticas constructivas
- Enfócate en lo mejor para el proyecto
- Ayuda a otros contribuidores

## 📞 Contacto

¿Preguntas? Abre un issue o contacta:

- **GitHub**: [@apimarket](https://github.com/apimarket)
- **YouTube**: [@apimarket](https://youtube.com/@apimarket)

---

¡Gracias por contribuir al SGA! 🐝✨
