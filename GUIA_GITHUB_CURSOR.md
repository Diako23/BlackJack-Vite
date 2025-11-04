# 🔗 Guía: Conectar Cursor con GitHub y Publicar

Esta guía te ayudará a conectar tu proyecto en Cursor con GitHub para poder hacer commits, push y publicar directamente desde tu repositorio.

## 📋 Requisitos Previos

1. **Cuenta de GitHub**: Si no tienes una, créala en [github.com](https://github.com)
2. **Git instalado**: Cursor usa Git, pero verifica que esté instalado
3. **Proyecto BlackJack-Vite**: Tu proyecto debe estar listo

## 🔍 Paso 1: Verificar Instalación de Git

### Verificar Git en Terminal

Abre la terminal en Cursor (`Ctrl + Ñ` o `Ctrl + '`) y ejecuta:

```bash
git --version
```

Si Git está instalado, verás algo como `git version 2.x.x`. Si no está instalado:

**En Linux (Ubuntu/Debian)**:
```bash
sudo apt update
sudo apt install git
```

**En macOS**:
```bash
# Git viene preinstalado, pero si no:
brew install git
```

**En Windows**:
Descarga Git desde [git-scm.com](https://git-scm.com/download/win)

### Configurar Git (Primera vez)

Configura tu nombre y email para los commits:

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu-email@ejemplo.com"
```

**Importante**: Usa el mismo email que tienes en GitHub (o agrégalo a tu cuenta de GitHub).

Verifica la configuración:
```bash
git config --global user.name
git config --global user.email
```

---

## 🔐 Paso 2: Autenticación con GitHub

Hay dos métodos principales para autenticarte con GitHub desde Cursor/Terminal.

### Método 1: Personal Access Token (Recomendado)

Este es el método más seguro y recomendado.

#### 2.1 Crear un Personal Access Token

1. **Ve a GitHub**:
   - Inicia sesión en [github.com](https://github.com)
   - Haz clic en tu foto de perfil (arriba derecha)
   - Selecciona **Settings**

2. **Navega a Developer settings**:
   - En el menú lateral izquierdo, busca y haz clic en **Developer settings**
   - O ve directamente a: [github.com/settings/tokens](https://github.com/settings/tokens)

3. **Crear nuevo token**:
   - Haz clic en **Personal access tokens** → **Tokens (classic)**
   - Haz clic en **Generate new token** → **Generate new token (classic)**

4. **Configurar el token**:
   - **Note**: Ponle un nombre descriptivo (ej: "Cursor - BlackJack")
   - **Expiration**: Elige una duración (90 días, 1 año, o "No expiration")
   - **Select scopes**: Marca estas opciones:
     - ✅ `repo` (Full control of private repositories)
       - Esto incluye automáticamente: `repo:status`, `repo_deployment`, `public_repo`, `repo:invite`, `security_events`
     - ✅ `workflow` (Update GitHub Action workflows) - Opcional pero útil

5. **Generar y copiar**:
   - Haz clic en **Generate token** al final de la página
   - **⚠️ IMPORTANTE**: Copia el token inmediatamente (solo se muestra una vez)
   - Guárdalo en un lugar seguro (notas, gestor de contraseñas, etc.)

#### 2.2 Usar el Token

Cuando hagas `git push` por primera vez, Git te pedirá credenciales:

- **Username**: Tu nombre de usuario de GitHub
- **Password**: **NO** uses tu contraseña, usa el **Personal Access Token** que acabas de crear

### Método 2: SSH Keys (Alternativo - Más Avanzado)

Si prefieres usar SSH (más seguro a largo plazo):

#### 2.1 Generar SSH Key

```bash
ssh-keygen -t ed25519 -C "tu-email@ejemplo.com"
```

- Presiona Enter para aceptar la ubicación por defecto
- (Opcional) Pon una contraseña para la key
- Presiona Enter dos veces

#### 2.2 Agregar SSH Key a GitHub

1. **Copiar la clave pública**:
   ```bash
   cat ~/.ssh/id_ed25519.pub
   ```
   Copia toda la salida (desde `ssh-ed25519` hasta el final)

2. **Agregar a GitHub**:
   - Ve a [github.com/settings/keys](https://github.com/settings/keys)
   - Haz clic en **New SSH key**
   - **Title**: Ponle un nombre (ej: "Cursor - Mi PC")
   - **Key**: Pega la clave que copiaste
   - Haz clic en **Add SSH key**

3. **Probar la conexión**:
   ```bash
   ssh -T git@github.com
   ```
   Deberías ver: `Hi username! You've successfully authenticated...`

#### 2.3 Usar SSH en el repositorio

Cuando crees el repositorio remoto, usa la URL SSH:
```bash
git remote add origin git@github.com:TU_USUARIO/BlackJack-Vite.git
```

---

## 📦 Paso 3: Inicializar Git en tu Proyecto

### 3.1 Verificar Estado

Abre la terminal en Cursor y navega a tu proyecto:

```bash
cd /home/diako/Desarrollo/BlackJack-Vite
```

Verifica si ya hay un repositorio Git:

```bash
git status
```

Si ves `fatal: not a git repository`, necesitas inicializar Git.

### 3.2 Inicializar Git (si es necesario)

```bash
git init
```

Esto creará una carpeta `.git` oculta en tu proyecto.

### 3.3 Agregar Archivos al Staging

Agrega todos los archivos necesarios:

```bash
git add .
```

O agrega archivos específicos:

```bash
git add index.html juego.js styles.css package.json netlify.toml README.md GUIA_PUBLICACION_NETLIFY.md
git add public/
```

**Nota**: `node_modules/` y `dist/` ya están en `.gitignore`, así que no se agregarán.

### 3.4 Hacer el Primer Commit

```bash
git commit -m "Primera versión del juego BlackJack - Listo para publicar"
```

El mensaje puede ser lo que quieras, pero es buena práctica que sea descriptivo.

---

## 🚀 Paso 4: Crear Repositorio en GitHub

### 4.1 Crear el Repositorio

1. **Ve a GitHub**:
   - Inicia sesión en [github.com](https://github.com)
   - Haz clic en el botón **+** (arriba derecha) → **New repository**

2. **Configurar el repositorio**:
   - **Repository name**: `BlackJack-Vite` (o el nombre que prefieras)
   - **Description**: "Juego de BlackJack (21) desarrollado con JavaScript y Vite"
   - **Visibility**: 
     - ✅ **Public** (recomendado para proyectos de práctica)
     - ⚠️ **Private** (si quieres que sea privado)
   - **NO marques**:
     - ❌ Add a README file (ya tienes uno)
     - ❌ Add .gitignore (ya tienes uno)
     - ❌ Choose a license (opcional)

3. **Crear repositorio**:
   - Haz clic en **Create repository**

### 4.2 Conectar tu Repositorio Local con GitHub

GitHub te mostrará instrucciones. Como ya tienes un repositorio local, usa estas opciones:

**Si usas HTTPS (con Personal Access Token)**:
```bash
git remote add origin https://github.com/TU_USUARIO/BlackJack-Vite.git
```

**Si usas SSH**:
```bash
git remote add origin git@github.com:TU_USUARIO/BlackJack-Vite.git
```

Reemplaza `TU_USUARIO` con tu nombre de usuario de GitHub.

Verifica que se agregó correctamente:
```bash
git remote -v
```

Deberías ver algo como:
```
origin  https://github.com/TU_USUARIO/BlackJack-Vite.git (fetch)
origin  https://github.com/TU_USUARIO/BlackJack-Vite.git (push)
```

### 4.3 Cambiar la Rama Principal (si es necesario)

GitHub ahora usa `main` como rama principal por defecto:

```bash
git branch -M main
```

### 4.4 Hacer Push al Repositorio

```bash
git push -u origin main
```

**Si usas HTTPS con Personal Access Token**:
- Te pedirá **Username**: Tu usuario de GitHub
- Te pedirá **Password**: **Pega aquí tu Personal Access Token** (no tu contraseña)

**Si usas SSH**:
- No debería pedirte credenciales si configuraste las SSH keys correctamente

¡Listo! Tu código ahora está en GitHub.

---

## 💻 Paso 5: Usar Git desde Cursor (Interfaz Visual)

Cursor tiene integración con Git. Puedes usar la interfaz visual además de la terminal.

### 5.1 Panel de Control de Fuente

1. **Abre el panel de Git**:
   - Haz clic en el ícono de **Source Control** en la barra lateral izquierda (ícono de ramificación)
   - O presiona `Ctrl + Shift + G`

2. **Ver cambios**:
   - Verás todos los archivos modificados
   - Los archivos con `M` están modificados
   - Los archivos con `U` son nuevos (sin seguimiento)

3. **Agregar cambios al staging**:
   - Haz clic en el **+** al lado de cada archivo
   - O haz clic en **+** al lado de "Changes" para agregar todos

4. **Hacer commit**:
   - Escribe un mensaje en el cuadro de texto arriba
   - Haz clic en el ícono de **✓** (Commit)
   - O presiona `Ctrl + Enter`

5. **Hacer push**:
   - Después del commit, verás un botón **Sync Changes** o **Push**
   - Haz clic en él para subir los cambios a GitHub
   - O usa `Ctrl + Shift + P` → escribe "Git: Push"

### 5.2 Atajos de Teclado Útiles

- `Ctrl + Shift + G`: Abrir Source Control
- `Ctrl + Enter`: Hacer commit (cuando estás en el mensaje)
- `Ctrl + Shift + P`: Abrir Command Palette
  - Escribe "Git: Push" para hacer push
  - Escribe "Git: Pull" para descargar cambios
  - Escribe "Git: Commit" para hacer commit

---

## 🔄 Paso 6: Flujo de Trabajo Diario

### Hacer Cambios y Subirlos

1. **Hacer cambios** en tu código
2. **Ver cambios**:
   ```bash
   git status
   ```
   O usa el panel de Source Control en Cursor

3. **Agregar cambios**:
   ```bash
   git add .
   ```
   O haz clic en **+** en el panel de Source Control

4. **Hacer commit**:
   ```bash
   git commit -m "Descripción de los cambios"
   ```
   O usa la interfaz de Cursor

5. **Subir a GitHub**:
   ```bash
   git push
   ```
   O haz clic en **Sync Changes** en Cursor

### Ejemplo de Mensajes de Commit

- ✅ `"Agregar efectos visuales a las cartas"`
- ✅ `"Corregir cálculo del As cuando hay múltiples cartas"`
- ✅ `"Mejorar responsive design para móviles"`
- ✅ `"Actualizar README con instrucciones de instalación"`

- ❌ `"cambios"` (muy vago)
- ❌ `"fix"` (no descriptivo)
- ❌ `"asdfghjkl"` (sin sentido)

---

## 🌐 Paso 7: Conectar GitHub con Netlify

Ahora que tu código está en GitHub, puedes conectarlo con Netlify para despliegues automáticos.

### 7.1 En Netlify

1. **Inicia sesión en Netlify**: [app.netlify.com](https://app.netlify.com)

2. **Importar proyecto**:
   - Haz clic en **Add new site** → **Import an existing project**
   - Selecciona **GitHub**
   - Autoriza Netlify (si es la primera vez)
   - Selecciona tu repositorio **BlackJack-Vite**

3. **Configuración**:
   - Netlify detectará automáticamente la configuración desde `netlify.toml`
   - Verifica:
     - **Build command**: `npm run build`
     - **Publish directory**: `dist`
   - Haz clic en **Deploy site**

### 7.2 Actualizaciones Automáticas

**¡Magia!** Cada vez que hagas `git push` a GitHub:

1. Netlify detectará el cambio automáticamente
2. Ejecutará `npm run build`
3. Desplegará la nueva versión
4. Tu juego se actualizará en vivo

Puedes ver el estado de los despliegues en el dashboard de Netlify.

---

## 🐛 Solución de Problemas Comunes

### Error: "Permission denied (publickey)"

**Problema**: No tienes configurada la autenticación SSH correctamente.

**Solución**:
- Usa HTTPS con Personal Access Token en su lugar
- O configura correctamente tus SSH keys (ver Paso 2.2)

### Error: "fatal: not a git repository"

**Problema**: No estás en un directorio con Git inicializado.

**Solución**:
```bash
git init
```

### Error: "remote origin already exists"

**Problema**: Ya tienes un remote llamado "origin".

**Solución**:
```bash
# Ver los remotes actuales
git remote -v

# Eliminar el origin existente
git remote remove origin

# Agregar el nuevo
git remote add origin https://github.com/TU_USUARIO/BlackJack-Vite.git
```

### Error: "Authentication failed"

**Problema**: Problemas con las credenciales.

**Solución**:
- Si usas HTTPS: Asegúrate de usar el **Personal Access Token**, no tu contraseña
- Si usas SSH: Verifica que tu SSH key esté agregada a GitHub
- Puedes configurar un gestor de credenciales:
  ```bash
  git config --global credential.helper store
  ```

### Error al hacer push: "Updates were rejected"

**Problema**: El repositorio remoto tiene cambios que no tienes localmente.

**Solución**:
```bash
# Descargar cambios primero
git pull origin main

# Resolver conflictos si los hay, luego:
git push
```

O si quieres sobrescribir (⚠️ cuidado):
```bash
git push -f origin main
```

---

## 📚 Comandos Git Útiles

### Básicos

```bash
# Ver estado
git status

# Ver cambios
git diff

# Ver historial
git log --oneline

# Ver ramas
git branch

# Cambiar de rama
git checkout nombre-rama
```

### Avanzados

```bash
# Deshacer cambios en un archivo
git checkout -- nombre-archivo.js

# Ver quién hizo qué
git blame nombre-archivo.js

# Ver diferencias entre commits
git diff commit1 commit2

# Crear una nueva rama
git checkout -b nueva-funcionalidad

# Fusionar ramas
git merge nombre-rama
```

---

## ✅ Checklist Final

Antes de publicar, verifica:

- [ ] Git está instalado y configurado
- [ ] Tienes una cuenta de GitHub
- [ ] Has creado un Personal Access Token o SSH key
- [ ] Has inicializado Git en tu proyecto (`git init`)
- [ ] Has hecho el primer commit
- [ ] Has creado el repositorio en GitHub
- [ ] Has conectado el repositorio local con GitHub (`git remote add origin`)
- [ ] Has hecho push exitosamente (`git push -u origin main`)
- [ ] Puedes ver tu código en GitHub
- [ ] Has conectado GitHub con Netlify
- [ ] El despliegue en Netlify fue exitoso

---

## 🎉 ¡Listo!

Ahora puedes:

1. ✅ Hacer cambios en Cursor
2. ✅ Hacer commit y push a GitHub
3. ✅ Netlify desplegará automáticamente
4. ✅ Tu juego estará actualizado en vivo

**Flujo completo**:
```
Cursor → Git Commit → GitHub → Netlify → 🎰 Juego en vivo
```

---

## 📖 Recursos Adicionales

- **Documentación de Git**: [git-scm.com/doc](https://git-scm.com/doc)
- **GitHub Guides**: [guides.github.com](https://guides.github.com)
- **Cursor Git Integration**: Busca "Git" en la documentación de Cursor
- **Personal Access Tokens**: [docs.github.com/en/authentication](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token)

---

**¿Necesitas ayuda?** Revisa la sección de "Solución de Problemas" o consulta la documentación oficial.

¡Feliz codificación! 🚀

