import {
  Avatar,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Typography,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

/**
 * Datos de los integrantes del grupo.
 * Reemplazar por los datos reales antes de la entrega (ver README.md).
 */
const INTEGRANTES = [
  {
    id: 1,
    nombre: 'Sebastian Ibarra',
    rolUsm: 'Estudiante de Ingeniería Informática · USM',
    rolEquipo: 'Desarrollo Backend (BFF)',
    correo: 'sibarra@usm.cl',
    iniciales: 'SI',
  },
  {
    id: 2,
    nombre: 'Ana Araya',
    rolUsm: 'Estudiante de Ingeniería Informática · USM',
    rolEquipo: 'Desarrollo Frontend (React)',
    correo: 'aarayas@usm.cl',
    iniciales: 'AA',
  },
];

const ETIQUETAS_STACK = [
  'React 19',
  'Vite',
  'Material UI',
  'Bootstrap Grid',
  'NestJS',
  'Axios',
  'Day.js',
];

/**
 * Container de la ruta "/".
 *
 * Presenta el contexto del proyecto, la API pública elegida, el rol del BFF
 * y la identificación de los integrantes. No realiza peticiones: la carga
 * de datos vive en DataProvider y se consume en /implementacion.
 */
export function HomeContainer() {
  return (
    <main className="container py-4">
      <section className="row g-4 align-items-center">
        <div className="col-12 col-lg-7">
          <Chip
            label="Taller de Desarrollo Frontend & Backend for Frontend"
            color="primary"
            variant="outlined"
          />

          <Typography
            variant="h3"
            component="h1"
            sx={{ fontWeight: 700, mt: 2, lineHeight: 1.15 }}
          >
            Últimos sismos de Chile, en tiempo real
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ mt: 2, maxWidth: 720 }}
          >
            Aplicación de una sola página (SPA) construida con React 19, Vite,
            Material UI y la grilla de Bootstrap. Consume un Backend for
            Frontend (BFF) desarrollado en NestJS que adapta, normaliza y
            entrega los datos de la API pública de sismos del Centro
            Sismológico Nacional.
          </Typography>

          <div className="d-flex flex-wrap gap-2 mt-3">
            {ETIQUETAS_STACK.map((etiqueta) => (
              <Chip
                key={etiqueta}
                label={etiqueta}
                size="small"
                variant="outlined"
              />
            ))}
          </div>

          <div className="d-flex flex-wrap gap-2 mt-4">
            <Button
              component={RouterLink}
              to="/implementacion"
              variant="contained"
              size="large"
            >
              Ir a la implementación
            </Button>
            <Button
              component="a"
              href="https://api.gael.cloud/general/public/sismos"
              target="_blank"
              rel="noreferrer"
              variant="outlined"
              size="large"
            >
              Ver API pública
            </Button>
          </div>
        </div>

        <div className="col-12 col-lg-5">
          <Card
            elevation={0}
            sx={{
              border: '1px solid',
              borderColor: 'divider',
              background:
                'linear-gradient(135deg, rgba(11,37,69,0.06) 0%, rgba(194,65,12,0.06) 100%)',
            }}
          >
            <CardContent>
              <Typography variant="overline" color="primary">
                Flujo de la arquitectura
              </Typography>
              <Typography
                component="pre"
                variant="body2"
                sx={{
                  fontFamily:
                    'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
                  whiteSpace: 'pre-wrap',
                  lineHeight: 1.6,
                  m: 0,
                }}
              >
                {`[ Cliente Web · React + MUI ]
        │  GET /api/sismos (JSON)
        ▼
[ BFF · NestJS + Axios ]
        │  DTOs + Mapper
        ▼
[ API pública de sismos ]
   Gael Cloud · CSN`}
              </Typography>
              <Divider sx={{ my: 2 }} />
              <Typography variant="body2" color="text.secondary">
                El navegador nunca llama a la API externa: solo conoce el
                endpoint del BFF, que centraliza la resiliencia y el formato
                de los datos.
              </Typography>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="row g-4 mt-2">
        <div className="col-12 col-lg-8">
          <Card
            elevation={0}
            sx={{ border: '1px solid', borderColor: 'divider', height: '100%' }}
          >
            <CardContent>
              <Typography variant="h5" component="h2" sx={{ fontWeight: 700 }}>
                El proyecto
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                El taller propone una solución desacoplada y robusta compuesta
                por dos capas: un cliente web y un BFF. El cliente se preocupa
                de la experiencia de usuario y el BFF de hablar con el mundo
                exterior, transformar los datos y tolerar fallos.
              </Typography>

              <Divider sx={{ my: 2 }} />

              <Typography variant="h6" component="h3" sx={{ fontWeight: 700 }}>
                La API pública elegida
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                <strong>Últimos Sismos de Chile</strong> (Gael Cloud / Centro
                Sismológico Nacional) entrega un registro actualizado de la
                actividad sísmica en territorio chileno: fecha y hora local,
                referencia geográfica del epicentro, magnitud Richter y
                profundidad.
              </Typography>
              <Chip
                label="GET https://api.gael.cloud/general/public/sismos"
                variant="outlined"
                size="small"
                sx={{
                  mt: 1.5,
                  fontFamily: 'monospace',
                  maxWidth: '100%',
                  '& .MuiChip-label': {
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  },
                }}
              />

              <Divider sx={{ my: 2 }} />

              <Typography variant="h6" component="h3" sx={{ fontWeight: 700 }}>
                El rol del BFF
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                El BFF en NestJS expone <code>GET /api/sismos</code>, consulta
                la API externa con Axios y un timeout explícito, transforma la
                respuesta con un mapper (fechas en huso chileno, magnitudes
                numéricas, severidad y textos normalizados) y entrega un DTO
                limpio al frontend. Si la API falla, responde una estructura
                degradada equivalente en lugar de tumbar el servicio.
              </Typography>
            </CardContent>
          </Card>
        </div>

        <div className="col-12 col-lg-4">
          <Card
            elevation={0}
            sx={{ border: '1px solid', borderColor: 'divider', height: '100%' }}
          >
            <CardContent>
              <Typography variant="h6" component="h2" sx={{ fontWeight: 700 }}>
                Decisiones técnicas
              </Typography>

              <div className="d-flex flex-column align-items-start gap-2 mt-2">
                <Chip label="Context API + Provider" size="small" />
                <Chip label="Container / Presentational" size="small" />
                <Chip label="React Router: 2 rutas" size="small" />
                <Chip label="DTOs + Mapper en el BFF" size="small" />
                <Chip label="Fallback ante errores 5xx" size="small" />
                <Chip label="Solo useState / useEffect / useContext" size="small" />
              </div>

              <Divider sx={{ my: 2 }} />

              <Typography variant="body2" color="text.secondary">
                La vista de implementación incluye tarjetas, tabla, chips,
                rating, diálogo de detalle, skeletons de carga, alertas y
                snackbar de confirmación.
              </Typography>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mt-5">
        <Typography variant="h5" component="h2" sx={{ fontWeight: 700 }}>
          Integrantes
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Trabajo desarrollado para el taller de Desarrollo Frontend & Backend
          for Frontend de la Universidad Técnica Federico Santa María.
        </Typography>

        <div className="row g-4 mt-1">
          {INTEGRANTES.map((integrante) => (
            <div className="col-12 col-md-6" key={integrante.id}>
              <Card
                elevation={0}
                sx={{
                  border: '1px solid',
                  borderColor: 'divider',
                  height: '100%',
                }}
              >
                <CardContent>
                  <div className="d-flex align-items-center gap-3">
                    <Avatar
                      sx={{
                        bgcolor: 'primary.main',
                        width: 56,
                        height: 56,
                        fontWeight: 700,
                      }}
                    >
                      {integrante.iniciales}
                    </Avatar>
                    <div>
                      <Typography variant="h6" component="h3">
                        {integrante.nombre}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {integrante.rolUsm}
                      </Typography>
                    </div>
                  </div>

                  <div className="d-flex flex-wrap gap-2 mt-3">
                    <Chip
                      label={integrante.rolEquipo}
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                    <Chip
                      label={integrante.correo}
                      size="small"
                      component="a"
                      href={`mailto:${integrante.correo}`}
                      clickable
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </section>

      <footer className="mt-5 pt-3 border-top">
        <Typography variant="caption" color="text.secondary">
          Datos entregados por la API pública de últimos sismos (Gael Cloud /
          Centro Sismológico Nacional). Proyecto académico sin fines de lucro.
        </Typography>
      </footer>
    </main>
  );
}
