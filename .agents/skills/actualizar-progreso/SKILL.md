# actualizar-progreso — Skill para Registrar Avance en progress.md

**Alcance:** Skill que el agente IA de código usa en el Paso 4 del "Flujo obligatorio antes de cada commit"

---

## Objetivo

Registrar en `memory-bank/progress.md` el avance de una tarea completada, con descripción clara y detalles de archivos modificados, manteniendo un registro vivo del hito.

---

## Cuándo Usarla

**Usar después de:**
- Crear un archivo nuevo (AGENTS.md, una regla, una skill)
- Modificar archivos de documentación o configuración del agente
- Completar un entregable del hito (memory-bank/, reglas, skills)

**En el contexto del flujo:** Paso 4 de la sección "2. Flujo obligatorio antes de cada commit" en `AGENTS.md`.

**NO usarla para:**
- Cambios menores (typos, formateo) que no van a commitment
- Items en progreso (esos se ponen como "⏳ Por Hacer", no "✅ Hecho")
- Cambios a código de producto (eso requiere PR normal, no solo actualizar progress)

---

## Inputs Documentados

La skill requiere estos datos (como contexto o parámetros):

| Input | Tipo | Ejemplo | Obligatorio |
|--|--|--|--|
| **Nombre del entregable** | string | "AGENTS.md" | ✅ Sí |
| **Descripción** | string (1–2 líneas) | "Instrucciones para el agente: lectura inicial, flujo de commits, restricciones, rutas de código" | ✅ Sí |
| **Archivos modificados** | list | `.agents/skills/actualizar-progreso/SKILL.md`, `memory-bank/progress.md` | ✅ Sí |
| **Status** | enum (✅ Completo / ⏳ En progreso) | "✅ Completo" | ✅ Sí |
| **Dependencia anterior** (opcional) | string | "AGENTS.md" | ❌ No |

---

## Pasos (En Orden)

### 1. Localizar el archivo
Abre `memory-bank/progress.md` y busca la sección `### ✅ Hecho`.

### 2. Revisar la tabla actual
Lee las entradas existentes para:
- Entender el formato (Markdown, pipes |, espacios)
- Identificar cuál fue la última entrada
- Notar el patrón de rutas relativas (ej: `.agents/rules/ubicacion-y-estructura.md`)

### 3. Preparar la nueva entrada
Crea una fila nueva en Markdown:
```
| **[Entregable con ruta]** | [Descripción clara] | [Status] |
```

Ejemplo:
```
| **.agents/skills/actualizar-progreso/SKILL.md** | Primera skill: registra avance en memory-bank/progress.md tras completar una tarea | ✅ Completo |
```

### 4. Insertar en la tabla
Coloca la nueva fila al **final de la tabla "✅ Hecho"** (antes de la línea vacía que separa de "⏳ Por Hacer").

### 5. Verificar formato
- Espacios consistentes alrededor de pipes |
- Rutas con backticks si contienen caracteres especiales (ej: `.agents/rules/ubicacion-y-estructura.md` no necesita backticks)
- Status con emojis: ✅ para completo, ⏳ para en progreso
- Descripción concisa (máximo 2 líneas)

### 6. Validar con git
Ejecuta:
```bash
git status  # verifica que solo progress.md cambió
git diff memory-bank/progress.md  # revisa el diff
```

Debe mostrar SOLO la nueva fila agregada, sin cambios a otras líneas.

### 7. Reportar
Comunica: "✅ Skill `actualizar-progreso` registrada en `memory-bank/progress.md`"

---

## Output Esperado

Una entrada nueva en la tabla "✅ Hecho" de `memory-bank/progress.md`:

```markdown
## Estado Actual (Rama: memory-bank)

### ✅ Hecho

| Entregable | Descripción | Estado |
|--|--|--|
| **BRIEFING.md** | Definición de TrackFlow, departamentos, problemas de cada uno | ✅ Completo |
| **company-choice.md** | Propuesta inicial de agentes por departamento y flujos de producto | ✅ Completo |
| **Hito 1: Web Pública** | `uis/website/` con marca, textos y rutas según BRIEFING (fusionada en main) | ✅ Hito 1 cerrado |
| **memory-bank/** | Documentación para agentes IA: projectbrief.md, techContext.md, progress.md | ✅ Este documento |
| **AGENTS.md** | Instrucciones para el agente de código: lectura inicial, flujo de commits, restricciones, rutas de código | ✅ Completo |
| **.agents/rules/ubicacion-y-estructura.md** | Regla sobre ubicación de código, no crear apps paralelas, respeto de estructura | ✅ Completo |
| **.agents/skills/actualizar-progreso/SKILL.md** | Primera skill: registra avance en memory-bank/progress.md tras completar una tarea | ✅ Completo |
```

**Nota:** La última línea es la nueva entrada agregada por esta skill.

---

## Criterios de Aceptación

Marcar cada criterio como ✅ completado o ❌ incompleto:

- ☐ La entrada tiene el nombre del entregable con ruta relativa (ej: `.agents/rules/ubicacion-y-estructura.md`)
- ☐ La descripción es clara y concisa (máximo 2 líneas, sin ambigüedades)
- ☐ El status es correcto: `✅ Completo` si está terminado, `⏳ Por Hacer` si está en progreso
- ☐ La entrada se agregó en la sección correcta (en la tabla "✅ Hecho" o "⏳ Por Hacer")
- ☐ La tabla mantiene formato Markdown consistente (pipes |, guiones -, espacios alineados)
- ☐ No se borra ni modifica ninguna entrada anterior
- ☐ El diff `git diff memory-bank/progress.md` muestra SOLO la nueva fila (sin espacios extra ni cambios laterales)
- ☐ No hay cambios accidentales (puntuación, espacios duplicados, caracteres especiales mal escapados)
- ☐ Si hay dependencias, se menciona en la descripción o como nota

---

## Notas de Implementación

**Tabla Markdown en progress.md:**
- Siempre 3 columnas: | Entregable | Descripción | Estado |
- Primera fila es header: `| Entregable | Descripción | Estado |`
- Segunda fila es separador: `|--|--|--|`
- Las siguientes filas son datos

**Rutas relativas:**
- Usar `.agents/rules/` para reglas
- Usar `.agents/skills/` para skills del agente
- Usar `memory-bank/` para documentación
- Usar `uis/website/`, `uis/backoffice/`, etc. para apps

**Versionado:**
- No reemplazar entradas existentes; solo agregar nuevas al final
- El historial en progress.md es el registro de verdad del hito
- Si algo está mal, editar la descripción pero mantener la entrada

---

## Ejemplo: Cómo Usarla en Contexto

**Escenario:** Acabas de crear `.agents/skills/actualizar-progreso/SKILL.md`

**Inputs:**
- Nombre: `.agents/skills/actualizar-progreso/SKILL.md`
- Descripción: "Primera skill: registra avance en memory-bank/progress.md tras completar una tarea"
- Archivos: `.agents/skills/actualizar-progreso/SKILL.md`, `memory-bank/progress.md`
- Status: `✅ Completo`

**Acción:**
1. Abre `memory-bank/progress.md`
2. Busca `### ✅ Hecho`
3. Agrega al final de la tabla:
   ```
   | **.agents/skills/actualizar-progreso/SKILL.md** | Primera skill: registra avance en memory-bank/progress.md tras completar una tarea | ✅ Completo |
   ```
4. Guarda, verifica con `git diff`, reporta

**Resultado:** `memory-bank/progress.md` ahora tiene la entrada registrada.

---

**Creado:** Hito "Ingeniería Impulsada por IA" — rama `memory-bank`

