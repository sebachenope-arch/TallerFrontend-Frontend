# Frontend — Últimos Sismos de Chile (React 19 + Vite + MUI)

Cliente web SPA desarrollado con **React 19**, **Vite 7**, **Material UI 7** y la grilla y
utilidades de **Bootstrap 5**. Consume exclusivamente el BFF en
`http://localhost:3000/api/sismos`; nunca llama a la API pública externa.

## Requisitos

- Node.js 20.19 o superior.
- npm 10 o superior.
- El BFF corriendo en `http://localhost:3000`.

## Instalación y ejecución

```bash
npm install
npm run dev
```

Abrir <http://localhost:5173>.

> El BFF debe estar levantado primero. Si no está disponible, la vista de implementación
> muestra un `Alert` de error con la opción de reintentar.

## Rutas

| Ruta | Vista |
| --- | --- |
| `/` | Bienvenida, descripción del proyecto, API elegida, rol del BFF e integrantes. |
| `/implementacion` | Datos del BFF: tarjetas, tabla, chips, rating, diálogo, recarga y feedback. |

## Arquitectura

```text
src/
├── components/
│   ├── DataCard.jsx            # Presentacional (sin hooks)
│   ├── DataTable.jsx           # Presentacional (sin hooks)
│   ├── DetailDialog.jsx        # Presentacional (sin hooks)
│   └── NavigationBar.jsx       # Presentacional (sin hooks)
├── containers/
│   ├── HomeContainer.jsx
│   └── ImplementationContainer.jsx  # Único consumidor de useContext
├── context/
│   └── DataContext.jsx         # createContext + DataProvider
├── services/
│   └── bffClient.js            # Axios → http://localhost:3000/api/sismos
├── App.jsx                     # Router + Provider + tema MUI
└── main.jsx                    # Roboto + Bootstrap grid/utilities
```

### Patrón Provider

`DataProvider` administra con `useState`:

- `datos`: respuesta del BFF.
- `cargando`: indicador de carga.
- `error`: mensaje cuando el BFF no responde.
- `mensajeAlerta`: mensaje cuando el BFF responde en modo fallback.
- `cargarDatos`: función que consulta `bffClient.js`.

La carga inicial se ejecuta en `useEffect(() => { cargarDatos(); }, [])` y el estado se
distribuye con `<DataContext.Provider value={{ ... }}>`.

## Configuración del endpoint

La URL del BFF está en `src/services/bffClient.js`:

```js
export const URL_BFF_SISMOS = 'http://localhost:3000/api/sismos';
```

Si se cambia el puerto del BFF, actualizar esta constante.

## Build de producción

```bash
npm run build
npm run preview
```

El build queda en `dist/` y el preview se sirve en <http://localhost:4173>.

## Scripts


`npm run dev` | Servidor de desarrollo en `5173`.
`npm run build` | Build de producción.
`npm run preview` | Sirve el build de producción.

## Feedback visual incluido

- `CircularProgress` en el botón mientras se recarga.
- `Skeleton` durante la carga inicial.
- `Alert` para errores de conexión y para la respuesta fallback del BFF.
- `Snackbar` de confirmación al recargar los datos.
- `Dialog` con el detalle extendido de cada sismo.
- `Rating` de 1 a 5 según la magnitud y `Chip` con color según la severidad.
