# ubicacion-y-estructura.md

**Alcance de aplicación:** ⚙️ Siempre activa

---

## Resumen

Esta regla garantiza que todo código de producto vive en el lugar correcto del monorepo, respeta la estructura esperada y **no crea carpetas paralelas de apps**.

**Aplica a:** Cualquier nuevo archivo, carpeta o módulo que se agregue.

---

## Regla 1: Leer el README de la Carpeta Destino Antes de Crear Algo

**Obligatorio:** Antes de crear un archivo nuevo en cualquier carpeta, **lee el `README.md` o `README.es.md` de esa carpeta**.

Dónde está:
- Para trabajar en `/uis/website/` → lee `uis/website/README.md` (o `README.es.md` si existe)
- Para trabajar en `/services/` → lee `services/README.md` (o `README.es.md` si existe)
- Para trabajar en `/agents/` → lee `agents/README.md` (o `README.es.md` si existe)
- Para trabajar en `/data/` → lee `data/raw/README.md`, `data/pipelines/README.md`, etc. (o `.es.md` si existe)

Qué contiene cada README:
- Responsabilidad de la carpeta (qué va ahí, qué no)
- Estructura esperada de subcarpetas
- Convenciones específicas (naming, imports, tests)
- Cómo ejecutar, testear, desplegar
- Integración con otras capas

**Si el README no existe:** Crea uno siguiendo la plantilla de la raíz (`README.md` + `README.es.md`).

---

## Regla 2: Usar la Tabla de Rutas de memory-bank/techContext.md

**Referencia obligatoria:** `memory-bank/techContext.md` contiene una tabla **"Dónde va el código de producto"** con 5 tipos de código:

| Tipo | Ruta | Restricción |
|--|--|--|
| Frontend público | `/uis/website/` | ✅ Hito 1 ya existe |
| Frontend interno | `/uis/backoffice/` | Por crear |
| Backend / APIs | `/services/` | Por definir |
| Agentes IA | `/agents/<nombre>/` | Por crear |
| Transformación datos | `/data/pipelines/` | Por definir |

**Regla:** Consulta esta tabla **siempre** que no estés 100% seguro de dónde va un archivo.

**Ejemplos:**
- "Necesito crear un endpoint de inventario" → va en `/services/`
- "Necesito crear un dashboard interno" → va en `/uis/backoffice/`
- "Necesito crear un agente de soporte" → va en `/agents/support-agent/`
- "Necesito limpiar datos de pedidos" → va en `/data/pipelines/`

---

## Regla 3: NO Crear Carpetas Paralelas de Apps

**Prohibido:** Crear versions paralelas, backups, o "alternativas" de apps.

❌ **Ejemplos de lo que NO se puede hacer:**

```
uis/website-v2/              ← INCORRECTO
uis/website-backup/          ← INCORRECTO
uis/website-dev/             ← INCORRECTO
uis/app/                     ← INCORRECTO (si website ya existe)
services/api/                ← INCORRECTO (ej: si luego crean services/core-api/)
services/api-v2/             ← INCORRECTO
services/inventory-api/      ← INCORRECTO (a menos que sea una subcarpeta de services/)
agents/agent-v2/             ← INCORRECTO
agents-backup/               ← INCORRECTO
```

✅ **Lo correcto:**

```
uis/website/                 ← app pública
uis/backoffice/              ← app interna
services/                    ← APIs del backend (una sola)
services/inventory/          ← subcarpeta dentro de services (si tiene sentido)
agents/support-agent/        ← agente específico
agents/onboarding-agent/     ← otro agente
```

**Por qué:** Genera confusión sobre cuál es la "versión oficial", fragmenta el código y hace el monorepo inmanejable.

**Si necesitas hacer cambios a un código existente:**
1. Modifica la carpeta oficial directamente
2. Haz los cambios en la rama
3. Crea tests para validar
4. Haz commit en la rama (que se merge en PR)

**Si necesitas hacer un experimento paralelo:**
1. Crea una rama temporal (`feature/experiment-xyz`)
2. Trabaja ahí sin afectar `memory-bank`
3. Cuando esté listo (o descartado), merge o delete

---

## Regla 4: Respetar la Separación .agents/ vs /agents

**No confundas estos lugares:**

| Ubicación | Propósito | Quién la usa | Contenido |
|--|--|--|--|
| `.agents/` | Configuración del agente Copilot de código | El agente IA de código (tú, si eres un agente) | Instrucciones (AGENTS.md), reglas, skills para el agente |
| `/agents/` | Código de producto: agentes IA del negocio | Departamentos de TrackFlow | Agentes ejecutables (support-agent, onboarding-agent, etc.) |
| `.agents/skills/` | Skills que el agente Copilot usa para trabajar | Referencia durante desarrollo | Capacidades reutilizables del agente de código |
| `/skills/` | Skills reutilizables para agentes del negocio | Agentes en `/agents/` | Librerías/módulos de IA del negocio |

**Regla:** 
- Si estás trabajando en **instrucciones, reglas o documentación del agente de código** → va en `.agents/`
- Si estás creando **un agente IA que resuelve un problema de TrackFlow** → va en `/agents/`

**Ejemplos:**
- "AGENTS.md (en la raíz)" → instrucciones del agente ✅
- ".agents/rules/ubicacion.md" → reglas que el agente debe seguir ✅
- ".agents/skills/data-analysis/SKILL.md" → capacidad que el agente usa ✅
- "/agents/support-agent/main.py" → agente que responde soportes de TrackFlow ✅
- "/skills/rag-search/main.py" → skill que usan los agentes del negocio ✅

---

## Regla 5: Crear Carpetas Solo Si Están Documentadas

Antes de crear una carpeta nueva (ej: `services/inventory/`, `agents/returns-agent/`), **verifica:**

1. ¿Aparece mencionada en algún README? (raíz, o de la carpeta padre)
2. ¿Está indicada en memory-bank/techContext.md?
3. ¿Entra en una de las 5 categorías de "Dónde va el código"?

**Si la respuesta a todas es SÍ:** Adelante, crea la carpeta.

**Si alguna es NO:** Pregunta antes.

**Ejemplo:**
- Quiero crear `/services/inventory-api/` para los endpoints de inventario
  - ¿Aparece en `/services/README.es.md`? → No (hipotético)
  - ¿Está en techContext.md? → Sí, en la tabla de rutas bajo "Backend / APIs"
  - ¿Entra en las 5 categorías? → Sí, es backend
  - **Acción:** Pregunta "¿Creo `/services/inventory-api/`? ¿Es el lugar correcto?"

---

## Checklist Antes de Crear Algo Nuevo

Úsalo cada vez que vayas a crear un archivo o carpeta:

```
☐ Leí el README.md o README.es.md de la carpeta destino
☐ Consulté la tabla "Dónde va el código" en techContext.md
☐ Verifiqué que la ruta está permitida (no es una "app paralela")
☐ Respeta la separación .agents/ vs /agents
☐ La carpeta está documentada (en README o techContext)
☐ No hay otra carpeta similar (ej: no crear website-v2 si ya existe website)
☐ Si es una carpeta nueva, creo un README.md + README.es.md en ella (prioridad a README.md)
```

---

## Si Algo Está Mal

**Si creasteis algo que viola esta regla:**

1. `git status` y `git diff` para ver qué creaste
2. Pregunta: "He creado X en la ruta Y, ¿es correcto?"
3. Si la respuesta es no, `git checkout` o `git rm` para deshacer
4. Vuelve a crear en la ruta correcta

---

**Creado:** Hito "Ingeniería Impulsada por IA" — rama `memory-bank`

