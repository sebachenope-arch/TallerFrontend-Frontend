import { AppBar, Button, Chip, Toolbar, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

/**
 * Componente presentacional: barra de navegación persistente.
 * No consume contexto, no maneja estado y no realiza peticiones.
 */
export function NavigationBar() {
  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{ borderBottom: '1px solid', borderColor: 'divider' }}
    >
      <Toolbar sx={{ gap: 2, flexWrap: 'wrap', py: { xs: 1, sm: 0 } }}>
        <Typography
          variant="h6"
          component="div"
          sx={{ fontWeight: 700, flexGrow: 1, color: 'primary.main' }}
        >
          Sismos Chile
          <Typography
            component="span"
            variant="body2"
            sx={{ ml: 1, fontWeight: 400, color: 'text.secondary' }}
          >
            BFF + React 19
          </Typography>
        </Typography>

        <Button component={Link} to="/" color="primary">
          Inicio
        </Button>
        <Button component={Link} to="/implementacion" color="primary">
          Implementación
        </Button>
        <Chip
          label="API: Gael Cloud"
          size="small"
          variant="outlined"
          color="primary"
          sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
        />
      </Toolbar>
    </AppBar>
  );
}
