# 🎰 BlackJack - Juego de 21

Un juego de BlackJack (21) desarrollado con JavaScript vanilla, Vite y Bootstrap. Juega contra la computadora y trata de obtener 21 puntos o acercarte lo más posible sin pasarte.

## 🎮 Características

- ✅ Juego completo de BlackJack contra la computadora
- ✅ Interfaz moderna y responsive
- ✅ Cálculo automático del valor del As (1 u 11)
- ✅ Animaciones y efectos visuales
- ✅ Código optimizado y bien documentado

## 🚀 Inicio Rápido

### Requisitos

- Node.js 16+ instalado
- npm o yarn

### Instalación

1. **Clona el repositorio**:
   ```bash
   git clone https://github.com/TU_USUARIO/BlackJack-Vite.git
   cd BlackJack-Vite
   ```

2. **Instala las dependencias**:
   ```bash
   npm install
   ```

3. **Inicia el servidor de desarrollo**:
   ```bash
   npm run dev
   ```

4. **Abre tu navegador** en la URL que muestra Vite (generalmente `http://localhost:5173`)

### Build para Producción

```bash
npm run build
```

Los archivos optimizados estarán en la carpeta `dist/`.

### Vista Previa de Producción

```bash
npm run preview
```

## 📁 Estructura del Proyecto

```
BlackJack-Vite/
├── public/
│   └── assets/
│       └── cartas/          # Imágenes de las cartas
├── dist/                    # Archivos construidos (generado automáticamente)
├── index.html              # HTML principal
├── juego.js                # Lógica del juego
├── styles.css              # Estilos CSS
├── package.json            # Dependencias del proyecto
├── netlify.toml            # Configuración de Netlify
└── README.md               # Este archivo
```

## 🎯 Cómo Jugar

1. **Pedir Carta**: Haz clic en "Pedir Carta" para recibir una nueva carta
2. **Detener**: Haz clic en "Detener" cuando quieras terminar tu turno
3. **Nuevo Juego**: Reinicia el juego en cualquier momento

### Reglas

- El objetivo es obtener **21 puntos** o acercarse lo más posible sin pasarse
- Las cartas numéricas (2-10) valen su valor numérico
- Las cartas J, Q, K valen **10 puntos**
- El As (A) puede valer **1 u 11 puntos** (automáticamente se elige el mejor valor)
- Si te pasas de 21, pierdes automáticamente
- La computadora debe igualar o superar tus puntos (sin pasarse de 21)

## 🌐 Publicación

### Guías de Publicación

1. **[Guía: Conectar Cursor con GitHub](./GUIA_GITHUB_CURSOR.md)**
   - Configurar Git en Cursor
   - Autenticación con GitHub
   - Hacer commits y push
   - Conectar con GitHub

2. **[Guía de Publicación en Netlify](./GUIA_PUBLICACION_NETLIFY.md)**
   - Publicar desde GitHub (recomendado)
   - Publicación manual
   - Configuración y solución de problemas

**Recomendado**: Primero conecta tu proyecto con GitHub usando la primera guía, luego publica en Netlify usando la segunda.

## 🛠️ Tecnologías Utilizadas

- **JavaScript ES6+**: Lógica del juego
- **Vite**: Build tool y dev server
- **Bootstrap 4**: Framework CSS
- **Underscore.js**: Utilidades (mezcla de cartas)

## 📝 Scripts Disponibles

- `npm run dev`: Inicia el servidor de desarrollo
- `npm run build`: Construye el proyecto para producción
- `npm run preview`: Previsualiza el build de producción

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la [MIT License](LICENSE).

## 👨‍💻 Autor

Desarrollado con ❤️ para disfrutar del clásico juego de BlackJack.

---

**¡Diviértete jugando!** 🎰♠️♥️♦️♣️

