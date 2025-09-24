# AGENTS

## 📖 Introducción

Este documento define la configuración y gestión de agentes MCP (Manual Context Protocol) para el proyecto de automatización de pruebas BBVA. Los agentes son componentes especializados que proporcionan capacidades específicas al framework de testing, permitiendo una integración completa entre navegación manual, desarrollo de código y ejecución automatizada.

## 🎯 Propósito y Objetivos

### Propósito Principal

Configurar y gestionar agentes MCP especializados para:

- **Navegación manual previa**: Validación de flujos antes de automatizar
- **Consulta de documentación**: Acceso a mejores prácticas de Playwright
- **Desarrollo de código**: Generación de tests robustos y mantenibles
- **Gestión de evidencia**: Captura y documentación automática de resultados

### Objetivos Específicos

1. **Garantizar calidad**: Todos los tests pasan por navegación manual previa
2. **Seguir mejores prácticas**: Uso obligatorio de Context7 para documentación actualizada
3. **Mantener trazabilidad**: Evidencia completa de cada ejecución
4. **Optimizar tiempo**: Flujo estructurado y reproducible

## 🔧 Agentes MCP Configurados

### 1. Playwright Browser Agent

**Función**: Navegación manual y validación de flujos

```json
{
  "name": "playwright-browser",
  "type": "mcp",
  "capabilities": [
    "browser_navigation",
    "element_interaction", 
    "screenshot_capture",
    "state_verification"
  ],
  "mandatory_usage": "pre_coding",
  "description": "Agente para navegación manual obligatoria antes de escribir código"
}
```

**Comandos principales**:

- `mcp_playwright_browser_navigate`: Navegar a URL
- `mcp_playwright_browser_click`: Hacer clic en elementos
- `mcp_playwright_browser_type`: Escribir texto
- `mcp_playwright_browser_snapshot`: Capturar estado de página
- `mcp_playwright_browser_take_screenshot`: Capturar evidencia visual

### 2. Context7 Documentation Agent

**Función**: Consulta de documentación y mejores prácticas

```json
{
  "name": "context7-docs",
  "type": "mcp", 
  "capabilities": [
    "documentation_access",
    "best_practices_retrieval",
    "code_examples",
    "pattern_guidance"
  ],
  "mandatory_usage": "pre_coding",
  "description": "Agente para consulta obligatoria de documentación Playwright"
}
```

**Comandos principales**:

- `mcp_context7_resolve-library-id`: Resolver ID de librería
- `mcp_context7_get-library-docs`: Obtener documentación actualizada

### 3. GitHub Integration Agent  

**Función**: Gestión de repositorio y documentación

```json
{
  "name": "github-integration",
  "type": "mcp",
  "capabilities": [
    "repository_management",
    "pull_request_creation", 
    "issue_tracking",
    "evidence_publishing"
  ],
  "mandatory_usage": "post_execution",
  "description": "Agente para gestión de evidencia y documentación en GitHub"
}
```

## 🔄 Flujo de Trabajo de Agentes

### Fase 1: Análisis (Análisis de Requerimientos)

- **Agente activo**: Ninguno específico
- **Objetivo**: Comprender los requerimientos del test
- **Salida**: Especificación clara del caso de prueba

### Fase 2: Navegación Manual (MCP Playwright Browser)

- **Agente activo**: `playwright-browser`
- **Objetivo**: Identificar selectores robustos, patrones de navegación y estructura de UI. **⚠️ CRÍTICO: NO extraer datos para uso en tests automatizados**
- **Requisito**: **OBLIGATORIO** antes de escribir código
- **Salida**: Catálogo de selectores robustos y patrones de navegación (NO datos hardcodeados)

### Fase 3: Consulta de Documentación (Context7)

- **Agente activo**: `context7-docs`
- **Objetivo**: Obtener mejores prácticas y patrones actualizados
- **Requisito**: **OBLIGATORIO** antes de escribir código
- **Salida**: Patrones y ejemplos para implementación

### Fase 4: Desarrollo (Código TypeScript/Playwright)

- **Agente activo**: Ninguno específico (desarrollo directo)
- **Objetivo**: Crear el test automatizado que extraiga datos REALES de la página usando los selectores identificados en la navegación manual
- **Requisito**: Seguir patrones obtenidos de Context7 y usar SOLO selectores/localizadores de la navegación manual
- **⚠️ CRÍTICO**: El test debe extraer datos dinámicamente del DOM real, NO usar valores hardcodeados
- **Salida**: Archivo `.spec.ts` que realiza extracción real de datos

### Fase 5: Ejecución (Playwright Test)

- **Agente activo**: Ninguno específico (ejecución nativa)
- **Objetivo**: Ejecutar test y capturar evidencia
- **Requisito**: **OBLIGATORIO** ejecutar y documentar
- **Salida**: Métricas, screenshots y traces

### Fase 6: Verificación (Validación de Evidencia)

- **Agente activo**: Ninguno específico
- **Objetivo**: Confirmar que toda la evidencia se generó correctamente
- **Requisito**: Screenshot final obligatorio
- **Salida**: Evidencia completa validada

### Fase 7: ScreenShot (Resultado final)

- **Agente activo**: Ninguno específico
- **Objetivo**: Capturar screenshot final de la evidencia
- **Requisito**: **OBLIGATORIO** capturar screenshot final
- **Salida**: Screenshot final guardado

### Fase 8: Documentación (GitHub Integration)

- **Agente activo**: `github-integration`
- **Objetivo**: Crear/actualizar documentación de resultados
- **Requisito**: **OBLIGATORIO** - archivo `testresults.md`
- **Salida**: Documentación completa del proceso

#### 📘 2. Plantilla base para el informe de resultados E2E (testresults.md)

```markdown
# Informe de Resultados de Pruebas E2E Automatizadas

Proyecto: [Nombre del proyecto]  
Fecha de ejecución: [dd/mm/aaaa]  
Entorno: [VSCode / CI / Navegador]  
Comando utilizado: `npx playwright test`  
Navegador: [chromium/firefox/webkit]  
Viewport: 1920x1080

---

## 📊 Resumen General

- Total de pruebas ejecutadas: [número]  
- Pruebas exitosas: [número]  
- Pruebas fallidas: [número]  
- Pruebas con errores: [número]  
- Tiempo total de ejecución: [mm:ss]

---

## 📝 Evidencia Generada

- Screenshot final:  
  - Ruta: `test-results/tc{número}-{descripción}-final.png`
- Video de ejecución:  
  - Ruta: [ruta/video.mp4] (si aplica)
- Trace de ejecución:  
  - Ruta: [ruta/trace.zip] (si aplica)

---

## 🔍 Detalles por Caso de Prueba

### [tc{número}-{descripción}]

- Estado: [✅/❌]
- Pasos ejecutados:
  1. [Descripción paso 1]
  2. [Descripción paso 2]
  3. [Descripción paso 3]
- Selectores clave utilizados:  
  - `[data-testid="..."]`, `[aria-label="..."]`, `[text="..."]`
- Evidencia visual:  
  - ![Screenshot](test-results/tc{número}-{descripción}-final.png)
- Observaciones:  
  - [Notas sobre el flujo, incidencias, etc.]

---

## 🛡️ Validaciones Realizadas

- Verificación de existencia de elementos antes de interacción  
- Extracción dinámica de datos del DOM  
- Validación de estados y contenido real  
- Captura de evidencia visual obligatoria  
- Cumplimiento de patrones Context7 y navegación manual previa

---

## ⚠️ Fallos o Incidencias Detectadas

- [Descripción breve del error 1]  
  - Selector: `[data-testid="..."]`  
  - Paso: [descripción paso]  
  - Análisis/Solución: [causa o sugerencia]

- [Descripción breve del error 2]

---

## ✅ Conclusión

<detalles de las conclusiones finales, recomendaciones, etc.>
```

### Fase 9: Actualizar PR (GitHub Integration)

- **Agente activo**: `github-integration`
- **Objetivo**: Incluir evidencia en el Pull Request
- **Requisito**: **OBLIGATORIO** - incluir screenshot final en el PR
- **Salida**: PR actualizado con evidencia

#### Formato de Pull Request

##### 📸 Inclusión de Screenshot Final en PR

**SIEMPRE** debes incluir en la descripción de la Pull Request el screenshot final de la prueba para verificación visual del reviewer.

**Proceso obligatorio:**

1. **Capturar screenshot final** durante la ejecución del test
2. **Generar URL** del screenshot para incluir en la descripción del PR
3. **Agregar sección de evidencia visual** en el PR con el formato:

```markdown
## 📸 Manual Navigation Evidence

![Test Case Final Screenshot](URL_DEL_SCREENSHOT)

*Screenshot showing final test validation - [descripción específica de lo que se ve en la pantalla]*
```

**Ejemplo de formato requerido:**

```markdown
## 📸 Manual Navigation Evidence

![Real Madrid Cart Verification](https://github.com/user-attachments/assets/d4372907-9564-4e57-ab73-8467a480624e)

*Screenshot showing successful manual navigation - product correctly added to cart with size M, price 100€, and "Completar pedido" button available*
```

##### 📋 Elementos Obligatorios en la Descripción del PR

1. **Solicitud**: [Lista de pasos del caso de prueba de la solicitud]
2. **Título descriptivo** del caso de prueba
3. **Lista de verificaciones** realizadas con checkmarks (✅)
4. **Detalles técnicos** de la implementación
5. **Resultados de ejecución** (tiempo, estado, navegador)
6. **Screenshot final** de la prueba con descripción
7. **Integración con JIRA** mencionando el issue number
8. **Evidencias generadas** (video, trace, screenshots)

## ⚙️ Configuración de Entorno MCP

### Variables de Entorno Requeridas

```bash
# Configuración MCP
MCP_PLAYWRIGHT_ENABLED=true
MCP_CONTEXT7_ENABLED=true
MCP_GITHUB_ENABLED=true

# Configuración Playwright
PLAYWRIGHT_BROWSER=chromium
PLAYWRIGHT_HEADLESS=false
PLAYWRIGHT_VIEWPORT_WIDTH=1920
PLAYWRIGHT_VIEWPORT_HEIGHT=1080
```

### Configuración en playwright.config.ts

```typescript
export default defineConfig({
  // Configuración base...
  use: {
    // Configuración para integración MCP
    viewport: { width: 1920, height: 1080 },
    ignoreHTTPSErrors: true,
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure'
  }
});
```

## 🚫 Restricciones y Validaciones

### Validaciones Obligatorias

1. **No permitir desarrollo sin navegación manual previa**
2. **No permitir código sin consulta a Context7**
3. **No permitir ejecución sin captura de evidencia**
4. **No permitir finalización sin documentación**
5. **⚠️ CRÍTICO: No permitir uso de datos hardcodeados de navegación manual en tests automatizados**
6. **⚠️ CRÍTICO: Verificar que el test extrae datos reales del DOM, no valores simulados**
7. **⚠️ CRÍTICO: Navegación manual SOLO para identificar selectores, NO para obtener datos de prueba**

### Puntos de Control

- ✅ Navegación manual completada
- ✅ Documentación consultada  
- ✅ Test ejecutado exitosamente
- ✅ Screenshot final capturado
- ✅ Documentación generada

## 📊 Métricas y Monitoreo

### Métricas de Agentes

- **Tiempo de navegación manual**: < 5 minutos por test
- **Tiempo de consulta documentación**: < 2 minutos
- **Tiempo de desarrollo**: < 15 minutos por test básico
- **Tiempo de ejecución**: Variable según complejidad
- **Tasa de éxito**: > 95% en primer intento

### Indicadores de Calidad

- **Tests con navegación manual previa**: 100%
- **Tests con consulta Context7**: 100%
- **Tests con evidencia completa**: 100%
- **Tests documentados**: 100%

## 🛠️ Comandos de Gestión

### Verificar Estado de Agentes

```bash
# Verificar disponibilidad de agentes MCP
npm run check-mcp-agents

# Verificar configuración
npm run validate-config
```

### Ejecutar con Agentes

```bash
# Ejecución completa con todos los agentes
npm run test-with-mcp

# Ejecución con navegación manual previa
npm run manual-navigation-test
```

## 📝 Plantillas de Uso

### Prompt para Navegación Manual

```
"Necesito que navegues manualmente usando MCP Playwright browser tools para validar el flujo de [DESCRIPCIÓN] antes de escribir el código del test."
```

### Prompt para Consulta Context7

```
"Consulta Context7 MCP para obtener las mejores prácticas de Playwright sobre [TEMA ESPECÍFICO] antes de implementar el código."
```

### Prompt para Desarrollo Completo

```
"Desarrolla el test e2e para [CASO DE PRUEBA] siguiendo el flujo obligatorio: 1) Navegación manual MCP, 2) Consulta Context7, 3) Desarrollo, 4) Ejecución, 5) Evidencia, 6) Documentación."
```

## 🔧 Troubleshooting

### Problemas Comunes

1. **Agente MCP no disponible**: Verificar configuración de entorno
2. **Context7 sin respuesta**: Comprobar conexión a internet
3. **Navegación manual falla**: Verificar URL y elementos objetivo
4. **Evidencia no se genera**: Revisar permisos de escritura

### Soluciones

```bash
# Reiniciar agentes MCP
npm run restart-mcp

# Limpiar cache
npm run clean-cache

# Verificar logs
npm run check-logs
```

---

Este archivo `AGENTS.md` complementa las instrucciones de `copilot-instructions.md` proporcionando la configuración específica de agentes MCP necesarios para el flujo de trabajo de automatización de pruebas BBVA.
