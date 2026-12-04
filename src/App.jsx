import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import { NavigationBar } from './components/NavigationBar';
import { DataProvider } from './context/DataContext';
import { HomeContainer } from './containers/HomeContainer';
import { ImplementationContainer } from './containers/ImplementationContainer';

const tema = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#0b2545',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#c2410c',
    },
    success: {
      main: '#1b7f3b',
    },
    warning: {
      main: '#b45309',
    },
    error: {
      main: '#b91c1c',
    },
    background: {
      default: '#f5f7fb',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h3: {
      fontWeight: 700,
    },
    h4: {
      fontWeight: 700,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
    },
  },
});

/**
 * Componente raíz.
 *
 * - ThemeProvider + CssBaseline: tema y reset de Material UI.
 * - BrowserRouter: rutas "/" e "/implementacion".
 * - DataProvider: estado global (Context API) disponible para los containers.
 */
export default function App() {
  return (
    <ThemeProvider theme={tema}>
      <CssBaseline />
      <BrowserRouter>
        <DataProvider>
          <NavigationBar />
          <Routes>
            <Route path="/" element={<HomeContainer />} />
            <Route path="/implementacion" element={<ImplementationContainer />} />
            <Route path="*" element={<HomeContainer />} />
          </Routes>
        </DataProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}
