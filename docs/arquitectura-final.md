# Documentación de Arquitectura Frontend (Módulo 3)

## 1. Análisis Exhaustivo con `never` (`src/types/universidad.ts`)

Para garantizar la escalabilidad al evaluar la Unión Discriminada `EstadoMatricula`, la función `generarReporte` implementa una salvaguarda de exhaustividad en la rama `default` del `switch`:

* **Garantía en tiempo de compilación:** Tras cubrir las variantes `"ACTIVA"`, `"SUSPENDIDA"` y `"FINALIZADA"`, el tipo restante de la variable `estado` se estrecha automáticamente a `never`.
* **Prevención de regresiones:** Al asignar `const comprobacionExhaustiva: never = estado;`, si en el futuro se añade una nueva variante a `EstadoMatricula` sin actualizar el `switch`, el compilador detendrá la construcción indicando el caso pendiente por manejar.

---

## 2. Componentes Genéricos y Tipos de Utilidad (`src/components/DataTable.tsx`)

El componente `DataTable<T>` desacopla la presentación tabular de cualquier entidad concreta del dominio mediante restricciones estrictas:

* **Restricción de identidad (`T extends { readonly id: string }`):** Asegura que toda entidad pasada a la tabla disponga de un identificador único e inmutable para gestionar el renderizado y la selección de filas.
* **Indexación segura (`keyof T`):** Las columnas se configuran mediante `ColumnaTabla<T>`, impidiendo referencias a propiedades inexistentes en la interfaz `T`.
* **Edición parcial inmutable (`Partial<T>`):** El estado temporal de edición (`borradorEdicion`) utiliza `Partial<T>` para almacenar modificaciones campo a campo sin mutar el objeto original hasta confirmar el guardado.

---

## 3. Integración de Librerías Externas Tipadas (`src/utils/date-utils.ts`)

Para el cálculo de intervalos entre fechas se integró `date-fns`, que distribuye sus propias declaraciones de tipos (`.d.ts`) en el paquete oficial:

* **Seguridad de tipos en contratos:** La función `calcularDiferenciaDias` acepta `Date | string`, normaliza la entrada y devuelve `number | null`, protegiendo la interfaz frente a fechas inválidas o resultados `NaN`.