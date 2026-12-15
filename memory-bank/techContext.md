# Contexto Técnico de TrackFlow

## Stack Tecnológico

Del `.devcontainer/devcontainer.json`:

| Componente | Versión | Rol |
|--|--|--|
| **Python** | 3.12 | Backend, pipelines, agentes IA |
| **Node.js** | 22 | Frontends, herramientas de build |
| **pnpm** | latest | Package manager de Node |
| **uv** | latest | Package manager de Python (alternativa a pip/poetry) |
| **Docker** | docker-out-of-docker | Contenedores en dev y producción |
| **GitHub CLI** | installed | Automatización con GitHub (PRs, issues, workflows) |
| **Jupyter Lab** | included | Notebooks interactivos (Python 3.12) |

**Puertos reenviados en devcontainer:** 3000, 8000, 5678

---

## Estructura del Monorepo

```
ProyectoAriadnaLechin/
├── README.es.md              # Guía de carpetas (esta es la plantilla)
├── BRIEFING.md               # Definición de la empresa
├── company-choice.md         # Propuesta inicial de agentes por departamento
├── memory-bank/              # Este directorio: documentación para agentes IA
│   ├── projectbrief.md       # Qué es TrackFlow, departamentos, problemas
│   ├── techContext.md        # Este archivo: stack, estructura, restricciones
│   └── progress.md           # Qué está hecho, qué falta, próximos pasos
│
├── .agents/                  # Configuración del agente Copilot de código
│   ├── AGENTS.md             # Instrucciones para el agente (qué leer, pasos, restricciones)
│   ├── rules/                # Reglas de código (naming, testing, commits)
│   └── skills/               # Skills reutilizables por el agente
│       └── <skill-name>/
│           └── SKILL.md      # Descripción de la skill
│
├── uis/                      # Frontends: website (pública), backoffice (interna), dashboards
│   ├── website/              # Web pública (Hito 1, ya fusionada en main)
│   ├── backoffice/           # App interna para operadores, managers, CEO
│   └── README.es.md
│
├── services/                 # APIs y workers backend
│   └── README.es.md
│
├── data/                     # Datasets, pipelines, transformaciones
│   ├── raw/                  # Datos fuente
│   ├── pipelines/            # ETL/ELT jobs
│   ├── process/              # Salidas limpias
│   ├── eval/                 # Conjuntos de evaluación
│   └── README.es.md
│
├── agents/                   # Agentes de IA del negocio (soporte, onboarding, etc.)
│   ├── _template/            # Plantilla para nuevos agentes
│   └── README.es.md
│
├── skills/                   # Skills reutilizables para agentes del negocio
│   └── README.es.md
│
├── mcps/                     # Servidores MCP (conexión entre modelos e integración con tools)
│   └── README.es.md
│
├── workflows/                # Orquestación (n8n, automatizaciones)
│   └── README.es.md
│
├── packages/                 # Librerías compartidas (@repo/shared-types, etc.)
│   ├── shared/               # Tipos TypeScript
│   └── README.es.md
│
├── shared/                   # Esquemas, plantillas, assets sueltos (no librerías)
│   └── README.es.md
│
├── docs/                     # Documentación de arquitectura, ADRs
│   └── README.es.md
│
├── infra/                    # Docker, Terraform, despliegue, CI/CD
│   └── README.es.md
│
├── scripts/                  # Scripts de ayuda (seed data, migraciones, etc.)
│   └── README.es.md
│
├── internal/                 # CLIs robustas, herramientas internas de desarrollo
│   └── README.es.md
│
└── docker-compose.yml        # Orquestación local de servicios
```

---

## Dónde Va el Código de Producto

### Tabla de Rutas

| Tipo de Código | Ruta | Ejemplo |
|--|--|--|
| **Frontend público** | `/uis/website/` | Web de TrackFlow, landing, tracking público |
| **Frontend interno** | `/uis/backoffice/` | Dashboard de ops, panel de CEO, portal de RR.HH. |
| **Backend / API** | `/services/` | Endpoints de inventario, transportistas, devoluciones |
| **Agentes IA de negocio** | `/agents/<nombre>/` | support-agent/, onboarding-agent/ |
| **Pipelines de datos** | `/data/pipelines/` | Ingesta de pedidos, sincronización de inventario |

### Restricciones Importantes

- **No se crean otras carpetas de apps paralelas** (ej: no crear `uis/website-v2/`, `services/api-v2/`)
- **`.agents/` ≠ `/agents`**
  - `.agents/` → configuración del agente Copilot de código (instrucciones, reglas, skills para el agente)
  - `/agents` → código de producto (agentes IA del negocio que resuelven problemas de TrackFlow)
- **Mismo para skills:**
  - `.agents/skills/` → skills que el agente Copilot utiliza mientras desarrolla
  - `/skills/` → skills del negocio (reutilizables por agentes de negocio en `/agents/`)

---

## Decisiones Arquitectónicas y Restricciones

### Definidas

- Dos países, dos idiomas (español + inglés), dos marcos legales → cualquier cambio en Personas/RR.HH. requiere revisar ambos contextos
- Monorepo único (no repos separados por servicio)
- Estructura de carpetas clara: cada capa tiene responsabilidad

### Por Definir

- Arquitectura de backend
- Pipeline de datos
- Base de datos (cuáles, dónde, sincronización entre países)
- Autenticación y autorización (single sign-on, roles, 2FA)
- Telemetría y observabilidad (logging, tracing, monitoring centralizado)
- Despliegue (Kubernetes, Docker Swarm, cloud provider, on-premise)

---

## Convenciones del Repositorio

Todos los README (raíz + cada carpeta) están en español e inglés:
- `README.es.md` → español
- `README.md` → inglés

Commits incluyen el trailer:
```
Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>
```

---

## Cómo Usar Este Documento

**Para agentes IA de código:**
1. Lee `memory-bank/projectbrief.md` para entender qué es TrackFlow
2. Lee este documento (`techContext.md`) para entender dónde va cada código
3. Lee `.agents/AGENTS.md` para saber qué puedes hacer y qué no
4. Lee `.agents/rules/` antes de escribir código nuevo

**Para desarrolladores humanos:**
1. Consulta este documento cuando dudes de dónde debe ir un archivo
2. Respeta las restricciones de "No se crean otras carpetas de apps"
3. Usa la tabla "Dónde va el código" como referencia

