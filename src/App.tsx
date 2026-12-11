import { useState } from "react";
import { type ColumnaTabla, DataTable } from "./components/DataTable";
import {
  type Asignatura,
  type EstadoMatricula,
  type Estudiante,
  generarReporte,
} from "./types/universidad";
import { calcularDiferenciaDias } from "./utils/date-utils";

const ASIGNATURAS_INICIALES: Asignatura[] = [
  {
    id: "ASIG-101",
    codigo: "TS-401",
    nombre: "Arquitectura de Software con TypeScript",
    creditos: 6,
  },
  {
    id: "ASIG-102",
    codigo: "RCT-305",
    nombre: "Desarrollo Frontend Estricto con React",
    creditos: 6,
  },
];

const ESTUDIANTES_INICIALES: Estudiante[] = [
  {
    id: "EST-001",
    nombreCompleto: "Laura Méndez",
    email: "laura.mendez@universidad.edu",
    expedienteActivo: true,
  },
  {
    id: "EST-002",
    nombreCompleto: "Carlos Navarro",
    email: "carlos.navarro@universidad.edu",
    expedienteActivo: false,
  },
  {
    id: "EST-003",
    nombreCompleto: "Elena Ríos",
    email: "elena.rios@universidad.edu",
    expedienteActivo: true,
  },
];

const COLUMNAS_ESTUDIANTES: ColumnaTabla<Estudiante>[] = [
  { clave: "id", encabezado: "ID (Readonly)", editable: false },
  { clave: "nombreCompleto", encabezado: "Nombre Completo" },
  { clave: "email", encabezado: "Correo Institucional" },
  { clave: "expedienteActivo", encabezado: "Expediente" },
];

export function App() {
  // 1. Estado para la tabla genérica DataTable<Estudiante>
  const [estudiantes, setEstudiantes] = useState<Estudiante[]>(ESTUDIANTES_INICIALES);

  // 2. Estado para evaluar la Unión Discriminada EstadoMatricula con análisis exhaustivo (never)
  const [estadoMatricula, setEstadoMatricula] = useState<EstadoMatricula>({
    tipo: "ACTIVA",
    asignaturas: ASIGNATURAS_INICIALES,
  });

  // 3. Estado para la utilidad de fechas con date-fns
  const [fechaInicio, setFechaInicio] = useState<string>("2026-09-01");
  const [fechaFin, setFechaFin] = useState<string>("2026-12-18");

  const manejarGuardarEstudiante = (id: string, cambios: Partial<Estudiante>) => {
    setEstudiantes((prev) =>
      prev.map((est) => (est.id === id ? { ...est, ...cambios, id: est.id } : est))
    );
  };

  const diasDiferencia = calcularDiferenciaDias(fechaInicio, fechaFin);

  return (
    <main
      style={{
        maxWidth: "920px",
        margin: "2rem auto",
        padding: "0 1.5rem",
        fontFamily: "system-ui, -apple-system, sans-serif",
        lineHeight: 1.5,
      }}
    >
      <header style={{ marginBottom: "2rem", borderBottom: "1px solid #cbd5e1", paddingBottom: "1rem" }}>
        <h1 style={{ margin: 0, fontSize: "1.75rem" }}>
          Gestión Académica — Arquitectura TypeScript + React
        </h1>
        <p style={{ margin: "0.4rem 0 0", color: "#64748b" }}>
          Módulo 3: Componentes genéricos, edición parcial (<code>Partial&lt;T&gt;</code>), análisis exhaustivo (<code>never</code>) y librerías tipadas.
        </p>
      </header>

      {/* Sección 1: Tabla Genérica DataTable<T> */}
      <section style={{ marginBottom: "2.5rem" }}>
        <h2 style={{ fontSize: "1.25rem", marginBottom: "0.75rem" }}>
          1. Directorio de Estudiantes (<code>DataTable&lt;Estudiante&gt;</code>)
        </h2>
        <DataTable<Estudiante>
          datos={estudiantes}
          columnas={COLUMNAS_ESTUDIANTES}
          onGuardarFila={manejarGuardarEstudiante}
        />
      </section>

      {/* Sección 2: Unión Discriminada y Exhaustiveness Checking */}
      <section
        style={{
          marginBottom: "2.5rem",
          padding: "1.25rem",
          border: "1px solid #cbd5e1",
          borderRadius: "8px",
        }}
      >
        <h2 style={{ fontSize: "1.25rem", marginTop: 0 }}>
          2. Evaluación de Matrícula (Unión Discriminada + <code>never</code>)
        </h2>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginBottom: "1rem" }}>
          <button
            type="button"
            onClick={() =>
              setEstadoMatricula({ tipo: "ACTIVA", asignaturas: ASIGNATURAS_INICIALES })
            }
            style={{ padding: "0.45rem 0.9rem", cursor: "pointer" }}
          >
            Simular Activa
          </button>
          <button
            type="button"
            onClick={() =>
              setEstadoMatricula({
                tipo: "SUSPENDIDA",
                motivo: "Solicitada baja temporal por prácticas externas",
              })
            }
            style={{ padding: "0.45rem 0.9rem", cursor: "pointer" }}
          >
            Simular Suspendida
          </button>
          <button
            type="button"
            onClick={() => setEstadoMatricula({ tipo: "FINALIZADA", notaMedia: 9.15 })}
            style={{ padding: "0.45rem 0.9rem", cursor: "pointer" }}
          >
            Simular Finalizada
          </button>
        </div>

        <div
          style={{
            padding: "0.85rem",
            backgroundColor: "#f1f5f9",
            color: "#0f172a",
            borderRadius: "6px",
            fontWeight: 500,
          }}
        >
          {generarReporte(estadoMatricula)}
        </div>
      </section>

      {/* Sección 3: Utilidad externa de fechas (date-fns) */}
      <section
        style={{
          padding: "1.25rem",
          border: "1px solid #cbd5e1",
          borderRadius: "8px",
        }}
      >
        <h2 style={{ fontSize: "1.25rem", marginTop: 0 }}>
          3. Cálculo de Duración de Trimestre (<code>date-fns</code>)
        </h2>
        <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", alignItems: "center" }}>
          <label>
            Fecha inicio:{" "}
            <input
              type="date"
              value={fechaInicio}
              onChange={(e) => setFechaInicio(e.target.value)}
              style={{ padding: "0.35rem" }}
            />
          </label>
          <label>
            Fecha fin:{" "}
            <input
              type="date"
              value={fechaFin}
              onChange={(e) => setFechaFin(e.target.value)}
              style={{ padding: "0.35rem" }}
            />
          </label>
          <div>
            <strong>Duración calculada: </strong>
            {diasDiferencia !== null ? `${diasDiferencia} días` : "Selecciona dos fechas válidas"}
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;