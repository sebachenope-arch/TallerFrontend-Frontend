import {
  Avatar,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Chip,
  Rating,
  Typography,
} from '@mui/material';

/**
 * Componente presentacional: tarjeta de un sismo.
 * Solo recibe props (sismo y onSeleccionar) y renderiza interfaz.
 */
export function DataCard({ sismo, onSeleccionar }) {
  return (
    <Card
      elevation={0}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        border: '1px solid',
        borderColor: 'divider',
        transition: 'box-shadow 0.2s ease, transform 0.2s ease',
        '&:hover': {
          boxShadow: 4,
          transform: 'translateY(-2px)',
        },
      }}
    >
      <CardHeader
        disableTypography
        avatar={
          <Avatar
            sx={{
              bgcolor: `${sismo.colorSeveridad}.main`,
              fontWeight: 700,
            }}
            aria-label={`Magnitud ${sismo.magnitud}`}
          >
            {sismo.magnitud.toFixed(1)}
          </Avatar>
        }
        title={
          <Typography variant="subtitle1" sx={{ fontWeight: 600, lineHeight: 1.3 }}>
            {sismo.referencia}
          </Typography>
        }
        subheader={
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {sismo.fechaHora} · {sismo.tiempoTranscurrido}
          </Typography>
        }
        sx={{ pb: 0 }}
      />

      <CardContent sx={{ flexGrow: 1 }}>
        <div className="d-flex flex-wrap gap-2 mb-3">
          <Chip
            label={`Severidad: ${sismo.severidad}`}
            color={sismo.colorSeveridad}
            size="small"
          />
          <Chip
            label={`${sismo.profundidadKm} km de profundidad`}
            variant="outlined"
            size="small"
          />
        </div>

        <Typography variant="body2" color="text.secondary" gutterBottom>
          Intensidad visual (escala 1 a 5)
        </Typography>
        <div className="d-flex align-items-center gap-2">
          <Rating
            value={sismo.magnitudEscala}
            max={5}
            readOnly
            size="small"
            aria-label={`Intensidad visual ${sismo.magnitudEscala} de 5`}
          />
          <Typography variant="body2" color="text.secondary">
            {sismo.magnitudEscala}/5
          </Typography>
        </div>
      </CardContent>

      <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
        <Typography variant="caption" color="text.secondary">
          Magnitud {sismo.magnitud.toFixed(1)} Richter
        </Typography>
        <Button size="small" onClick={() => onSeleccionar(sismo)}>
          Ver detalle
        </Button>
      </CardActions>
    </Card>
  );
}
