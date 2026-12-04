import { createContext, useEffect, useState } from 'react';

import { obtenerSismos } from '../services/bffClient';

/**
 * Contexto global de datos.
 *
 * Solo los containers consumen este contexto mediante useContext(DataContext).
 * Los componentes presentacionales reciben los datos por props.
 */
export const DataContext = createContext(null);

/**
 * Provider del patrón Context API.
 *
 * Administra con useState:
 *  - datos: respuesta del BFF (SismosClienteDto)
 *  - cargando: indicador de carga
 *  - error: mensaje cuando no fue posible comunicarse con el BFF
 *  - mensajeAlerta: mensaje informativo cuando el BFF responde en fallback
 *
 * cargarDatos realiza la petición a bffClient.js y devuelve un resultado
 * para que el container pueda mostrar el Snackbar correspondiente.
 */
export const DataProvider = ({ children }) => {
  const [datos, setDatos] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [mensajeAlerta, setMensajeAlerta] = useState('');

  const cargarDatos = async () => {
    setCargando(true);
    setError(null);

    try {
      const respuesta = await obtenerSismos();
      setDatos(respuesta);

      if (respuesta.origen === 'fallback') {
        setMensajeAlerta(
          respuesta.mensaje ||
            'El BFF respondió con datos de respaldo. La API externa no está disponible.',
        );
        return {
          exito: false,
          severidad: 'warning',
          mensaje:
            'El BFF respondió con datos de respaldo: no hay sismos para mostrar.',
        };
      }

      setMensajeAlerta('');
      return {
        exito: true,
        severidad: 'success',
        mensaje: `Datos actualizados correctamente: ${respuesta.total} sismos.`,
      };
    } catch (err) {
      console.error('Error al consumir el BFF:', err);
      setError(
        'No fue posible comunicarse con el BFF. Verifica que el servicio NestJS esté corriendo en http://localhost:3000.',
      );
      setMensajeAlerta('');
      return {
        exito: false,
        severidad: 'error',
        mensaje:
          'No fue posible actualizar los datos. Revisa la conexión con el BFF.',
      };
    } finally {
      setCargando(false);
    }
  };

  // Carga inicial al montar la aplicación.
  useEffect(() => {
    cargarDatos();
  }, []);

  return (
    <DataContext.Provider
      value={{ datos, cargando, error, mensajeAlerta, cargarDatos }}
    >
      {children}
    </DataContext.Provider>
  );
};
