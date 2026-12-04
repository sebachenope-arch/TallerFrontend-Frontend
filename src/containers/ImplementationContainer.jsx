import { useContext, useState } from 'react';
import {
  Alert,
  Button,
  Chip,
  CircularProgress,
  Skeleton,
  Snackbar,
  Typography,
} from '@mui/material';

import { DataCard } from '../components/DataCard';
import { DataTable } from '../components/DataTable';
import { DetailDialog } from '../components/DetailDialog';
import { DataContext } from '../context/DataContext';

/**
 * Container de la ruta "/implementacion".
 *
 * Es el único componente que consume el contexto global con useContext.
 * Administra el estado local del diálogo y del snackbar, y pasa datos y
 * callbacks por props a los componentes presentacionales.
 */
export function ImplementationContainer() {
  const { datos, cargando, error, mensajeAlerta, cargarDatos } =
    useContext(DataContext);

  const [sismoSeleccionado, setSismoSeleccionado] = useState(null);
  const [snackbar, setSnackbar] = useState({
    abierto: false,
    mensaje: '',
    severidad: 'success',
  });

  const sismos = datos?.sismos ?? [];
  const totalLeves = sismos.filter(
    (sismo) => sismo.severidad === 'Leve',
  ).length;
  const totalModerados = sismos.filter(
    (sismo) => sismo.severidad === 'Moderado',
  ).length;
  const totalFuertes = sismos.filter(
    (sismo) => sismo.severidad === 'Fuerte',
  ).length;

  const abrirDetalle = (sismo) => {
    setSismoSeleccionado(sismo);
  };

  const cerrarDetalle = () => {
    setSismoSeleccionado(null);
  };

  const cerrarSnackbar = (evento, motivo) => {
    if (motivo === 'clickaway') {
      return;
    }
    setSnackbar((anterior) => ({ ...anterior, abierto: false }));
  };

  const manejarRecargar = async () => {
    const resultado = await cargarDatos();
    setSnackbar({
      abierto: true,
      mensaje: resultado.mensaje,
      severidad: resultado.severidad,
    });
  };

  return (
    <main className="container py-4">
      <div className="row g-3 align-items-center">
        <div className="col-12 col-lg-8">
          <Typography variant="overline" color="primary">
            Implementación
          </Typography>
          <Typography
            variant="h4"
            component="h1"
            sx={{ fontWeight: 700, lineHeight: 1.2 }}
          >
            Últimos sismos en Chile
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
            Datos consultados al BFF en <code>GET /api/sismos</code>, ya
            transformados y listos para la interfaz. El frontend no conoce la
            API externa.
          </Typography>
        </div>

        <div className="col-12 col-lg-4 text-lg-end">
          <Button
            variant="contained"
            size="large"
            onClick={manejarRecargar}
            disabled={cargando}
            aria-busy={cargando}
            sx={{ width: { xs: '100%', lg: 'auto' } }}
          >
            {cargando ? (
              <>
                <CircularProgress
                  size={18}
                  color="inherit"
                  sx={{ mr: 1 }}
                />
                Actualizando…
              </>
            ) : (
              'Recargar datos'
            )}
          </Button>
        </div>
      </div>

      {error && (
        <Alert
          severity="error"
          sx={{ mt: 3 }}
          action={
            <Button color="inherit" size="small" onClick={manejarRecargar}>
              Reintentar
            </Button>
          }
        >
          {error}
        </Alert>
      )}

      {!error && datos?.origen === 'fallback' && (
        <Alert severity="warning" sx={{ mt: 3 }}>
          {mensajeAlerta || datos.mensaje}
        </Alert>
      )}

      {!error && datos?.origen === 'api' && datos.total === 0 && (
        <Alert severity="info" sx={{ mt: 3 }}>
          {datos.mensaje}
        </Alert>
      )}

      {datos && (
        <div className="row g-2 mt-3">
          <div className="col-12">
            <div className="d-flex flex-wrap align-items-center gap-2">
              <Chip
                color="primary"
                label={`${datos.total} sismos registrados`}
              />
              <Chip
                color="success"
                variant="outlined"
                label={`Leves: ${totalLeves}`}
              />
              <Chip
                color="warning"
                variant="outlined"
                label={`Moderados: ${totalModerados}`}
              />
              <Chip
                color="error"
                variant="outlined"
                label={`Fuertes: ${totalFuertes}`}
              />
              <Chip
                variant="outlined"
                label={`Actualizado: ${datos.actualizadoEn}`}
              />
              {datos.origen === 'fallback' && (
                <Chip color="error" label="Datos de respaldo" />
              )}
            </div>
          </div>
        </div>
      )}

      {cargando && !datos && (
        <div className="row g-4 mt-1">
          {[1, 2, 3].map((numero) => (
            <div className="col-12 col-md-6 col-lg-4" key={numero}>
              <Skeleton variant="rounded" height={235} />
            </div>
          ))}
        </div>
      )}

      {datos && datos.total > 0 && (
        <>
          <section className="mt-4">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
              <Typography
                variant="h6"
                component="h2"
                sx={{ fontWeight: 700 }}
              >
                Eventos recientes
              </Typography>
              <Chip
                size="small"
                label={`Mostrando ${sismos.length} de ${datos.total}`}
                variant="outlined"
              />
            </div>

            <div className="row g-4">
              {sismos.map((sismo) => (
                <div className="col-12 col-md-6 col-lg-4" key={sismo.id}>
                  <DataCard sismo={sismo} onSeleccionar={abrirDetalle} />
                </div>
              ))}
            </div>
          </section>

          <section className="mt-5">
            <Typography
              variant="h6"
              component="h2"
              sx={{ fontWeight: 700 }}
              gutterBottom
            >
              Tabla comparativa
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Selecciona una fila para abrir el detalle completo del evento.
            </Typography>
            <DataTable sismos={sismos} onSeleccionar={abrirDetalle} />
          </section>
        </>
      )}

      {datos && datos.total === 0 && datos.origen === 'api' && !cargando && (
        <div className="row mt-4">
          <div className="col-12">
            <Alert severity="info">
              No hay sismos para mostrar en este momento. Presiona &quot;Recargar
              datos&quot; para volver a consultar el BFF.
            </Alert>
          </div>
        </div>
      )}

      <DetailDialog
        abierto={sismoSeleccionado !== null}
        sismo={sismoSeleccionado}
        onCerrar={cerrarDetalle}
      />

      <Snackbar
        open={snackbar.abierto}
        autoHideDuration={4500}
        onClose={cerrarSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={cerrarSnackbar}
          severity={snackbar.severidad}
          variant="filled"
          sx={{ width: '100%' }}
        >
          {snackbar.mensaje}
        </Alert>
      </Snackbar>
    </main>
  );
}
