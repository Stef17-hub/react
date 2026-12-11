import { differenceInCalendarDays, parseISO } from "date-fns";

/**
 * Convierte una entrada Date o string ISO en un objeto Date válido.
 * Devuelve null si la fecha resultante no es válida.
 */
function normalizarFecha(fecha: Date | string): Date | null {
  const fechaParseada = typeof fecha === "string" ? parseISO(fecha) : fecha;

  if (Number.isNaN(fechaParseada.getTime())) {
    return null;
  }

  return fechaParseada;
}

/**
 * Calcula la diferencia en días calendario entre dos fechas utilizando date-fns.
 * Devuelve un número entero (positivo si fechaFin es posterior a fechaInicio)
 * o null si alguna de las fechas proporcionadas es inválida.
 */
export function calcularDiferenciaDias(
  fechaInicio: Date | string,
  fechaFin: Date | string
): number | null {
  const inicio = normalizarFecha(fechaInicio);
  const fin = normalizarFecha(fechaFin);

  if (inicio === null || fin === null) {
    return null;
  }

  return differenceInCalendarDays(fin, inicio);
}