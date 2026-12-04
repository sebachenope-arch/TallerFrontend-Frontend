import axios from 'axios';

/**
 * URL del BFF. El frontend SOLO conoce este endpoint: nunca consulta
 * https://api.gael.cloud ni ninguna otra API externa directamente.
 */
export const URL_BFF_SISMOS = 'http://localhost:3000/api/sismos';

const clienteBff = axios.create({
  baseURL: URL_BFF_SISMOS,
  timeout: 12000,
  headers: {
    Accept: 'application/json',
  },
});

/**
 * Obtiene los últimos sismos ya adaptados por el BFF.
 *
 * @returns {Promise<{
 *   actualizadoEn: string,
 *   total: number,
 *   origen: 'api' | 'fallback',
 *   mensaje: string,
 *   sismos: Array<object>
 * }>}
 */
export async function obtenerSismos() {
  const respuesta = await clienteBff.get('');
  const datos = respuesta.data;

  if (!datos || typeof datos !== 'object' || !Array.isArray(datos.sismos)) {
    throw new Error('El BFF devolvió una respuesta con un formato inválido.');
  }

  return datos;
}
