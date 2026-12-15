# AGENTS.md — Instrucciones para el Agente IA de Código

> **Documento de configuración para agentes IA que trabajen en este monorepo de TrackFlow. Léelo completamente antes de tu primer commit.**

---

## 1. Al Iniciar Cada Sesión

Antes de escribir cualquier código, **lee estos documentos en este orden exacto**:

### Paso 1: Entiende la Empresa (5 min)
Archivo: `memory-bank/projectbrief.md`

Lee:
- Qué es TrackFlow (empresa de última milla + gestión de almacenes)
- Los 7 departamentos y sus responsables
- Los problemas principales de cada uno
- Qué es TrackFlow Tech y por qué existe este proyecto

**Propósito:** Entender para quién estás desarrollando y qué dolor resuelve cada feature.

### Paso 2: Entiende la Estructura Técnica (5 min)
Archivo: `memory-bank/techContext.md`

Lee:
- Stack tecnológico (Python 3.12, Node 22, pnpm, uv, Docker)
- Estructura del monorepo (carpetas, responsabilidades)
- **Tabla "Dónde va el código de producto"** (es crítica)
- Restricciones: no crear apps paralelas, `.agents/` ≠ `/agents`
- Decisiones definidas vs. por definir

**Propósito:** Saber exactamente dónde va cada tipo de código y qué restricciones respetarás.

### Paso 3: Entiende el Progreso Actual (3 min)
Archivo: `memory-bank/progress.md`

Lee:
- Qué está hecho (BRIEFING, company-choice, website en main, memory-bank)
- Qué está por hacer (AGENTS.md, rules, skills, PRs)
- Próximos pasos y fases

**Propósito:** Saber qué ya existe, qué no, y en qué contexto haces tu trabajo.

### Paso 4: Aprende las Reglas Vigentes (5 min)
Carpeta: `.agents/rules/`

Lee todos los archivos `.md` en `.agents/rules/`:
- Cada archivo tiene un "Alcance de aplicación" arriba (⚙️ Siempre activa, 📊 Por patrón, 🤔 Solicitada)
- Lee todas las reglas **siempre activas** (⚙️)
- Aplica las demás según el contexto de tu tarea

**Propósito:** Seguir convenciones de código y estructura esperadas.

### Paso 5: Lee el README de tu Carpeta de Trabajo (3 min)
Archivo: `README.es.md` o `README.md` de la carpeta donde trabajarás

Ejemplos:
- Si trabajas en `/uis/website/`, lee `uis/website/README.md` (o `README.es.md` si existe)
- Si trabajas en `/services/`, lee `services/README.md` (o `README.es.md` si existe)
- Si trabajas en `/agents/`, lee `agents/README.md` (o `README.es.md` si existe)

Cada README contiene:
- Responsabilidad de la carpeta
- Estructura esperada
- Convenciones específicas
- Cómo ejecutar, testear, desplegar

**Propósito:** Entender qué se espera específicamente en el lugar donde vas a trabajar.

---

**⚠️ Regla de oro:** No saltes pasos. Si algo no está claro después de leer estos documentos, **detén el trabajo y pregunta** — mejor preguntar una vez que crear algo que hay que rehacer.

---

## 2. Flujo Obligatorio Antes de Cada Commit

Sigue estos pasos **en orden** antes de hacer `git commit` o `git push`:

### Paso 1: Verifica la Rama
Ejecuta:
```bash
git branch
```

**Debe mostrar:** `* <rama-actual>` (cualquier rama excepto main)

Si estás en `main`, detén el trabajo y cambia de rama:
```bash
git checkout <nombre-de-la-rama-de-la-tarea>
```

**Por qué:** Nunca trabajas directamente en `main` (es la rama de producción). Siempre usas una rama de tarea, confirmando que sea la rama correcta para lo que haces ahora.

### Paso 2: Revisa los Cambios
Ejecuta:
```bash
git status
git diff
```

**Verifica:**
- `git status` debe mostrar SOLO los archivos que pediste que modificara (nada extra, nada accidental)
- `git diff` debe mostrar solo cambios intencionales
- No hay archivos `node_modules/`, `__pycache__/`, `.env`, o archivos temporales
- No tocaste `.agents/` (excepto agregar skills en `.agents/skills/`)
- No tocaste `.devcontainer/`
- No tocaste `BRIEFING.md` o `company-choice.md`

Si algo está mal, stashea o revierte:
```bash
git checkout -- <archivo>  # revierte un archivo
git reset HEAD <archivo>   # desestadía un archivo
```

### Paso 3: Comprueba y Ejecuta Tests
**Si la carpeta donde trabajaste tiene tests**, ejecútalos:

```bash
# Si es Node (uis/, services/ en JS/TS):
npm test  # o pnpm test

# Si es Python (services/, agents/, data/ en Python):
pytest
```

**Si hay linters o formateo:**
```bash
npm run lint  # o pnpm lint
npm run format  # si existe
```

**Regla:** No comiteas código que no pasa sus pruebas. Si fallan tests, arréglalos primero.

### Paso 4: Actualiza memory-bank/progress.md
Archivo: `memory-bank/progress.md`

Busca la sección **"✅ Hecho"** (dentro de "Estado Actual").

Agrega una fila a la tabla con:
- **Entregable:** nombre corto (ej: "AGENTS.md", "ubicacion-y-estructura.md")
- **Descripción:** qué contiene el archivo o qué cambios hiciste
- **Estado:** ✅ Completo

Ejemplo de lo que agregues:
```
| **.agents/rules/ubicacion-y-estructura.md** | Regla sobre ubicación de código, no crear apps paralelas | ✅ Completo |
```

**Por qué:** Mantiene un registro en vivo de qué está hecho en este hito.

### Paso 5: Redacta el Mensaje de Commit
Escribe el mensaje **en español**, con este formato:

```
<Tipo>: <descripción corta en presente>

<Descripción larga si es necesaria>

<Archivo o carpeta principal>
```

**Tipos válidos:**
- `Feat:` — nueva funcionalidad (nuevo archivo, API, agente, etc.)
- `Fix:` — corrección (bug, typo, error de lógica)
- `Docs:` — documentación (README, AGENTS.md, reglas, etc.)
- `Refactor:` — reorganización sin cambio de comportamiento
- `Test:` — tests o cobertura
- `Chore:` — tareas menores (actualización de deps, cleanup)

**Ejemplos para TrackFlow:**
```
Docs: Crear AGENTS.md con instrucciones del agente

Incluye 5 secciones:
- Al iniciar cada sesión (orden de lectura)
- Flujo antes de commit (pasos obligatorios)
- Lo que no se puede tocar sin confirmación
- Tabla de rutas de código
- Cuándo detenerse y preguntar

memory-bank/AGENTS.md
```

```
Feat: Crear regla sobre ubicación y estructura de código

Garantiza que el código vive en el lugar correcto,
no se crean apps paralelas y se respeta la estructura.

.agents/rules/ubicacion-y-estructura.md
```

**Sempre incluye el trailer:**
```
Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>
```

### Paso 6: Pide Confirmación
Antes de hacer `git commit` o `git push`, **muestra:**
1. El rama actual (`git branch`)
2. Los archivos que vas a commitear (`git status`)
3. El mensaje de commit propuesto

Luego pregunta: **"¿Procedo con commit?"**

Espera confirmación explícita antes de ejecutar:
```bash
git commit -m "..."
git push origin memory-bank
```

---

## 3. Lo Que NO Se Puede Tocar Sin Confirmación Explícita

**Estos archivos/carpetas son restrictos.** Si necesitas modificarlos, pregunta primero:

| Archivo/Carpeta | Razón | Acción |
|--|--|--|
| `BRIEFING.md` | Definición oficial de TrackFlow, dominio, problemas | 🚫 NO tocar. Si hay error, pregunta |
| `company-choice.md` | Propuesta inicial de agentes por departamento | 🚫 NO tocar. Si hay error, pregunta |
| `.devcontainer/devcontainer.json` | Stack tecnológico: Python 3.12, Node 22, etc. | 🚫 NO tocar. Si hay que cambiar, pregunta |
| `.agents/` (excepto `.agents/skills/`) | Configuración del agente Copilot, reglas | 🚫 NO tocar. Crear skills está permitido |
| `README.md` y `README.es.md` (raíz + plantilla) | Guías de estructura del monorepo | 🚫 NO tocar. Son plantillas |
| `uis/website/` | Web del Hito 1, ya fusionada en main | 🚫 NO tocar. Es histórico |
| `uis/website/BRIEFING.md` (si existe) | Documento de marca/textos de web | 🚫 NO tocar |
| Rama `main` | Rama de producción | 🚫 NUNCA pushear directamente. Solo PR |
| `.git/` | Historial de Git | 🚫 NUNCA tocar |

**Si necesitas cambiar algo de esta lista:**
1. Explica por qué
2. Muestra exactamente qué quieres cambiar
3. Espera confirmación explícita ("Sí, adelante")

---

## 4. Dónde Va el Código de Producto

**Consulta esta tabla siempre que no estés seguro de dónde debe ir un archivo.**

| Tipo de Código | Ruta | Ejemplo | Estado |
|--|--|--|--|
| **Frontend público (web de TrackFlow)** | `/uis/website/` | Home, tracking público, landing, sign-up | ✅ Hito 1 (en main) |
| **Frontend interno (backoffice)** | `/uis/backoffice/` | Dashboard ops, panel CEO, portal RR.HH. | ⏳ Por crear |
| **APIs / Backend** | `/services/` | Endpoints inventario, transportistas, devoluciones | ⏳ Por definir |
| **Agentes IA del negocio** | `/agents/<nombre>/` | support-agent/, onboarding-agent/ | ⏳ Por crear |
| **Transformación de datos** | `/data/pipelines/` | Ingesta de pedidos, sincronización inventario | ⏳ Por definir |

### Restricción Crítica: No Crear Apps Paralelas

**❌ NO hagas esto:**
```
uis/website-v2/              ← INCORRECTO
uis/website-backup/          ← INCORRECTO
services/api-v2/             ← INCORRECTO
services/inventory-api/      ← INCORRECTO (si services/ no existe aún)
agents-v2/                   ← INCORRECTO
```

**✅ HAZ ESTO EN CAMBIO:**
1. Pregunta dónde debe ir
2. Usa la carpeta oficial (`/uis/backoffice/`, `/services/`, `/agents/`)
3. Si la carpeta no existe, créala solo si está documentada en un README o techContext.md

---

## 5. Cuándo Detenerse y Preguntar

**Pausa el trabajo y pregunta si:**

### ❓ Falta Información
- El BRIEFING no explica un departamento o proceso que necesitas
- El techContext no aclara dónde debe ir un archivo
- El progress.md no dice qué está hecho y qué no
- No hay README en la carpeta donde vas a trabajar

**Acción:** Pregunta "¿Qué información me falta para...?"

### ❓ Hay Conflicto con el BRIEFING
- La tarea dice "crear API de devoluciones" pero el BRIEFING dice que las devoluciones se aprueban manualmente (decisión pendiente)
- Se pide un agente en `/agents/` pero el progress.md no lo menciona
- La tarea entra en conflicto con una restricción documentada

**Acción:** Señala el conflicto: "Veo que la tarea dice X, pero el BRIEFING/techContext dice Y. ¿Cuál prevalece?"

### ❓ Hay Que Borrar, Renombrar o Mover Archivos Existentes
- "Voy a borrar `uis/website/legacy/`"
- "Voy a renombrar `/services/api/` a `/services/core-api/`"
- "Voy a mover `agents/support-agent/` a `/agents/support/`"

**Acción:** Pregunta "¿Borro/renombro X?"

### ❓ Hay Que Cambiar Archivos Restrictos
- Necesitas agregar una new feature flag a `.devcontainer/`
- Necesitas cambiar el orden de lectura en BRIEFING.md
- Necesitas modificar una regla en `.agents/rules/`

**Acción:** Pregunta "¿Puedo cambiar X? Aquí está el diff..."

### ❓ No Está Claro Dónde Va un Archivo
- Se pide "crear un dashboard de telemetría" pero no sé si es `/uis/backoffice/telemetry/` o `/services/telemetry/`
- Se pide "script de seed data" pero no sé si va en `/scripts/` o `/data/pipelines/`

**Acción:** Pregunta "¿Dónde debe ir esto? ¿En [opción 1] o [opción 2]?"

### ❓ Se Pediría Crear una Carpeta Nueva
- La tarea dice "crear `/services/inventory-api/`" pero no hay README de services que lo mencione
- La tarea dice "crear `/uis/dashboards/`" pero no aparece en techContext.md

**Acción:** Pregunta "¿Creo la carpeta `/services/inventory-api/`? ¿Es coherente con el plan?"

---

## Resumen Rápido

| Cuando | Acción |
|--|--|
| **Inicio de sesión** | Lee projectbrief → techContext → progress → rules → README local |
| **Antes de cada commit** | Verifica rama → revisa cambios → tests → actualiza progress → pide confirmación |
| **Durante el trabajo** | Consulta techContext.md para rutas, lee el README de la carpeta donde trabajas |
| **Si algo no está claro** | Detén y pregunta — no inventes soluciones |
| **Si necesitas commitear** | Muestra rama, archivos, mensaje y pide "¿Procedo?" |

---

**Creado:** Hito "Ingeniería Impulsada por IA" — rama `memory-bank`

**Vigencia:** Desde la creación de este archivo hasta que se merge a `main` y se actualice la siguiente sección de AGENTS.md.

