# 📸 Notas Fotográficas - Trabajo Integrador Final

Aplicación móvil para gestionar notas basadas en fotografías con React Native y Expo Router.

## 🚀 Cómo Ejecutar

### 1. Instalar Dependencias
```bash
npm install --legacy-peer-deps
```

### 2. Iniciar el Servidor de Desarrollo
```bash
npx expo start
```

### 3. Abrir en Dispositivo
- **Android:** Presiona `a` en la terminal o escanea el QR con Expo Go
- **iOS:** Presiona `i` en la terminal o escanea el QR con Expo Go
- **Web:** Presiona `w` en la terminal

## Funcionalidades

### CRUD Completo
- **Crear:** Nueva nota con foto desde cámara o galería
- **Leer:** Lista de todas las notas guardadas
- **Actualizar:** Editar título, descripción e imagen
- **Eliminar:** Borrar notas con confirmación

### Características
- Persistencia de datos con AsyncStorage
- Captura de fotos con la cámara del dispositivo
- Selección de imágenes desde la galería
- Navegación con Expo Router
- Tema personalizado (Negro y Rojo)

## Estructura del Proyecto

```
tp_final/
├── app/
│   ├── _layout.tsx          # Layout principal con navegación
│   ├── index.tsx             # Lista de notas
│   ├── create.tsx            # Crear nueva nota
│   ├── note/[id].tsx         # Detalle de nota
│   └── edit/[id].tsx         # Editar nota
├── components/
│   ├── NoteCard.tsx          # Tarjeta de nota
│   └── CameraView.tsx        # Vista de cámara
├── utils/
│   └── storage.ts            # Funciones AsyncStorage
└── types/
    └── note.ts               # Tipos TypeScript
```

## Tecnologías

- **React Native** - Framework móvil
- **Expo** - Plataforma de desarrollo
- **Expo Router** - Navegación basada en archivos
- **Expo Camera** - Captura de fotos
- **Expo Image Picker** - Selección de galería
- **AsyncStorage** - Persistencia local
- **TypeScript** - Tipado estático

## Requisitos

- Node.js 18+
- Expo Go (app móvil)
- npm o yarn

## Autor

Matias Federico Orrego
