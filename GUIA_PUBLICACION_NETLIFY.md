# 🎰 Guía de Publicación en Netlify - BlackJack

Esta guía te ayudará a publicar tu juego de BlackJack en Netlify de forma rápida y sencilla.

## 📋 Requisitos Previos

1. **Cuenta en Netlify**: Si no tienes una, crea una gratis en [netlify.com](https://www.netlify.com)
2. **GitHub/GitLab/Bitbucket**: Necesitas un repositorio Git (recomendamos GitHub)
3. **Node.js instalado**: Para ejecutar los comandos de build localmente (opcional)

## 🚀 Método 1: Publicación desde GitHub (Recomendado)

Este es el método más fácil y permite actualizaciones automáticas.

### Paso 1: Subir tu código a GitHub

1. **Inicializa Git** (si no lo has hecho):
   ```bash
   git init
   git add .
   git commit -m "Primera versión del juego BlackJack"
   ```

2. **Crea un repositorio en GitHub**:
   - Ve a [github.com](https://github.com)
   - Crea un nuevo repositorio (ej: `BlackJack-Vite`)
   - **NO** inicialices con README, .gitignore o licencia

3. **Conecta tu repositorio local con GitHub**:
   ```bash
   git remote add origin https://github.com/TU_USUARIO/BlackJack-Vite.git
   git branch -M main
   git push -u origin main
   ```
   Reemplaza `TU_USUARIO` con tu nombre de usuario de GitHub.

### Paso 2: Conectar con Netlify

1. **Inicia sesión en Netlify**: Ve a [app.netlify.com](https://app.netlify.com)

2. **Nuevo sitio desde Git**:
   - Haz clic en "Add new site" → "Import an existing project"
   - Selecciona tu proveedor (GitHub, GitLab o Bitbucket)
   - Autoriza Netlify a acceder a tus repositorios
   - Selecciona tu repositorio `BlackJack-Vite`

3. **Configuración del build**:
   Netlify detectará automáticamente la configuración desde `netlify.toml`, pero verifica:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Base directory**: (dejar vacío)

4. **Variables de entorno** (si las necesitas):
   - Por ahora no necesitas ninguna, pero puedes agregarlas aquí si es necesario

5. **Desplegar**:
   - Haz clic en "Deploy site"
   - Espera unos minutos mientras Netlify construye y despliega tu aplicación

### Paso 3: Verificar el despliegue

1. Netlify te dará una URL temporal (ej: `blackjack-vite-123abc.netlify.app`)
2. Visita la URL para verificar que todo funciona correctamente
3. Prueba el juego: pedir cartas, detener, nuevo juego, etc.

### Paso 4: Personalizar el dominio (Opcional)

1. En el dashboard de Netlify, ve a **Site settings** → **Domain management**
2. Haz clic en **Change site name** para personalizar la URL
3. O conecta un dominio personalizado si tienes uno

---

## 🔧 Método 2: Publicación Manual (Drag & Drop)

Si prefieres no usar Git o quieres una prueba rápida:

### Paso 1: Construir el proyecto

```bash
npm run build
```

Esto creará la carpeta `dist/` con los archivos optimizados.

### Paso 2: Subir a Netlify

1. Ve a [app.netlify.com](https://app.netlify.com)
2. En la página principal, busca el área **"Want to deploy a new site without connecting to Git? Drag and drop your site output folder here"**
3. Arrastra la carpeta `dist/` directamente a esa área
4. Netlify desplegará tu sitio automáticamente

**Nota**: Con este método, cada actualización requiere repetir el proceso.

---

## 📝 Configuración Adicional

### Variables de Entorno

Si necesitas variables de entorno en el futuro:

1. Ve a **Site settings** → **Environment variables**
2. Agrega las variables necesarias
3. Vuelve a desplegar el sitio

### Build Settings

Si necesitas cambiar la configuración de build:

1. Ve a **Site settings** → **Build & deploy** → **Build settings**
2. O edita el archivo `netlify.toml` en tu proyecto

### Notificaciones

Netlify puede notificarte por email cuando:
- Un despliegue se completa
- Un despliegue falla
- Se detecta un nuevo commit

Configura esto en **Site settings** → **Notifications**

---

## 🔄 Actualizaciones Automáticas

Si usaste el **Método 1 (GitHub)**:

1. **Cada vez que hagas push a tu repositorio**, Netlify automáticamente:
   - Detectará los cambios
   - Ejecutará `npm run build`
   - Desplegará la nueva versión

2. **Para actualizar tu juego**:
   ```bash
   git add .
   git commit -m "Descripción de los cambios"
   git push
   ```
   ¡Eso es todo! Netlify se encargará del resto.

---

## 🐛 Solución de Problemas

### El build falla

1. **Verifica los logs**:
   - En Netlify, ve a **Deploys** → Selecciona el deploy fallido → Ver logs
   - Busca errores de compilación

2. **Problemas comunes**:
   - **Error de dependencias**: Asegúrate de que `package.json` tiene todas las dependencias
   - **Error de rutas**: Verifica que las rutas de las imágenes estén correctas (`/assets/cartas/...`)
   - **Error de módulos**: Asegúrate de que `juego.js` esté en la raíz del proyecto

### El juego no carga las cartas

1. Verifica que la carpeta `public/assets/cartas/` existe y contiene todas las imágenes
2. Verifica las rutas en `juego.js` (deben ser `/assets/cartas/...`)

### La página muestra un error 404

1. Verifica que el archivo `netlify.toml` esté en la raíz del proyecto
2. La configuración de redirecciones debe estar correcta

### El sitio está desactualizado

1. Si usas GitHub, verifica que el último commit esté en el repositorio
2. En Netlify, puedes forzar un nuevo deploy: **Deploys** → **Trigger deploy** → **Deploy site**

---

## 📊 Monitoreo y Analytics

Netlify ofrece analytics gratuitos:

1. Ve a **Site settings** → **Analytics**
2. Activa **Netlify Analytics** (gratis para sitios con < 100K visitas/mes)
3. Verás estadísticas de visitas, ancho de banda, etc.

---

## 🎯 Checklist Final

Antes de publicar, verifica:

- [ ] El juego funciona correctamente en local (`npm run dev`)
- [ ] El build se ejecuta sin errores (`npm run build`)
- [ ] Todas las imágenes de cartas están en `public/assets/cartas/`
- [ ] El archivo `netlify.toml` está en la raíz del proyecto
- [ ] El código está en un repositorio Git (si usas el Método 1)
- [ ] Has probado todas las funcionalidades del juego

---

## 🆘 Ayuda Adicional

- **Documentación de Netlify**: [docs.netlify.com](https://docs.netlify.com)
- **Soporte de Netlify**: [support.netlify.com](https://support.netlify.com)
- **Comunidad**: [community.netlify.com](https://community.netlify.com)

---

## ✨ ¡Listo!

Una vez completados los pasos, tu juego de BlackJack estará disponible en internet para que cualquiera pueda jugarlo. ¡Comparte la URL con tus amigos y familiares!

**Ejemplo de URL**: `https://tu-juego-blackjack.netlify.app`

---

**Última actualización**: $(date)
**Versión del proyecto**: 1.0.0

