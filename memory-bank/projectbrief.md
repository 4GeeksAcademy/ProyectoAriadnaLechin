# TrackFlow — Resumen Ejecutivo para Agentes IA

## ¿Qué es TrackFlow?

TrackFlow es una empresa de entrega de última milla y gestión de almacenes fundada en 2009 en Los Ángeles, Estados Unidos. Opera en dos mercados — Los Ángeles (Estados Unidos) y Zaragoza (España) — con aproximadamente 130 empleados y una facturación anual de alrededor de 9 millones de euros.

**Propuesta de valor:** TrackFlow almacena, prepara, empaqueta y distribuye productos para marcas de e-commerce a través de una red de transportistas, resolviendo para ellas el problema completo de la logística — desde que se hace un pedido hasta que se entrega o se devuelve.

---

## Estructura Organizativa

TrackFlow está dirigida por **Thomas (CEO)**, con base en Los Ángeles. La oficina tecnológica está en Zaragoza, España, donde trabajan el CTO Andrés Kim y la mayor parte del equipo técnico.

*Nota: El BRIEFING menciona dos apellidos distintos para el CEO; confirmar nombre completo.*

### Los 7 Departamentos Principales

| Departamento | Responsable | Equipo | Rol |
|--|--|--|--|
| **Operaciones de Almacén** | Ana Whitfield | ~70 operarios | Almacenamiento, picking, empaque, envíos |
| **Última Milla / Transportistas** | Carlos Vega | 6 coordinadores | Coordina 8 transportistas (UPS, FedEx, DHL, MRW, SEUR, +2 locales) |
| **Logística Inversa** | Sofía Ramos | 5 personas | Gestiona devoluciones (18–25% del volumen) |
| **Experiencia del Cliente** | Valentina Cruz | 15 agentes | Atención B2B (marcas) + B2C (consumidores finales) |
| **Comercial** | Miguel Torres | 8 personas | Account managers, desarrollo de negocio, renovaciones |
| **Personas / RR.HH.** | Rafael Sanz | 3 personas | Contratación, incorporación, dos marcos legales (US + España) |
| **Tecnología** | Andrés Kim (CTO) | 7 personas | Desarrollo, operaciones, integraciones |

---

## Problemas Principales

### Operaciones de Almacén
- Dos almacenes (LA + Zaragoza) con sistemas distintos — sin visibilidad conjunta del inventario
- Pedidos llegan por correo en formatos distintos y se transcriben a mano
- Picking con listas impresas en papel; discrepancias frecuentes

### Última Milla / Transportistas
- Asignación de transportista manual para cada envío
- Seguimiento de paquetes obliga a consultar uno por uno los portales de cada transportista
- Sin datos históricos de rendimiento (tasa de entrega a tiempo, incidencias, costes)

### Logística Inversa
- Devoluciones (18–25% del volumen): cada una pasa por revisión manual
- Inspección subjetiva e inconsistente; sin visibilidad de patrones

### Experiencia del Cliente
- 80% de consultas son repetitivas (seguimiento, estado de devoluciones)
- Sin sistema de tickets unificado; sin base de conocimiento
- Cobertura nula fuera de horario de oficina

### Comercial
- Seguimiento de clientes en hojas de cálculo personales y cadenas de correo (sin CRM)
- Informes a clientes generados manualmente cada mes
- Sin visibilidad de qué clientes corren riesgo de no renovar

### Personas / RR.HH.
- Contratación e incorporación por correo con PDFs distintos por país
- Accesos a sistemas internos tardan días
- Consultas sobre vacaciones/políticas se responden de forma inconsistente
- Sin indicadores de Personas (plantilla, rotación, tiempo de contratación) por país

### Tecnología
- Arquitectura heredada: dos sistemas de almacén, ERP de principios de 2010, integraciones ad-hoc
- Sin telemetría centralizada; errores se comunican por WhatsApp
- Despliegues tardan 1–2 semanas

### Dirección Ejecutiva
- CEO recibe informe consolidado que sus directores preparan manualmente cada domingo (3–4 horas por director)
- Datos con antigüedad de 1–2 días
- Sin visión unificada del negocio por país

---

## TrackFlow Tech: El Mandato

Thomas ha creado una unidad interna llamada **TrackFlow Tech** con un mandato claro:

> **Construir los sistemas, integraciones y automatizaciones inteligentes que permitan a TrackFlow funcionar como la empresa logística moderna que necesita ser.**

---

## ¿Qué Problema Resuelve Este Proyecto?

Este hito ("Ingeniería impulsada por IA") construye la **infraestructura de código de producto** que un agente IA de código puede ampliar de forma segura y consistente:

- Estructura del monorepo clara (uis → frontends, services → backends, agents → IA, etc.)
- Documentación de dominio (BRIEFING, contexto técnico)
- Reglas de código y guías para el agente (AGENTS.md, .agents/rules)
- Primera skill piloto en `.agents/skills/`

Esto permite que, en hitos futuros, un agente IA de código pueda:
1. Leer las instrucciones y el contexto
2. Implementar features nuevos (APIs, frontends, agentes, pipelines)
3. Respetar las restricciones y la arquitectura
4. Crear tests y documentación
5. Proponer PRs listas para revisar

---

## Resumen Ejecutivo para Prompts

**Empresa:** TrackFlow (última milla + gestión de almacenes, 2 países, ~130 personas, €9M/año)

**Problema central:** sistemas heredados sin visibilidad, procesos manuales, decisiones con datos atrasados

**Visión:** unificar inventario, automatizar transportistas, inteligencia en devoluciones, autoservicio de cliente, dashboards en tiempo real

**Contexto técnico:** Monorepo con frontends (uis/), backends (services/), datos (data/), agentes (agents/), skills (.agents/skills/), workflows (workflows/), infraestructura (infra/)

