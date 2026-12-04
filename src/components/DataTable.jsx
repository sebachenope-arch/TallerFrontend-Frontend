import {
  Button,
  Chip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';

/**
 * Componente presentacional: tabla de sismos.
 * Recibe el arreglo y el callback onSeleccionar por props.
 */
export function DataTable({ sismos, onSeleccionar }) {
  return (
    <TableContainer
      component={Paper}
      elevation={0}
      sx={{ border: '1px solid', borderColor: 'divider' }}
    >
      <Table size="small" aria-label="Tabla de últimos sismos registrados">
        <TableHead>
          <TableRow sx={{ backgroundColor: 'grey.50' }}>
            <TableCell sx={{ fontWeight: 700 }}>Fecha y hora</TableCell>
            <TableCell sx={{ fontWeight: 700 }}>Referencia</TableCell>
            <TableCell align="right" sx={{ fontWeight: 700 }}>
              Magnitud
            </TableCell>
            <TableCell align="right" sx={{ fontWeight: 700 }}>
              Profundidad
            </TableCell>
            <TableCell sx={{ fontWeight: 700 }}>Severidad</TableCell>
            <TableCell align="right" sx={{ fontWeight: 700 }}>
              Detalle
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {sismos.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                <Typography variant="body2" color="text.secondary">
                  No hay sismos para mostrar.
                </Typography>
              </TableCell>
            </TableRow>
          ) : (
            sismos.map((sismo) => (
              <TableRow key={sismo.id} hover>
                <TableCell sx={{ whiteSpace: 'nowrap' }}>
                  {sismo.fechaHora}
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ display: 'block' }}
                  >
                    {sismo.tiempoTranscurrido}
                  </Typography>
                </TableCell>
                <TableCell>{sismo.referencia}</TableCell>
                <TableCell align="right">
                  <Chip
                    label={sismo.magnitud.toFixed(1)}
                    color={sismo.colorSeveridad}
                    size="small"
                  />
                </TableCell>
                <TableCell align="right">{sismo.profundidadKm} km</TableCell>
                <TableCell>
                  <Chip
                    label={sismo.severidad}
                    color={sismo.colorSeveridad}
                    size="small"
                    variant="outlined"
                  />
                </TableCell>
                <TableCell align="right">
                  <Button size="small" onClick={() => onSeleccionar(sismo)}>
                    Ver
                  </Button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
