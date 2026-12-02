# Mis Entrenos · app instalable

App para que los clientes apunten sus entrenos, instalable en el móvil (iPhone y Android) desde
**https://minecraftpj777-tech.github.io/entrenos/**

## Cómo funciona

- Los datos (clientes, rutinas, registros, medidas…) siguen en la **hoja de Google** del entrenador.
- La app completa está en **Google Apps Script** (proyecto "App Entrenos"). Esta web solo es el *cargador*:
  - la primera vez descarga la app publicada en Apps Script y la guarda en el móvil;
  - las siguientes veces abre al instante con esa copia y, en segundo plano, descarga la versión nueva
    (se ve al volver a abrir la app);
  - las llamadas de la app (`google.script.run`) van por internet a la función `doPost` de Apps Script,
    que solo deja usar las funciones de la lista `API_APP_`.
- **Para actualizar la app no hay que tocar este repositorio**: basta con publicar una versión nueva en
  Apps Script (Implementar → Gestionar implementaciones → Versión nueva).

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | Cargador: pantalla de inicio, copia en el móvil y puente con Apps Script (`API` = URL `/exec`) |
| `manifest.webmanifest` | Nombre, icono y colores para instalarla como app |
| `sw.js` | Service worker: guarda el cargador e iconos para abrir sin cobertura |
| `icons/` | Iconos de la app |

## Instalar en el móvil

- **Android (Chrome):** abrir el enlace → menú ⋮ → *Instalar aplicación* (o el aviso "Instalar" que sale abajo).
- **iPhone (Safari):** abrir el enlace → botón Compartir → *Añadir a pantalla de inicio*.
