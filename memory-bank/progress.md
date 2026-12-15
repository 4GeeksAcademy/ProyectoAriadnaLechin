# Progreso del Hito "Ingeniería Impulsada por IA"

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

---

### ⏳ Por Hacer

| Entregable | Descripción | Dependencia |
|--|--|--|
| **.agents/skills/<nombre>/SKILL.md** | Primera skill piloto: descripción, cuándo usarla, ejemplos, expected inputs/outputs | Anterior |
| **PR de este hito a main** | Merge de la rama memory-bank con toda la documentación del hito (Ingeniería IA) | Anterior + todas las anteriores |

---

## Próximos Pasos

### Fase 1: Definir Instrucciones y Reglas (Hito Actual)
1. Escribir `.agents/AGENTS.md` con:
   - Qué archivos leer primero (BRIEFING → techContext → projectbrief)
   - Restricciones clave (no crear apps paralelas, respetar estructura)
   - Workflow antes de hacer commit (write code → test → doc → check rules)
   - Qué temas requieren confirmación previa (decisiones de arquitectura, cambios en infra, etc.)

2. Crear `.agents/rules/` con:
   - Convenciones de naming (archivos, funciones, variables)
   - Estructura de módulos esperada
   - Estándares de testing (qué testear, dónde, cobertura mínima)
   - Logging y observabilidad
   - Documentación esperada (READMEs, docstrings, comentarios)
   - Formato de commits y PRs

3. Crear primera skill piloto en `.agents/skills/` (ej: "data-analysis", "code-review", "api-design"):
   - Descripción clara de cuándo usarla
   - Ejemplos de entrada/salida
   - Referencias a herramientas o librerías

### Fase 2: Validar Infraestructura (Hito Próximo)
4. Revisar `.devcontainer/devcontainer.json`: asegurar que trae todo lo necesario
5. Crear `docker-compose.yml` local si falta (para dev local)
6. Documentar cómo ejecutar tests, linters, formateo localmente

### Fase 3: Validar Primera Implementación
7. Crear agente de código piloto en `/agents/` o skill en `/skills/` como prueba de concepto
8. Que el agente use las instrucciones de `.agents/AGENTS.md` y respete `.agents/rules/`
9. PR de código de producto a `main` siguiendo el flujo definido

### Fase 4: Escalar (Hitos Futuros)
- Una vez validada la infraestructura, el agente IA puede iterar sobre:
  - APIs backend (services/)
  - Frontends (uis/)
  - Pipelines de datos (data/)
  - Agentes de negocio (agents/)
  - Workflows (workflows/)

---

## Rama Actual

**Rama:** `memory-bank`

Contiene la documentación de este hito (memory-bank/, BRIEFING.md, company-choice.md, website fusionada).

Cuando esté completo este hito (memory-bank + AGENTS.md + reglas + skill), se hace PR a `main` para cerrar el hito.

---

## Notas

- **CEO:** Confirmar nombre completo de Thomas (BRIEFING trae dos apellidos distintos)
- **Decisiones pendientes:** ver sección "Por Definir" en `techContext.md`
- **Dos países:** cualquier cambio que afecte a Personas, compliance, integraciones regionales requiere revisar ambos contextos
- **Documentación:** mantener española + inglesa (README.es.md + README.md) en cada carpeta nueva

