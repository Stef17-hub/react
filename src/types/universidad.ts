export interface Asignatura {
  readonly id: string;
  codigo: string;
  nombre: string;
  creditos: number;
}

export interface Estudiante {
  readonly id: string;
  nombreCompleto: string;
  email: string;
  expedienteActivo: boolean;
}

export interface MatriculaActiva {
  tipo: "ACTIVA";
  asignaturas: Asignatura[];
}

export interface MatriculaSuspendida {
  tipo: "SUSPENDIDA";
  motivo: string;
}

export interface MatriculaFinalizada {
  tipo: "FINALIZADA";
  notaMedia: number;
}

export type EstadoMatricula =
  | MatriculaActiva
  | MatriculaSuspendida
  | MatriculaFinalizada;

/**
 * Evalúa el estado de una matrícula aplicando análisis exhaustivo con 'never'
 * para garantizar en tiempo de compilación que ningún estado quede sin manejar.
 */
export function generarReporte(estado: EstadoMatricula): string {
  switch (estado.tipo) {
    case "ACTIVA": {
      const listaNombres =
        estado.asignaturas.length > 0
          ? estado.asignaturas.map((a) => a.nombre).join(", ")
          : "Ninguna asignada";
      return `Matrícula ACTIVA (${estado.asignaturas.length} asignaturas): ${listaNombres}.`;
    }
    case "SUSPENDIDA":
      return `Matrícula SUSPENDIDA. Motivo registrado: ${estado.motivo}.`;
    case "FINALIZADA":
      return `Matrícula FINALIZADA con una nota media de ${estado.notaMedia.toFixed(2)}.`;
    default: {
      const comprobacionExhaustiva: never = estado;
      throw new Error(`Estado de matrícula no soportado: ${JSON.stringify(comprobacionExhaustiva)}`);
    }
  }
}