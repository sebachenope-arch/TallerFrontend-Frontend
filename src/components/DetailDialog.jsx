import {
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Rating,
  Typography,
} from '@mui/material';

/**
 * Componente presentacional: diálogo modal con el detalle de un sismo.
 * No administra estado: la apertura y el cierre los controla el container.
 */
export function DetailDialog({ abierto, sismo, onCerrar }) {
  return (
    <Dialog
      open={abierto}
      onClose={onCerrar}
      fullWidth
      maxWidth="sm"
      aria-labelledby="titulo-detalle-sismo"
    >
      <DialogTitle id="titulo-detalle-sismo">Detalle del sismo</DialogTitle>

      <DialogContent dividers>
        {sismo ? (
          <>
            <Typography variant="h6" component="h2" gutterBottom>
              {sismo.referencia}
            </Typography>

            <div className="row g-3">
              <div className="col-12 col-sm-6">
                <Typography
                  variant="overline"
                  color="text.secondary"
                  sx={{ display: 'block' }}
                >
                  Fecha y hora
                </Typography>
                <Typography variant="body1">{sismo.fechaTexto}</Typography>
              </div>

              <div className="col-12 col-sm-6">
                <Typography
                  variant="overline"
                  color="text.secondary"
                  sx={{ display: 'block' }}
                >
                  Tiempo transcurrido
                </Typography>
                <Typography variant="body1">{sismo.tiempoTranscurrido}</Typography>
              </div>

              <div className="col-12 col-sm-6">
                <Typography
                  variant="overline"
                  color="text.secondary"
                  sx={{ display: 'block' }}
                >
                  Profundidad
                </Typography>
                <Typography variant="body1">{sismo.profundidadKm} km</Typography>
              </div>

              <div className="col-12 col-sm-6">
                <Typography
                  variant="overline"
                  color="text.secondary"
                  sx={{ display: 'block' }}
                >
                  Severidad
                </Typography>
                <Chip
                  label={sismo.severidad}
                  color={sismo.colorSeveridad}
                  size="small"
                />
              </div>
            </div>

            <Divider sx={{ my: 2 }} />

            <div className="d-flex flex-wrap align-items-center gap-2">
              <Typography variant="body2" color="text.secondary">
                Magnitud {sismo.magnitud.toFixed(1)} Richter
              </Typography>
              <Chip
                label={`${sismo.magnitudEscala} / 5`}
                color={sismo.colorSeveridad}
                size="small"
                variant="outlined"
              />
              <Rating
                value={sismo.magnitudEscala}
                max={5}
                readOnly
                size="small"
                aria-label={`Intensidad visual ${sismo.magnitudEscala} de 5`}
              />
            </div>

            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ display: 'block', mt: 2 }}
            >
              Identificador: {sismo.id}
            </Typography>
          </>
        ) : (
          <Typography variant="body2" color="text.secondary">
            No hay un sismo seleccionado.
          </Typography>
        )}
      </DialogContent>

      <DialogActions>
        <Button onClick={onCerrar} variant="contained">
          Cerrar
        </Button>
      </DialogActions>
    </Dialog>
  );
}
