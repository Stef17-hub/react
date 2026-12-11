import { useState } from "react";

export interface ColumnaTabla<T> {
  clave: keyof T;
  encabezado: string;
  editable?: boolean;
}

interface DataTableProps<T extends { readonly id: string }> {
  datos: readonly T[];
  columnas: readonly ColumnaTabla<T>[];
  onGuardarFila: (id: string, cambios: Partial<T>) => void;
}

export function DataTable<T extends { readonly id: string }>({
  datos,
  columnas,
  onGuardarFila,
}: DataTableProps<T>) {
  const [filaEditandoId, setFilaEditandoId] = useState<string | null>(null);
  const [borradorEdicion, setBorradorEdicion] = useState<Partial<T>>({});

  const iniciarEdicion = (fila: T) => {
    setFilaEditandoId(fila.id);
    // Inicializamos el borrador Partial<T> con los valores actuales de la fila
    setBorradorEdicion({ ...fila });
  };

  const cancelarEdicion = () => {
    setFilaEditandoId(null);
    setBorradorEdicion({});
  };

  const manejarCambioCampo = (clave: keyof T, valor: string, valorOriginal: unknown) => {
    let valorConvertido: unknown = valor;

    if (typeof valorOriginal === "number") {
      const numero = Number(valor);
      valorConvertido = Number.isNaN(numero) ? 0 : numero;
    } else if (typeof valorOriginal === "boolean") {
      valorConvertido = valor === "true";
    }

    setBorradorEdicion((prev) => ({
      ...prev,
      [clave]: valorConvertido,
    }));
  };

  const confirmarGuardado = (id: string) => {
    onGuardarFila(id, borradorEdicion);
    setFilaEditandoId(null);
    setBorradorEdicion({});
  };

  return (
    <div style={{ overflowX: "auto" }}>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          textAlign: "left",
          fontSize: "0.95rem",
        }}
      >
        <thead>
          <tr style={{ borderBottom: "2px solid #cbd5e1", backgroundColor: "#f8fafc", color: "#0f172a" }}>
            {columnas.map((col) => (
              <th key={String(col.clave)} style={{ padding: "0.75rem" }}>
                {col.encabezado}
              </th>
            ))}
            <th style={{ padding: "0.75rem" }}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {datos.map((fila) => {
            const enEdicion = filaEditandoId === fila.id;

            return (
              <tr key={fila.id} style={{ borderBottom: "1px solid #e2e8f0" }}>
                {columnas.map((col) => {
                  const valorOriginal = fila[col.clave];
                  const valorActual =
                    enEdicion && borradorEdicion[col.clave] !== undefined
                      ? borradorEdicion[col.clave]
                      : valorOriginal;

                  const esEditable = enEdicion && col.editable !== false && col.clave !== "id";

                  return (
                    <td key={String(col.clave)} style={{ padding: "0.75rem" }}>
                      {esEditable ? (
                        typeof valorOriginal === "boolean" ? (
                          <select
                            value={String(valorActual)}
                            onChange={(e) =>
                              manejarCambioCampo(col.clave, e.target.value, valorOriginal)
                            }
                            style={{ padding: "0.35rem", borderRadius: "4px" }}
                          >
                            <option value="true">Sí</option>
                            <option value="false">No</option>
                          </select>
                        ) : (
                          <input
                            type={typeof valorOriginal === "number" ? "number" : "text"}
                            value={String(valorActual ?? "")}
                            onChange={(e) =>
                              manejarCambioCampo(col.clave, e.target.value, valorOriginal)
                            }
                            style={{
                              padding: "0.35rem",
                              borderRadius: "4px",
                              border: "1px solid #94a3b8",
                              width: "100%",
                            }}
                          />
                        )
                      ) : typeof valorOriginal === "boolean" ? (
                        valorOriginal ? "Activo" : "Inactivo"
                      ) : (
                        String(valorOriginal)
                      )}
                    </td>
                  );
                })}

                <td style={{ padding: "0.75rem", whiteSpace: "nowrap" }}>
                  {enEdicion ? (
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <button
                        type="button"
                        onClick={() => confirmarGuardado(fila.id)}
                        style={{
                          padding: "0.35rem 0.7rem",
                          backgroundColor: "#16a34a",
                          color: "white",
                          border: "none",
                          borderRadius: "4px",
                          cursor: "pointer",
                        }}
                      >
                        Guardar
                      </button>
                      <button
                        type="button"
                        onClick={cancelarEdicion}
                        style={{
                          padding: "0.35rem 0.7rem",
                          backgroundColor: "#64748b",
                          color: "white",
                          border: "none",
                          borderRadius: "4px",
                          cursor: "pointer",
                        }}
                      >
                        Cancelar
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => iniciarEdicion(fila)}
                      style={{
                        padding: "0.35rem 0.7rem",
                        backgroundColor: "#2563eb",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                      }}
                    >
                      Editar
                    </button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}