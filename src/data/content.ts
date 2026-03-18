// ============================================================
// CODEX IA — Contenido completo (marzo 2026)
// Ortografía con tildes y acentos correctos
// ============================================================

export type PromptExample = {
  id: string;
  titulo: string;
  descripcion: string;
  prompt: string;
  porque: string;
  nivel: "basico" | "intermedio" | "avanzado";
  ia: "claude" | "cualquiera" | "chatgpt" | "copilot";
  tags: string[];
};

export type Seccion = {
  id: string;
  titulo: string;
  subtitulo: string;
  icono: string;
  color: string;
  intro: string;
  prompts: PromptExample[];
};

export type TecnicaPrompting = {
  nombre: string;
  descripcion: string;
  ejemplo: string;
  cuando: string;
};

// ============================================================
// SECCIONES POR ÁREA DE INVESTIGACIÓN
// ============================================================

export const seccionesInvestigacion: Seccion[] = [
  {
    id: "optimizacion",
    titulo: "Optimización Matemática",
    subtitulo:
      "Combinatoria, multiobjetivo, metaheurísticas, programación lineal entera mixta y matheurísticas",
    icono: "TrendingUp",
    color: "from-emerald-400 to-teal-500",
    intro:
      "La IA transforma cada fase del ciclo de investigación en optimización: desde la formulación rigurosa de modelos hasta la generación de código para solvers comerciales (Gurobi 11, CPLEX 22.1), el diseño de metaheurísticas híbridas, la creación de benchmarks con perfiles de rendimiento de Dolan-Moré, y la redacción de manuscritos para revistas como EJOR, Computers & Operations Research o INFORMS Journal on Computing. Claude (especialmente con pensamiento extendido activado) es particularmente fuerte en razonamiento matemático paso a paso y puede generar formulaciones MIP completas con código funcional.",
    prompts: [
      {
        id: "opt-1",
        titulo: "Formular un modelo de optimización desde lenguaje natural",
        descripcion:
          "Transforma una descripción informal en un modelo matemático riguroso con implementación ejecutable",
        prompt: `Actúa como un investigador sénior en investigación de operaciones con experiencia publicando en EJOR y Computers & OR. Tengo el siguiente problema práctico:

[DESCRIBE TU PROBLEMA AQUÍ — ejemplo: Una empresa colombiana de distribución de alimentos opera desde 3 centros de acopio en Antioquia (Medellín, Rionegro, Apartadó) y debe abastecer 12 puntos de venta con demanda estocástica. Cada centro tiene capacidad limitada de almacenamiento en frío. Los costos de transporte varían según la zona (urbana/rural) y el tipo de vehículo (refrigerado/seco). Debo minimizar el costo total respetando ventanas de tiempo de entrega y vida útil del producto.]

Por favor, desarrolla lo siguiente con rigor académico:

1. **Conjuntos e índices**: define formalmente todos los conjuntos (I, J, K, T...) con su significado
2. **Parámetros**: lista cada parámetro con su notación, unidades y dominio (c_ij ∈ ℝ⁺, d_j ~ Normal(μ_j, σ²_j), etc.)
3. **Variables de decisión**: define cada variable, su tipo (binaria, entera, continua) y su interpretación
4. **Función objetivo**: escribe la función con notación matemática formal usando sumatoria/min/max
5. **Restricciones**: numera y nombra cada restricción, agrupa por tipo (capacidad, demanda, flujo, lógicas, temporales)
6. **Clasificación del modelo**: identifica la clase (LP, MIP, MINLP, estocástico) y su complejidad teórica
7. **Análisis de tamaño**: calcula el número de variables y restricciones en función de |I|, |J|, |K|
8. **Enfoques de solución**: recomienda al menos 3 estrategias:
   - Exacto (branch-and-cut con Gurobi 11 / CPLEX 22.1)
   - Heurístico (diseña una heurística constructiva)
   - Matheurístico (fix-and-optimize, RINS, local branching)
9. **Implementación en Python**: genera código completo usando gurobipy (Gurobi 11) con:
   - Parámetros como diccionarios
   - Lazy constraints si aplica
   - Callbacks para logging del gap
   - Exportación del modelo a formato .lp y .mps
10. **Implementación alternativa en PuLP** para quienes no tengan licencia de Gurobi

Incluye comentarios en el código que referencien la restricción matemática correspondiente.`,
        porque:
          "Claude puede manejar la formalización completa porque entiende tanto el lenguaje natural como la notación matemática rigurosa. Al pedir código ejecutable para solvers específicos (Gurobi 11, PuLP), obtienes un modelo verificable. El pensamiento extendido de Claude es ideal para este tipo de razonamiento multi-paso.",
        nivel: "intermedio",
        ia: "claude",
        tags: ["modelado", "MIP", "Gurobi", "PuLP", "formulación"],
      },
      {
        id: "opt-2",
        titulo: "Diseñar una metaheurística híbrida de última generación",
        descripcion:
          "Crea un algoritmo ALNS/VNS/GA híbrido adaptado a la estructura de tu problema específico",
        prompt: `Soy investigador en optimización combinatoria preparando un artículo para una revista Q1 (Scopus). Trabajo en un problema de [TIPO — ejemplo: Vehicle Routing Problem con flota eléctrica heterogénea, estaciones de recarga con tiempos dependientes del estado de carga, y ventanas de tiempo suaves (soft time windows con penalización lineal)].

Características estructurales del problema:
- Espacio de soluciones: [describe la estructura — ejemplo: permutaciones con agrupación]
- Restricciones duras: [lista]
- Restricciones suaves: [lista con función de penalización]
- Tamaño típico de instancias: [n clientes, m vehículos]
- Función objetivo: [mono/multi-objetivo, lexicográfico?]

Necesito diseñar una metaheurística competitiva con el estado del arte. Por favor:

1. **Análisis del paisaje de búsqueda**: discute la rugosidad esperada, presencia de mesetas, correlación fitness-distancia. ¿Qué nos dice esto sobre qué metaheurísticas funcionarán mejor?

2. **Representación de la solución**: diseña una codificación eficiente. Compara al menos 2 representaciones (directa vs. indirecta con decodificador) y justifica tu elección.

3. **Algoritmo principal**: diseña un ALNS (Adaptive Large Neighborhood Search) con:
   - Al menos 6 operadores de destrucción (random, worst, Shaw, cluster, route, historical)
   - Al menos 5 operadores de reparación (greedy, regret-k, probabilístico, savings, ML-guided)
   - Mecanismo de selección adaptativa con segmentos y pesos (roulette wheel con decay)
   - Criterio de aceptación: Simulated Annealing con cooling schedule geométrico + reheating

4. **Intensificación**: integra una búsqueda local con los siguientes movimientos:
   - Intra-ruta: or-opt, 2-opt, reverse
   - Inter-ruta: relocate, swap, cross, GENI
   Usa first-improvement con lista de candidatos

5. **Diversificación**: mecanismo de perturbación cuando se detecte estancamiento (basado en entropía de los operadores o varianza del fitness)

6. **Calibración de parámetros**: diseña un experimento con irace (versión 2024+):
   - Define el espacio de parámetros con rangos justificados
   - Genera el archivo parameters.txt y scenario.txt para irace
   - Propón un budget razonable (# evaluaciones)

7. **Implementación completa en Python** (3.12+):
   - Orientada a objetos, modular
   - Generador de instancias y lector de formatos estándar del área
   - Logging estructurado con métricas por iteración
   - Semillas reproducibles
   - Compatible con multiprocessing para ejecuciones paralelas

8. **Análisis experimental**: diseña el experimento computacional:
   - Instancias benchmark reconocidas en el área
   - Métricas: best, avg, worst, std, RPD, tiempo, # iteraciones al mejor
   - Tests estadísticos: Friedman + post-hoc Wilcoxon con corrección de Holm
   - Tablas en formato LaTeX listas para journal`,
        porque:
          "Claude puede razonar sobre las estructuras del problema y proponer combinaciones sofisticadas de componentes metaheurísticos. Con pensamiento extendido, puede diseñar algoritmos coherentes y completos que siguen las mejores prácticas de la comunidad (ALNS de Ropke & Pisinger, calibración con irace, tests de Friedman).",
        nivel: "avanzado",
        ia: "claude",
        tags: ["ALNS", "metaheurísticas", "irace", "combinatoria", "VRP"],
      },
      {
        id: "opt-3",
        titulo: "Demostración de complejidad computacional",
        descripcion:
          "Analiza la complejidad de un problema nuevo y construye una reducción polinomial rigurosa",
        prompt: `Necesito demostrar la complejidad computacional del siguiente problema de decisión para incluirlo en un artículo de investigación:

**Nombre del problema**: [nombre]
**Entrada**: [describe formalmente la entrada]
**Pregunta**: [¿existe una solución S tal que...?]

Contexto del problema:
[Describe de dónde surge, por qué es interesante, qué variantes se conocen]

Desarrollo la demostración completa:

1. **Pertenencia a NP**:
   - Define el certificado (testigo)
   - Demuestra que es de tamaño polinomial
   - Describe el algoritmo verificador y prueba que corre en tiempo polinomial

2. **NP-dureza** (reducción):
   - Selecciona el problema fuente más apropiado (3-SAT, 3-Partition, Set Cover, Hamiltonian Path, Subset Sum, etc.) y justifica por qué es el mejor candidato para esta reducción
   - Construye la función de transformación f paso a paso
   - Demuestra que f es computable en tiempo polinomial
   - Prueba la dirección "si" (solución del problema fuente → solución del problema destino)
   - Prueba la dirección "solo si" (solución del destino → solución de la fuente)
   - Verifica con un ejemplo pequeño que la reducción funciona

3. **NP-completitud**: concluye uniendo ambas partes

4. **Casos especiales polinomiales**: identifica al menos 2 restricciones que hagan el problema tratable:
   - Estructuras de grafo especiales (árboles, series-paralelo, intervalos)
   - Parámetros fijos (complejidad parametrizada, FPT)
   - Cotas en parámetros numéricos

5. **Inaproximabilidad** (si aplica): ¿hay resultados de hardness of approximation? ¿Se puede demostrar que no existe α-aproximación a menos que P=NP?

6. **Implicaciones algorítmicas**: dado el análisis, ¿qué enfoques de solución son razonables? (branch-and-bound, branch-and-price, metaheurísticas, aproximación)

Escribe todo en estilo de paper académico, con Teoremas, Lemas y Pruebas numerados. Formato LaTeX.`,
        porque:
          "Las demostraciones de complejidad requieren rigor formal absoluto. Claude con pensamiento extendido puede explorar múltiples candidatos de reducción y construir pruebas paso a paso, incluyendo ambas direcciones de la reducción — que es donde muchos investigadores cometen errores.",
        nivel: "avanzado",
        ia: "claude",
        tags: ["complejidad", "NP-completo", "reducción", "LaTeX", "FPT"],
      },
      {
        id: "opt-4",
        titulo: "Framework de benchmarking experimental completo",
        descripcion:
          "Genera un pipeline reproducible para comparación sistemática de algoritmos con perfiles de rendimiento",
        prompt: `Estoy preparando la sección experimental de un artículo sobre [TIPO DE PROBLEMA]. Comparo estos enfoques:
- Solver exacto: Gurobi 11 (modelo MIP con cortes personalizados)
- Mi metaheurística: ALNS con búsqueda local
- Baseline 1: [algoritmo del estado del arte]
- Baseline 2: [otro algoritmo]

Instancias: [describe el benchmark — ejemplo: instancias de Solomon (VRP), instancias de Taillard (scheduling), etc.]

Genera un framework de benchmarking completo en Python 3.12+ que:

1. **Gestión de instancias**:
   - Lector para el formato estándar de [tu benchmark]
   - Generador de instancias aleatorias con control de dificultad
   - Metadata: nombre, tamaño, densidad, características

2. **Motor de ejecución**:
   - Ejecuta cada algoritmo con time limits configurables (30s, 60s, 300s, 600s)
   - Múltiples ejecuciones (10 semillas por instancia)
   - Timeout y manejo de errores robusto
   - Medición precisa de CPU time (no wall clock) con time.process_time()
   - Captura peak memory con tracemalloc

3. **Recolección de métricas**:
   - Valor objetivo (best, average, worst de las 10 ejecuciones)
   - Gap de optimalidad: gap = 100 * (f - f*) / f*
   - RPD (Relative Percentage Deviation) vs mejor conocido
   - Tiempo al mejor (time-to-best)
   - Convergencia: log del fitness cada 0.1 segundos
   - Feasibility check automático

4. **Análisis estadístico**:
   - Test de Shapiro-Wilk para normalidad
   - Si no normal: Friedman rank test + post-hoc Wilcoxon con corrección de Holm-Bonferroni
   - Si normal: ANOVA + post-hoc Tukey HSD
   - Intervalos de confianza al 95% (bootstrap, 10000 réplicas)
   - Tamaño del efecto (Cohen's d o Vargha-Delaney A-measure)
   - Genera una tabla resumen de p-values

5. **Visualización**:
   - Perfiles de rendimiento de Dolan-Moré (log scale, con intervalo de confianza)
   - Box plots comparativos por grupo de instancias
   - Gráfico de convergencia promedio (con banda de confianza)
   - Heatmap de RPD por instancia × algoritmo
   - Scatter plot: calidad vs. tiempo
   - Todas las figuras en calidad publicación (300 dpi, vectorial SVG/PDF)

6. **Exportación LaTeX**:
   - Tablas con booktabs, siunitx para números, resaltado del mejor valor en negrita
   - Separación por grupo de instancias (small, medium, large)
   - Fila de promedios con RPD

7. **Reproducibilidad**:
   - requirements.txt con versiones exactas
   - Script bash para reproducir todos los experimentos
   - JSON con todos los resultados raw
   - README con instrucciones

Usa: numpy, scipy.stats, pandas, matplotlib, seaborn. Código modular con clases.`,
        porque:
          "Un benchmark mal diseñado puede hundir un paper. Este pipeline implementa las mejores prácticas de la comunidad: perfiles de rendimiento (Dolan-Moré 2002), tests no paramétricos (Friedman + Wilcoxon-Holm, recomendados por Derrac et al. 2011), y múltiples ejecuciones con semillas fijas para reproducibilidad.",
        nivel: "avanzado",
        ia: "claude",
        tags: ["benchmarking", "Dolan-Moré", "Friedman", "reproducibilidad", "LaTeX"],
      },
      {
        id: "opt-5",
        titulo: "Optimización multiobjetivo con análisis de Pareto",
        descripcion:
          "Implementa NSGA-III o MOEA/D y analiza el frente de Pareto con métricas de calidad",
        prompt: `Tengo un problema de optimización con múltiples objetivos conflictivos:
- Objetivo 1: [ejemplo: minimizar costo total de operación]
- Objetivo 2: [ejemplo: minimizar emisiones de CO₂]
- Objetivo 3: [ejemplo: maximizar nivel de servicio]

Variables de decisión: [describe]
Restricciones: [lista]

Implementa un framework completo de optimización multiobjetivo:

1. **Formulación**: escribe el problema multi-objetivo formalmente (min F(x) = (f₁(x), f₂(x), f₃(x)) sujeto a g(x) ≤ 0)

2. **Algoritmo NSGA-III** (para 3+ objetivos, Deb & Jain 2014):
   - Generación de puntos de referencia estructurados en el simplex
   - Non-dominated sorting eficiente (Kung et al.)
   - Selección basada en nichos y distancia perpendicular
   - Operadores de cruce y mutación apropiados para tu representación

3. **Implementación alternativa con pymoo** (framework Python de referencia, v0.8+):
   - Define el problema como subclase de Problem
   - Configura NSGA-III con parámetros apropiados
   - Ejecuta y extrae el frente de Pareto

4. **Métricas de calidad del frente**:
   - Hypervolume (HV) — el indicador más importante
   - Inverted Generational Distance (IGD+)
   - Spacing (distribución)
   - Spread (extensión)
   - Calcula con referencia al frente óptimo conocido (si existe) o al frente combinado

5. **Visualización**:
   - Frente de Pareto 3D interactivo con Plotly
   - Coordenadas paralelas para analizar trade-offs
   - Heatmap de correlación entre objetivos
   - Análisis de sensibilidad: ¿cómo cambia el frente si relajo una restricción?

6. **Toma de decisiones a posteriori**:
   - Método TOPSIS para seleccionar la "mejor" solución del frente
   - Análisis de knee points (punto de máxima curvatura)
   - Genera tabla con 5-10 soluciones representativas y sus trade-offs

Código Python 3.12+ completo, modular, documentado con docstrings.`,
        porque:
          "La optimización multiobjetivo requiere un dominio profundo de conceptos como dominancia de Pareto, métricas de hypervolumen e indicadores de calidad. Claude puede generar implementaciones completas con pymoo y métricas estándar de la comunidad.",
        nivel: "avanzado",
        ia: "claude",
        tags: ["multiobjetivo", "NSGA-III", "Pareto", "pymoo", "hypervolumen"],
      },
    ],
  },
  {
    id: "metodos-numericos",
    titulo: "Métodos Numéricos y EDPs",
    subtitulo:
      "Elementos finitos, métodos de Galerkin, wavelets, ecuaciones diferenciales parciales y sistemas dinámicos",
    icono: "Grid3x3",
    color: "from-blue-400 to-indigo-500",
    intro:
      "Desde derivaciones de formulaciones variacionales hasta implementaciones en FEniCSx (2024+), la IA asiste en cada etapa del análisis numérico: derivaciones matemáticas paso a paso, verificación de código con soluciones manufacturadas, estudios de convergencia, y análisis de estabilidad. Claude es especialmente fuerte traduciendo entre la notación matemática formal y el código computacional, lo cual es exactamente lo que se necesita en este campo.",
    prompts: [
      {
        id: "num-1",
        titulo: "Derivar formulación variacional completa",
        descripcion:
          "Transforma una EDP en forma fuerte a su forma débil con verificación de condiciones de existencia",
        prompt: `Actúa como un experto en análisis numérico de EDPs con experiencia en publicaciones en SIAM Journal on Numerical Analysis o Computer Methods in Applied Mechanics. Tengo la siguiente ecuación diferencial parcial en forma fuerte:

[ESCRIBE TU EDP — ejemplo:
  -∇·(κ(x)∇u) + β·∇u + c(x)u = f(x)  en Ω ⊂ ℝ²
  u = g_D  en Γ_D (Dirichlet)
  κ(x)∂u/∂n = g_N  en Γ_N (Neumann)
  κ(x)∂u/∂n + αu = g_R  en Γ_R (Robin)
donde κ(x) es el tensor de difusión (posiblemente anisotrópico), β es el campo advectivo]

Desarrolla todo el análisis:

1. **Formulación variacional**:
   - Multiplica por función test v ∈ V₀ y motiva la elección del espacio
   - Integra por partes término a término, mostrando cada paso con detalle
   - Incorpora las condiciones de frontera naturales (Neumann, Robin)
   - Escribe la forma bilineal a(u,v) y la forma lineal L(v) explícitamente

2. **Análisis funcional**:
   - Identifica los espacios de Sobolev correctos (H¹(Ω), H(div,Ω), etc.)
   - Verifica continuidad de a(·,·): |a(u,v)| ≤ M‖u‖_V ‖v‖_V (calcula M)
   - Verifica coercividad: a(v,v) ≥ α‖v‖²_V (calcula α)
   - Si hay advección dominante: discute la pérdida de coercividad y estabilización (SUPG, GLS)
   - Aplica Lax-Milgram (o Banach-Nečas-Babuška si no es coercivo)
   - Estimación de error a priori: ‖u - uₕ‖ ≤ C·hᵏ‖u‖_{k+1}

3. **Discretización FEM**:
   - Elementos P1 (lineales) y P2 (cuadráticos): escribe las funciones de forma
   - Ensambla matrices elementales de rigidez K_e y masa M_e
   - Muestra la integración numérica (cuadratura de Gauss apropiada)
   - Discute el condicionamiento de la matriz global

4. **Implementación en FEniCSx** (versión 2024+, API dolfinx):
   - Código completo en Python usando dolfinx, ufl, basix
   - Definición de malla, espacios, condiciones de frontera
   - Ensamblaje y resolución del sistema
   - Post-procesamiento: exportar a VTK/XDMF para ParaView

5. **Verificación**:
   - Construye una solución exacta manufacturada (MMS)
   - Implementa estudio de convergencia (h-refinement)
   - Gráfico log-log de error vs h, calcula la tasa observada
   - Verifica que coincide con la tasa teórica

6. **Implementación alternativa en scikit-fem** (para quienes no usen FEniCSx):
   - Código equivalente usando skfem
   - Compara la API de ambos frameworks`,
        porque:
          "Las derivaciones variacionales son tediosas pero cruciales, y un error en un signo puede invalidar todo el análisis. Claude puede mostrar cada paso de integración por partes y verificar la consistencia matemática. Con pensamiento extendido, maneja sin problemas las cadenas de desigualdades para coercividad y continuidad.",
        nivel: "avanzado",
        ia: "claude",
        tags: ["EDP", "forma-débil", "FEM", "FEniCSx", "Lax-Milgram", "scikit-fem"],
      },
      {
        id: "num-2",
        titulo: "Esquema numérico con estudio de convergencia riguroso",
        descripcion:
          "Implementación + verificación con soluciones manufacturadas + análisis de estabilidad",
        prompt: `Necesito implementar el método de [ELIGE: Crank-Nicolson / RK4 implícito / DG / Spectral / Pseudospectral / etc.] para resolver:

[TU ECUACIÓN — ejemplo: ecuación de calor no lineal u_t = ∇·(D(u)∇u) + R(u) en 2D con D(u) = D₀(1 + αu²)]

En Python 3.12+ con numpy y scipy, genera un código riguroso:

1. **Derivación del esquema**:
   - Escribe la semidiscretización (método de líneas si es EDP)
   - Discretización temporal: derivación paso a paso del esquema elegido
   - Análisis de consistencia: error de truncamiento local (Taylor)
   - Análisis de estabilidad: región de estabilidad, condición CFL si aplica

2. **Implementación**:
   - Código limpio, vectorizado (NO loops en Python para operaciones numéricas)
   - Usa scipy.sparse para matrices dispersas en 2D
   - Solver no lineal si es implícito (Newton-Raphson con Jacobiano analítico)
   - Condiciones de frontera correctamente implementadas (ghost nodes o penalización)
   - Manejo de adaptividad temporal si es relevante (controlador PI)

3. **Verificación (MMS — Method of Manufactured Solutions)**:
   - Elige una solución manufacturada u_ex(x,y,t) suave y no trivial
   - Calcula el término fuente f analíticamente (con sympy si es complicado)
   - Implementa normas de error: L², L∞, H¹

4. **Estudio de convergencia**:
   - Refinamiento espacial (h): fija dt/h² para estabilidad, mide el error
   - Refinamiento temporal (dt): fija h, varía dt
   - Gráficos log-log: error vs h, error vs dt
   - Calcula la tasa de convergencia observada con regresión lineal
   - Verifica contra la tasa teórica (orden p del esquema)
   - Tabla de convergencia formateada en LaTeX

5. **Visualización**:
   - Solución 2D con pcolormesh o contourf (varios tiempos)
   - Campo de error |u_h - u_ex|
   - Animación temporal (matplotlib.animation, exportar GIF/MP4)
   - Gráfico de convergencia con ajuste lineal y orden anotado

6. **Robustez**: demuestra qué pasa si se viola la condición CFL (si aplica). Muestra la inestabilidad.`,
        porque:
          "La verificación con MMS es el estándar de oro en computación científica (Roache 2002, Salari & Knupp 2000). Claude genera el pipeline completo: implementación + solución manufacturada + cálculo automático de la fuente + estudio de convergencia — todo verificable.",
        nivel: "intermedio",
        ia: "claude",
        tags: ["convergencia", "MMS", "esquemas-numéricos", "estabilidad", "CFL"],
      },
      {
        id: "num-3",
        titulo: "Análisis wavelet avanzado para señales científicas",
        descripcion:
          "Descomposición wavelet completa con denoising óptimo e interpretación científica",
        prompt: `Soy investigador y trabajo con señales de [TIPO: sísmica / electrocardiográfica / atmosférica / vibración industrial / acústica / hidrológica]. Mi señal tiene:
- Frecuencia de muestreo: [fs Hz]
- Duración: [T segundos]
- Características esperadas: [transitoria, estacionaria, multiescala, con ruido de fondo]
- Fenómenos de interés: [describe qué buscas en la señal]

Desarrolla un análisis wavelet completo en Python 3.12+ con PyWavelets (pywt) y scipy:

1. **Selección de wavelet madre**:
   - Compara al menos 4 familias: Daubechies (db4-db20), Symlets, Coiflets, Morlet
   - Criterio de selección: correlación cruzada con la forma esperada de la señal
   - Analiza: número de momentos nulos, regularidad, soporte compacto
   - Justifica tu elección basándote en las propiedades de la señal

2. **Transformada Wavelet Discreta (DWT)**:
   - Descomposición multinivel: selecciona el nivel máximo J (basado en fs y frecuencia mínima de interés)
   - Extrae coeficientes de aproximación (cA_J) y detalle (cD_1, ..., cD_J)
   - Calcula la energía relativa por nivel: E_j = ‖cD_j‖² / ‖señal‖²
   - Interpreta cada nivel en términos de la banda de frecuencias [fs/2^(j+1), fs/2^j]

3. **Transformada Wavelet Continua (CWT)**:
   - Escalograma con wavelet Morlet (buena resolución tiempo-frecuencia)
   - Compara con espectrograma STFT: muestra la ventaja de resolución adaptativa
   - Detecta patrones transitorios que STFT no captura
   - Cone of influence (COI) para identificar efectos de borde

4. **Denoising wavelet**:
   - Implementa 3 métodos de umbralización:
     a) Universal (VisuShrink): λ = σ√(2 log n)
     b) SURE (SureShrink): minimización del riesgo de Stein
     c) BayesShrink: umbral Bayesiano adaptativo por nivel
   - Comparación: hard vs soft thresholding
   - Estimación robusta de σ usando MAD de coeficientes de nivel 1
   - Métricas: SNR antes/después, RMSE, correlación con señal limpia (si disponible)

5. **Análisis de singularidades** (Lipschitz exponents):
   - Estimación de regularidad local usando decaimiento de coeficientes wavelet
   - Detección de puntos de cambio abrupto (change-point detection)

6. **Compresión**:
   - Retén solo los k coeficientes más grandes (k% del total)
   - Gráfico: calidad de reconstrucción vs ratio de compresión
   - ¿Cuánta compresión es aceptable para tu aplicación?

7. **Comparación con Fourier**:
   - FFT de la señal completa
   - STFT con ventana Hamming
   - Tabla comparativa: resolución, localización, computación

Todo el código con funciones documentadas, listo para usar en un paper.`,
        porque:
          "El análisis wavelet tiene muchas decisiones sutiles (elección de madre, nivel de descomposición, método de umbralización) que impactan los resultados. Claude puede guiar cada decisión con fundamento teórico y generar código de análisis completo e interpretable.",
        nivel: "avanzado",
        ia: "claude",
        tags: ["wavelets", "PyWavelets", "denoising", "señales", "escalograma"],
      },
      {
        id: "num-4",
        titulo: "Simulación de sistemas dinámicos no lineales",
        descripcion:
          "Análisis de bifurcaciones, diagramas de fase, exponentes de Lyapunov y caos",
        prompt: `Tengo un sistema dinámico no lineal dado por:
[TU SISTEMA — ejemplo:
  dx/dt = σ(y - x)
  dy/dt = x(ρ - z) - y
  dz/dt = xy - βz
con parámetros σ, ρ, β]

En Python con scipy.integrate y matplotlib, realiza un análisis completo:

1. **Puntos de equilibrio**: encuéntralos analíticamente (si es posible) o numéricamente
2. **Estabilidad lineal**: Jacobiano, eigenvalores en cada equilibrio, clasificación
3. **Diagramas de bifurcación**: varía un parámetro y detecta las bifurcaciones (silla-nodo, Hopf, period-doubling)
4. **Retratos de fase** 2D y 3D con trayectorias de múltiples condiciones iniciales
5. **Exponentes de Lyapunov**: implementa el algoritmo de Wolf et al. para calcular el MLE
6. **Diagrama de Poincaré**: sección transversal para identificar periodicidad vs caos
7. **Sensibilidad a condiciones iniciales**: demuestra la divergencia exponencial en régimen caótico
8. **Análisis de series temporales**: potencia espectral, autocorrelación, dimensión de correlación

Código modular con visualizaciones 3D interactivas (Plotly) y estáticas (matplotlib).`,
        porque:
          "El análisis de sistemas dinámicos no lineales involucra múltiples técnicas numéricas y conceptos teóricos. Claude puede integrar todo en un pipeline coherente con visualizaciones que revelen la riqueza del comportamiento del sistema.",
        nivel: "intermedio",
        ia: "claude",
        tags: ["sistemas-dinámicos", "bifurcaciones", "Lyapunov", "caos", "fase"],
      },
    ],
  },
  {
    id: "ciencia-datos",
    titulo: "Ciencia de Datos y Machine Learning",
    subtitulo:
      "ML supervisado y no supervisado, deep learning, NLP, series temporales, estadística bayesiana",
    icono: "Brain",
    color: "from-purple-400 to-pink-500",
    intro:
      "En 2026, el ecosistema de ciencia de datos incluye scikit-learn 1.5+, PyTorch 2.5+ con compile(), transformers 4.x, y herramientas como SHAP, Optuna y Weights & Biases. Claude puede asistir en cada etapa: desde el EDA riguroso hasta el diseño de arquitecturas de deep learning, pasando por la justificación estadística de cada decisión metodológica — algo que diferencia un análisis amateur de uno publicable.",
    prompts: [
      {
        id: "ds-1",
        titulo: "Pipeline de ML con rigor estadístico publicable",
        descripcion:
          "Desde EDA exhaustivo hasta modelo final con validación cruzada anidada e interpretabilidad SHAP",
        prompt: `Actúa como un científico de datos sénior con experiencia publicando en journals de ML (JMLR, Machine Learning, Pattern Recognition). Tengo un dataset con:

- Registros: [N, ejemplo: 15,000]
- Features: [M, ejemplo: 45 — 30 numéricas, 10 categóricas, 5 textuales]
- Target: [tipo — ejemplo: clasificación binaria, evento raro (~5% positivos)]
- Fuente: [contexto — ejemplo: datos de churn de una empresa de telecomunicaciones colombiana]
- Issues conocidos: [missing values ~12%, outliers en variables financieras, features correlacionadas]

Genera un pipeline COMPLETO en Python 3.12+ (scikit-learn 1.5+, pandas 2.x, SHAP) que sea publicable:

1. **EDA exhaustivo** (genera código para cada análisis):
   - Resumen estadístico: missing patterns (MCAR/MAR/MNAR test de Little), distribuciones, tipos
   - Análisis univariado: histogramas, box plots, tests de normalidad (Shapiro-Wilk, K-S)
   - Análisis bivariado: correlación de Pearson, Spearman, Cramér's V (categórica-categórica)
   - Detección de outliers: IQR, Z-score, Isolation Forest
   - Target analysis: balance de clases, distribución por segmentos
   - Genera un informe automático en HTML con todas las figuras

2. **Preprocesamiento robusto**:
   - Imputación: compara KNN Imputer, IterativeImputer (MICE), y SimpleImputer. Justifica cuál usar según el patrón de missing
   - Encoding: Target Encoding (con regularización) para categóricas de alta cardinalidad, One-Hot para baja
   - Scaling: RobustScaler para features con outliers, StandardScaler para el resto
   - Feature engineering: interacciones polinomiales selectivas (PolynomialFeatures grado 2, solo features top-10 por mutual information)
   - Todo dentro de un ColumnTransformer + Pipeline de sklearn

3. **Selección de features**:
   - Mutual Information con el target
   - Importancia por permutación (model-agnostic)
   - LASSO con búsqueda de alpha óptimo
   - Boruta (wrapper sobre Random Forest)
   - Voto mayoritario: retén features seleccionadas por ≥3 métodos

4. **Modelado con validación cruzada anidada**:
   - Outer loop: StratifiedKFold k=5 para estimación del desempeño
   - Inner loop: StratifiedKFold k=3 para tuning de hiperparámetros con Optuna
   - Modelos a comparar: LogisticRegression, RandomForest, XGBoost, LightGBM, CatBoost, MLP
   - Para cada modelo: espacio de búsqueda de hiperparámetros razonable
   - Manejo del desbalance: SMOTE + Tomek links en el inner fold (NUNCA en el outer)

5. **Evaluación rigurosa**:
   - Métricas: AUC-ROC, AUC-PR (más informativa con desbalance), F1, MCC, Brier Score
   - Intervalos de confianza al 95% con bootstrap estratificado (10,000 réplicas)
   - Curvas ROC y PR con bandas de confianza
   - Calibración: reliability diagram + Platt scaling o isotonic si es necesario
   - DeLong test para comparar AUCs entre modelos
   - Test de McNemar para comparar clasificadores

6. **Interpretabilidad**:
   - SHAP values globales: summary plot, bar plot, dependence plots
   - SHAP values locales: waterfall plot para 3-5 predicciones individuales
   - Partial Dependence Plots (PDP) para top-5 features
   - Análisis de interacciones SHAP
   - Fairness check: ¿hay sesgo por alguna variable protegida?

7. **Código de producción**:
   - Serializa el pipeline final con joblib
   - Script de predicción para nuevos datos
   - Logging con métricas en formato Weights & Biases

Todo con docstrings, type hints, y organizado en módulos.`,
        porque:
          "La validación cruzada anidada evita el sesgo de selección de modelo (Cawley & Talbot 2010). Claude conoce estas sutilezas y genera pipelines que resisten el escrutinio de un reviewer experto. Es clave que SMOTE nunca se aplique en el outer fold — un error muy común.",
        nivel: "avanzado",
        ia: "claude",
        tags: ["pipeline", "sklearn", "SHAP", "Optuna", "validación-anidada", "XGBoost"],
      },
      {
        id: "ds-2",
        titulo: "Modelado bayesiano con PyMC 5+ para investigación",
        descripcion:
          "Modelos jerárquicos, diagnósticos MCMC y comparación de modelos con LOO-CV",
        prompt: `Quiero realizar un análisis bayesiano riguroso de [TU PROBLEMA — ejemplo: el efecto de intervenciones pedagógicas en el rendimiento académico de estudiantes, con datos jerárquicos (estudiantes anidados en secciones, secciones en cursos)].

Datos:
- Variable respuesta: [tipo — ejemplo: nota final (continua, 0-5) con distribución sesgada]
- Predictores nivel 1 (estudiante): [lista — ejemplo: asistencia, horas de estudio, nota previa]
- Predictores nivel 2 (sección): [lista — ejemplo: método pedagógico (ABP vs tradicional), # estudiantes]
- Estructura: [jerárquica / longitudinal / espacial / cruzada]
- N observaciones: [ejemplo: 800 estudiantes en 32 secciones de 8 cursos]

En Python con PyMC 5.x (API actual 2026):

1. **Justificación del enfoque bayesiano**:
   - ¿Por qué no frecuentista aquí? (N pequeño por grupo, estructura jerárquica, incertidumbre en los efectos)
   - Ventajas: estimaciones parcialmente pooled, incertidumbre completa, priors informativos del dominio

2. **Modelo generativo completo**:
   - Nivel 1: y_ij | θ_j ~ Distribución(μ_ij, σ)
   - Nivel 2: θ_j ~ Normal(γ₀ + γ₁·X_j, τ)
   - Hyperpriors: γ, τ, σ
   - Diagrama DAG del modelo
   - Justifica CADA prior:
     * ¿Informativo o débilmente informativo?
     * Prior predictive check: ¿los priors generan datos razonables?

3. **Implementación PyMC 5.x**:
   - Usa coords y dims para indexación named
   - pm.Model() con estructura jerárquica clara
   - Non-centered parametrization si hay divergencias (Matt trick)
   - Sampleo NUTS con init="jitter+adapt_diag", target_accept=0.95
   - Al menos 4 chains, 2000 tuning + 2000 draws

4. **Diagnósticos MCMC exhaustivos**:
   - R-hat < 1.01 para todos los parámetros
   - ESS (effective sample size) > 400 para bulk y tail
   - Traceplots: inspección visual de mezcla
   - Divergences: si hay, aplicar reparametrización
   - Energy plot (Betancourt 2018)
   - Rank plots (Vehtari et al. 2021)

5. **Posterior predictive checks (PPC)**:
   - Simula datos del modelo posterior
   - Compara distribuciones observadas vs simuladas
   - Test statistics: media, varianza, percentiles
   - Calibración: ¿el 95% de los datos cae en el intervalo del 95%?

6. **Comparación de modelos**:
   - Modelo 1: solo interceptos aleatorios
   - Modelo 2: interceptos + pendientes aleatorias
   - Modelo 3: modelo completo con interacción
   - LOO-CV con PSIS (Pareto Smoothed Importance Sampling): ELPD, SE
   - WAIC como chequeo adicional
   - Stacking weights para model averaging

7. **Resultados interpretables**:
   - Tabla de posteriores: media, mediana, HDI 89%, P(θ > 0)
   - Forest plot de efectos
   - Efectos marginales con incertidumbre
   - Figuras en calidad publicación con ArviZ 0.18+
   - Narrativa para la sección de resultados del paper`,
        porque:
          "El análisis bayesiano jerárquico requiere decisiones cuidadosas sobre priors, parametrización y diagnósticos. Claude conoce las mejores prácticas de la comunidad bayesiana (Gabry et al. 2019, Gelman et al. BDA3) y puede generar código que implementa el workflow bayesiano completo.",
        nivel: "avanzado",
        ia: "claude",
        tags: ["bayesiano", "PyMC", "jerárquico", "MCMC", "LOO-CV", "ArviZ"],
      },
      {
        id: "ds-3",
        titulo: "NLP para análisis de corpus académicos",
        descripcion:
          "Topic modeling con BERTopic, embeddings semánticos y análisis bibliométrico",
        prompt: `Tengo un corpus de [N — ejemplo: 2,500] artículos académicos en [idioma — ejemplo: inglés y español mezclados] sobre [tema — ejemplo: aplicaciones de machine learning en geociencias].

Fuente: exportación de Scopus/WoS con título, abstract, keywords, año, autores, journal.

Genera un pipeline completo de análisis textual en Python 3.12+:

1. **Preprocesamiento multilingüe**:
   - Detección de idioma (langdetect o fasttext)
   - Tokenización con spaCy (es_core_news_lg + en_core_web_lg)
   - Lematización (no stemming), remoción de stopwords académicas
   - Manejo de términos técnicos: no lematizar acrónimos ni términos compuestos
   - N-gramas significativos: detección con PMI (Pointwise Mutual Information)

2. **Topic Modeling — compara 3 enfoques**:
   a) **LDA** (gensim): como baseline clásico
      - Selección de K con coherencia Cv
      - Visualización con pyLDAvis
   b) **BERTopic** (v0.16+): estado del arte
      - Embeddings con sentence-transformers (all-MiniLM-L6-v2 o modelo multilingüe)
      - UMAP para reducción (n_neighbors=15, n_components=5, min_dist=0.0)
      - HDBSCAN para clustering (min_cluster_size=15, min_samples=5)
      - Representation: KeyBERT + MaximalMarginalRelevance
      - Topic reduction: merge tópicos similares hasta K deseado
      - Visualización interactiva: topic_model.visualize_topics(), visualize_hierarchy()
   c) **Top2Vec**: como alternativa
   - Tabla comparativa: coherencia, diversidad, interpretabilidad humana

3. **Análisis temporal de tópicos**:
   - Evolución de tópicos por año (topics over time)
   - Tópicos emergentes vs declinantes (tendencia lineal con p-value)
   - Identificación de "hot topics" y "declining topics"

4. **Análisis de similitud y clustering**:
   - Embeddings de documentos con sentence-transformers
   - Clustering jerárquico de papers similares
   - Red de co-citación o acoplamiento bibliográfico (si hay datos de referencias)
   - Mapa 2D de documentos (UMAP) coloreado por tópico/año/cluster

5. **Extracción de información**:
   - Entidades nombradas relevantes (métodos, datasets, métricas)
   - Relaciones: "método X aplicado a problema Y con datos Z"
   - Gaps de investigación: tópicos con pocos papers recientes

6. **Reporte automático**:
   - Resumen ejecutivo por tópico (top-5 papers, keywords, tendencia)
   - Tabla de papers más influyentes por tópico
   - Sugerencias de lectura basadas en tu área de interés

Genera código modular, documentado, con un Jupyter notebook de ejemplo.`,
        porque:
          "BERTopic (Grootendorst 2022) es el estándar actual para topic modeling y supera ampliamente a LDA en la mayoría de casos. Claude puede generar pipelines completos que comparan enfoques clásicos y modernos con métricas objetivas de calidad.",
        nivel: "intermedio",
        ia: "claude",
        tags: ["NLP", "BERTopic", "topic-modeling", "embeddings", "bibliometría"],
      },
      {
        id: "ds-4",
        titulo: "Deep Learning: arquitectura a medida con PyTorch 2.5+",
        descripcion:
          "Diseña, entrena y evalúa redes neuronales con las últimas prácticas de ingeniería de DL",
        prompt: `Estoy trabajando en un problema de [DESCRIPCIÓN — ejemplo: predicción de precipitación horaria usando datos de radar meteorológico (imágenes secuenciales) combinados con variables meteorológicas tabulares].

Datos:
- Input 1: [shape — ejemplo: secuencias de 6 imágenes de radar 128×128 píxeles]
- Input 2: [shape — ejemplo: 12 variables meteorológicas por timestamp]
- Output: [shape — ejemplo: precipitación horaria en mm, regresión con distribución sesgada]
- Train/Val/Test: [tamaños]
- Restricciones: [GPU disponible — ejemplo: 1x NVIDIA A100 40GB / 1x RTX 4090 / Apple M3 Max con MLX]

En PyTorch 2.5+ (con torch.compile() y AMP):

1. **Análisis del problema y diseño de arquitectura**:
   - Justifica la arquitectura base: ¿por qué ConvLSTM / Vision Transformer / U-Net temporal / etc.?
   - Diseña un modelo multi-input que funde información visual y tabular
   - Diagrama de la arquitectura (descríbelo para que pueda dibujarlo)
   - Número total de parámetros y FLOPS estimados

2. **Implementación del modelo**:
   - Backbone visual: [ConvNeXt / Swin Transformer / EfficientNet] pretrained
   - Módulo temporal: [ConvLSTM / Temporal Attention / 3D Conv]
   - Fusión: [Concatenación + MLP / Cross-attention / Gated fusion]
   - Head de predicción con output distribution (no solo punto, sino distribución)
   - torch.compile() para optimización automática
   - Gradient checkpointing si hay limitación de memoria

3. **Función de pérdida personalizada**:
   - Si es regresión con distribución sesgada: CRPS (Continuous Ranked Probability Score)
   - Alternativas: Pinball loss para cuantiles, Negative Log-Likelihood con distribución parametrizada
   - Implementa la loss custom como nn.Module

4. **Entrenamiento con mejores prácticas 2026**:
   - Optimizer: AdamW con weight decay + gradient clipping (max_norm=1.0)
   - Learning rate: OneCycleLR o CosineAnnealingWarmRestarts
   - Mixed precision: torch.amp.autocast('cuda') + GradScaler
   - Data augmentation: transforms específicos para tu tipo de dato
   - EarlyStopping con paciencia configurable
   - Reproducibilidad: fija todas las semillas (torch, numpy, random, CUDA)

5. **Evaluación exhaustiva**:
   - Métricas específicas del dominio: [MAE, RMSE, NSE, bias, CSI, POD, FAR para umbrales]
   - Métricas probabilísticas: CRPS, reliability diagram, PIT histogram
   - Análisis de error por subgrupo: ¿falla más con lluvia intensa? ¿Con ciertos patrones?
   - Comparación con baselines: persistencia, climatología, modelo estadístico simple

6. **Interpretabilidad**:
   - GradCAM para visualizar qué regiones del radar mira el modelo
   - Attention maps si usa Transformer
   - Ablation study: contribución de cada input (visual, tabular, temporal)

7. **Logging y reproducibilidad**:
   - Weights & Biases o TensorBoard
   - Guarda config completa en YAML
   - Model checkpoint: best val metric + último epoch
   - requirements.txt con versiones exactas`,
        porque:
          "PyTorch 2.5+ con torch.compile() y AMP permite entrenar modelos sofisticados eficientemente. Claude puede diseñar arquitecturas multi-input no triviales y generar código de entrenamiento con todas las mejores prácticas modernas de ingeniería de deep learning.",
        nivel: "avanzado",
        ia: "claude",
        tags: ["deep-learning", "PyTorch", "torch.compile", "AMP", "multi-input"],
      },
      {
        id: "ds-5",
        titulo: "Series temporales: forecasting con modelos modernos",
        descripcion:
          "Desde ARIMA hasta Temporal Fusion Transformers, con validación temporal correcta",
        prompt: `Tengo una serie temporal de [VARIABLE — ejemplo: consumo eléctrico horario de una subestación en Medellín, 3 años de datos, con estacionalidad diaria, semanal y anual, y efectos de festivos colombianos].

Datos: [frecuencia, longitud, variables exógenas disponibles]
Horizonte de predicción: [ejemplo: 24 horas adelante]
Requisito: [intervalos de predicción, no solo puntuales]

Genera un análisis completo de forecasting:

1. **EDA temporal**:
   - Descomposición STL (Seasonal-Trend decomposition using LOESS)
   - Estacionariedad: test ADF, KPSS, test de Phillips-Perron
   - ACF/PACF para identificar órdenes
   - Detección de anomalías temporales (prophet o detecta)
   - Calendario colombiano: festivos, puentes, Semana Santa

2. **Modelos estadísticos** (baseline):
   - SARIMA con selección automática (auto_arima, pmdarima)
   - ETS (Error-Trend-Seasonality) con statsmodels
   - Prophet con festivos colombianos y regresores

3. **Modelos de ML**:
   - Feature engineering temporal: hora, día semana, mes, festivo, lag features, rolling stats
   - LightGBM con validación temporal (TimeSeriesSplit, gap entre train y val)
   - XGBoost como comparación

4. **Modelos de Deep Learning**:
   - N-BEATS (Oreshkin et al., 2020)
   - Temporal Fusion Transformer (TFT, Lim et al., 2021)
   - Usa pytorch-forecasting o NeuralForecast (nixtla)
   - Intervalos de predicción con quantile regression

5. **Validación temporal correcta**:
   - NUNCA usar K-fold estándar (fuga temporal)
   - Expanding window o sliding window
   - Múltiples orígenes de predicción (time series cross-validation)
   - Out-of-sample evaluation en período de test no visto

6. **Métricas**:
   - Puntuales: MAE, RMSE, MAPE, sMAPE, MASE (Hyndman & Koehler 2006)
   - Probabilísticas: Winkler score, CRPS, calibración de intervalos
   - Por horizonte: gráfico de métricas vs. horizonte h

7. **Ensemble y reconciliación**:
   - Ensemble simple (promedio) y weighted (aprendido)
   - Si hay jerarquía: reconciliación con MinT o ERM

Todo el código con funciones reutilizables y notebook de ejemplo.`,
        porque:
          "El forecasting de series temporales tiene trampas metodológicas graves (data leakage temporal, métricas inadecuadas). Claude conoce las mejores prácticas y puede implementar validaciones temporalmente correctas, algo que la mayoría de tutoriales en línea hacen mal.",
        nivel: "intermedio",
        ia: "claude",
        tags: ["series-temporales", "forecasting", "TFT", "ARIMA", "NeuralForecast"],
      },
    ],
  },
  {
    id: "estimacion-señales",
    titulo: "Estimación y Análisis de Señales",
    subtitulo:
      "Estimación bayesiana, asimilación de datos, filtros de Kalman, sistemas dinámicos estocásticos",
    icono: "Activity",
    color: "from-cyan-400 to-blue-500",
    intro:
      "La intersección entre estimación estadística, sistemas dinámicos y computación es un área donde la IA puede acelerar enormemente la investigación. Desde la implementación de filtros de Kalman y sus extensiones no lineales hasta la asimilación de datos para modelos atmosféricos o epidemiológicos, Claude asiste en la derivación matemática, la implementación numérica y la validación de estos métodos complejos.",
    prompts: [
      {
        id: "est-1",
        titulo: "Filtro de Kalman y todas sus extensiones",
        descripcion:
          "Del Kalman clásico al EnKF con localización, pasando por EKF, UKF y filtros de partículas",
        prompt: `Tengo un sistema dinámico con las siguientes ecuaciones:

Modelo de estado (evolución):
  x_{k+1} = f(x_k, u_k) + w_k,  w_k ~ N(0, Q)
  [ESCRIBE TUS ECUACIONES — ejemplo:
   posición_{k+1} = posición_k + velocidad_k·dt + 0.5·aceleración_k·dt²
   velocidad_{k+1} = velocidad_k + aceleración_k·dt
   aceleración_k es un random walk]

Modelo de observación:
  z_k = h(x_k) + v_k,  v_k ~ N(0, R)
  [DESCRIBE — ejemplo: observo posición con GPS ruidoso cada 1s, y velocidad con Doppler cada 5s]

Características:
- Dimensión del estado: [n — ejemplo: 6]
- No linealidad: [leve / fuerte / ninguna]
- Dimensión de observación: [m, variable en el tiempo?]
- Observaciones parciales: [¿siempre observo todo o hay gaps?]

Implementa en Python 3.12+ (numpy, scipy, filterpy):

1. **Filtro de Kalman lineal** (si aplica):
   - Derivación completa: predict (x̂⁻, P⁻) y update (K, x̂⁺, P⁺)
   - Implementación limpia con álgebra matricial (evita inversiones innecesarias, usa solve)
   - Joseph form para actualización de P (numéricamente estable)

2. **Extended Kalman Filter (EKF)**:
   - Linealización: calcula Jacobianos F_k = ∂f/∂x, H_k = ∂h/∂x analíticamente
   - Implementa predict y update con Jacobianos
   - Discute: ¿cuándo falla el EKF? (no linealidad fuerte, distribuciones multimodales)

3. **Unscented Kalman Filter (UKF)**:
   - Genera sigma points con parámetros α, β, κ (justifica los valores)
   - Propaga sigma points por f y h (sin Jacobianos)
   - Calcula medias y covarianzas ponderadas
   - Compara precisión vs EKF para tu sistema

4. **Ensemble Kalman Filter (EnKF)** (si la dimensión es alta, n > 100):
   - Implementa stochastic EnKF y deterministic (ETKF)
   - Localización de covarianza (Gaspari-Cohn function)
   - Inflación multiplicativa y adaptativa
   - Tamaño del ensemble: ¿cuántos miembros necesitas?

5. **Filtro de partículas** (si hay multimodalidad):
   - Sequential Importance Resampling (SIR)
   - Systematic resampling
   - ESS (Effective Sample Size) para detectar degeneración
   - Regularized particle filter si la dimensión es > 3

6. **Suavizado (Smoothing)**:
   - Rauch-Tung-Striebel smoother para obtener estimaciones retroactivas
   - Implementa forward pass (filter) + backward pass (smooth)

7. **Diagnósticos y validación**:
   - Innovaciones normalizadas (NIS): deben ser χ² con m grados de libertad
   - NEES (Normalized Estimation Error Squared): deben ser χ² con n g.l.
   - Consistencia del filtro: ¿la covarianza P refleja el error real?
   - RMSE del estado vs ground truth (en simulación)

8. **Comparación sistemática**:
   - Tabla: RMSE, tiempo de cómputo, robustez a mal-especificación de Q y R
   - ¿Cuál filtro es más robusto cuando Q o R están mal calibrados?

Código modular con una clase base AbstractFilter y subclases para cada filtro.`,
        porque:
          "Los filtros de Kalman tienen muchas variantes con sutilezas de implementación (estabilidad numérica con Joseph form, degeneración de partículas, localización en EnKF). Claude puede generar implementaciones correctas y una comparación justa entre todos los enfoques.",
        nivel: "avanzado",
        ia: "claude",
        tags: ["Kalman", "EKF", "UKF", "EnKF", "partículas", "estimación"],
      },
      {
        id: "est-2",
        titulo: "Asimilación de datos para modelos geofísicos",
        descripcion:
          "Combina modelos numéricos con observaciones usando métodos variacionales y de ensemble",
        prompt: `Trabajo en asimilación de datos para [DOMINIO — ejemplo: modelado hidrológico de una cuenca en Colombia / predicción meteorológica regional / modelado epidemiológico SEIR].

Mi sistema:
- Modelo numérico: [descripción — ejemplo: modelo hidrológico conceptual con 8 estados (humedad del suelo en 3 capas, almacenamiento subterráneo, 4 reservorios de tránsito), ~500 celdas espaciales]
- Dimensión del estado: N ≈ [4000]
- Observaciones: [tipo — ejemplo: caudal en 5 estaciones (diario), humedad del suelo satelital SMAP (cada 3 días, resolución 9km)]
- Horizonte temporal: [ejemplo: 5 años de datos, quiero re-análisis + pronóstico a 7 días]

Desarrolla un sistema completo de asimilación:

1. **Selección del método**: compara formalmente:
   - 3D-Var: costo, simplicidad, limitaciones (no flujo-dependiente)
   - 4D-Var: ventajas (flujo-dependiente), costo (adjunto), complejidad
   - EnKF: ventajas (no necesita adjunto, flujo-dependiente), muestreo, spurious correlations
   - Particle filter: ¿viable con esta dimensión?
   - Justifica tu elección basándote en la dimensión, no linealidad y recursos

2. **Implementación EnKF** (si es la elección):
   - Ensemble generation: perturba condiciones iniciales y forzantes
   - Forecast step: propaga cada miembro con el modelo numérico
   - Analysis step: EnKF estocástico o ETKF
   - Operador de observación H (posiblemente no lineal: interpola de grilla del modelo a ubicación de estaciones)
   - Localización espacial: Gaspari-Cohn con radio de influencia
   - Inflación: multiplicativa adaptativa (Anderson 2009)

3. **Diseño de la matriz B (background error)**:
   - Si 3D-Var: estimación con método NMC o Hollingsworth-Lönnberg
   - Modelado de correlaciones espaciales (función de Balgovind o difusión)
   - Balance constraints si aplica

4. **Manejo de observaciones**:
   - Quality control: gross error check, buddy check, consistency check
   - Operador de observación H: forward model que transforma estado a observable
   - Thinning si las observaciones están correlacionadas espacialmente
   - Bias correction si hay sesgo sistemático

5. **Diagnósticos**:
   - Spread-skill ratio: ¿el ensemble está bien calibrado?
   - Rank histogram (Talagrand diagram): ¿distribución uniforme?
   - CRPS (Continuous Ranked Probability Score)
   - Diagnósticos de Desroziers: ¿son consistentes las covarianzas?
   - Spatial maps of RMSE reduction vs open loop (sin asimilación)

6. **Experimentos OSSE** (Observing System Simulation Experiment):
   - Nature run con el modelo a alta resolución
   - Genera observaciones sintéticas con ruido conocido
   - Asimila y verifica contra la verdad conocida
   - Evalúa impacto de agregar/quitar tipos de observaciones

7. **Implementación en Python** con código modular y paralelo (multiprocessing para ensemble members).`,
        porque:
          "La asimilación de datos es un campo que combina estadística, física computacional y programación. Claude puede ayudar a navegar decisiones como localización vs inflación, selección del método, y diseño experimental — aspectos que no se aprenden fácilmente de textbooks.",
        nivel: "avanzado",
        ia: "claude",
        tags: ["asimilación", "EnKF", "4D-Var", "geofísica", "OSSE"],
      },
    ],
  },
  {
    id: "computacion-formal",
    titulo: "Computación Formal y Verificación",
    subtitulo:
      "Lógica temporal, model checking, demostración automática de teoremas, métodos formales",
    icono: "Shield",
    color: "from-red-400 to-orange-500",
    intro:
      "Los métodos formales están experimentando un renacimiento gracias a herramientas como Lean 4 (maduro en 2026), y la verificación formal se aplica cada vez más en dominios críticos: aviación, finanzas, criptografía y protocolos. Claude es sorprendentemente capaz de escribir pruebas formales en Lean 4 y especificaciones en lógica temporal, convirtiéndose en un co-piloto valioso para investigadores en esta área.",
    prompts: [
      {
        id: "form-1",
        titulo: "Especificación y verificación con lógica temporal",
        descripcion:
          "Model checking completo: modelado, especificación LTL/CTL, verificación y análisis de contraejemplos",
        prompt: `Tengo un sistema concurrente/reactivo con la siguiente descripción:
[DESCRIBE — ejemplo: Un protocolo de exclusión mutua para 3 procesos con un token circulante. Cada proceso puede estar en estado {idle, waiting, critical}. El token se pasa de P_i a P_{(i+1) mod 3}.]

Desarrolla la verificación formal completa:

1. **Modelado del sistema**:
   - Identifica las variables de estado, transiciones y condiciones de guarda
   - Modela como sistema de transiciones etiquetado (LTS)
   - Calcula el tamaño del espacio de estados (|S|)
   - Dibuja (o describe) el grafo de estados para una instancia pequeña

2. **Propiedades de corrección** — identifica y formaliza:
   - **Safety** (exclusión mutua): AG ¬(critical_1 ∧ critical_2) [CTL]
     o equivalente G ¬(critical_1 ∧ critical_2) [LTL]
   - **Liveness** (progreso): AG(waiting_i → AF critical_i)
     o equivalente G(waiting_i → F critical_i)
   - **Fairness**: ¿se necesita fairness fuerte o débil?
     GF enabled_i → GF executed_i (strong fairness)
   - **Deadlock freedom**: AG(EX true)
   - **Starvation freedom**: AG(waiting_i → AF critical_i) para todo i
   - Justifica por qué usas CTL vs LTL para cada propiedad

3. **Implementación en NuSMV**:
   - Escribe el modelo completo en lenguaje NuSMV
   - Usa variables booleanas/enumeradas
   - Modela el no-determinismo apropiadamente
   - Incluye las especificaciones CTL y LTL como SPEC y LTLSPEC

4. **Implementación alternativa en SPIN** (Promela):
   - Traduce a procesos Promela con canales
   - Usa never claims para propiedades LTL
   - Configura la verificación: memoria, profundidad de búsqueda

5. **Análisis de contraejemplos**:
   - Si una propiedad falla, interpreta el contraejemplo paso a paso
   - Identifica la causa raíz (race condition, falta de sincronización, etc.)
   - Propón una corrección y verifica de nuevo

6. **Mitigación de explosión de estados**:
   - Partial order reduction: ¿qué transiciones son independientes?
   - Abstracción: ¿se pueden agrupar estados equivalentes?
   - Bounded model checking (BMC) con SAT solver como alternativa
   - Symmetry reduction para procesos idénticos

7. **Análisis cuantitativo** (si aplica):
   - Probabilistic model checking con PRISM
   - ¿Cuál es la probabilidad de alcanzar un estado inseguro?
   - Modelo DTMC o MDP según el nivel de no determinismo`,
        porque:
          "La verificación formal requiere traducir requisitos informales a lógica temporal — un proceso propenso a errores sutiles (confundir 'eventualmente' con 'siempre eventualmente', safety vs liveness). Claude puede generar modelos verificables en múltiples herramientas y guiar la interpretación de contraejemplos.",
        nivel: "avanzado",
        ia: "claude",
        tags: ["model-checking", "LTL", "CTL", "NuSMV", "SPIN", "verificación"],
      },
      {
        id: "form-2",
        titulo: "Demostración interactiva de teoremas en Lean 4",
        descripcion:
          "Escribe pruebas formales verificables por máquina con explicación de cada táctica",
        prompt: `Quiero demostrar formalmente el siguiente resultado matemático en Lean 4:

[ENUNCIADO — ejemplo: "Todo grupo finito de orden primo es cíclico" o "El algoritmo de Dijkstra calcula caminos más cortos correctamente" o "La función de Fibonacci satisface F(n+2) = F(n+1) + F(n) y F(n) ≥ 0 para todo n"]

En Lean 4 (versión estable 2026, con Mathlib4):

1. **Definiciones y tipos**:
   - Define las estructuras matemáticas necesarias (usando Mathlib cuando existan)
   - Importa los módulos relevantes de Mathlib4
   - Enuncia definiciones auxiliares si Mathlib no las tiene

2. **Lemas auxiliares**:
   - Descompón la prueba principal en lemas más manejables
   - Demuestra cada lema
   - Para cada lema, explica la estrategia antes de la prueba formal

3. **Prueba principal**:
   - Enuncia el teorema formalmente como theorem o lemma
   - Desarrolla la prueba paso a paso
   - Para CADA línea de la prueba (cada táctica), explica:
     * ¿Qué hace esta táctica? (intro, apply, rw, simp, exact, cases, induction, etc.)
     * ¿Cuál es el estado del goal antes y después?
     * ¿Cuál es la intuición matemática?

4. **Tácticas avanzadas**:
   - omega: aritmética lineal
   - ring: álgebra conmutativa
   - norm_num: verificación numérica
   - decide: decisión de proposiciones finitas
   - aesop: búsqueda automática
   - Explica cuándo usar cada una

5. **Verificación**:
   - Asegúrate de que el código compile sin errores
   - Indica los imports exactos de Mathlib necesarios
   - Proporciona un lakefile.lean si es necesario

6. **Extensiones**:
   - Sugiere 3 teoremas relacionados que se podrían demostrar como extensión
   - ¿Qué parte de la prueba podría automatizarse más?

Formato: bloques de código Lean 4 intercalados con explicaciones en español.`,
        porque:
          "Lean 4 es el asistente de pruebas con mayor momentum en 2026 (gracias a Mathlib4 y al proyecto de Terence Tao). Claude puede ayudar tanto a principiantes como a expertos: sugiere tácticas, depura pruebas que no compilan, y explica la intuición detrás de cada paso formal.",
        nivel: "avanzado",
        ia: "claude",
        tags: ["Lean4", "Mathlib", "pruebas-formales", "tácticas", "verificación"],
      },
    ],
  },
  {
    id: "logistica",
    titulo: "Logística y Cadenas de Suministro",
    subtitulo:
      "Modelado de cadenas, simulación de eventos discretos, ruteo de vehículos, planificación de producción",
    icono: "Truck",
    color: "from-yellow-400 to-amber-500",
    intro:
      "La investigación en logística y supply chain management se beneficia enormemente de la IA: desde la formulación de modelos estocásticos de inventario hasta la simulación de cadenas de suministro completas con SimPy, pasando por la implementación de algoritmos estado del arte para VRP y scheduling. Claude puede generar tanto modelos matemáticos rigurosos como simulaciones ejecutables con análisis de escenarios.",
    prompts: [
      {
        id: "log-1",
        titulo: "Simulación completa de cadena de suministro",
        descripcion:
          "Modelo de simulación de eventos discretos con análisis de riesgo y optimización integrada",
        prompt: `Necesito modelar y simular una cadena de suministro con las siguientes características:
- Estructura: [N] proveedores → [M] plantas → [K] centros de distribución → [L] clientes
- Contexto: [ejemplo: distribución de medicamentos en el Valle de Aburrá con restricciones de cadena de frío]
- Estocásticidad: [lead times log-normal, demanda con tendencia + estacionalidad + ruido, disrupciones aleatorias]
- Decisiones: [niveles de inventario, asignación de proveedores, rutas, modo de transporte]

En Python 3.12+ con SimPy (simulación de eventos discretos) + scipy + matplotlib:

1. **Modelo de simulación**:
   - Define entidades: productos, órdenes, vehículos, instalaciones
   - Procesos SimPy para cada nodo: proveedor (producción), planta (transformación), CD (almacenamiento), cliente (demanda)
   - Generación de demanda: modelo ARIMA o Prophet con estacionalidad + choques aleatorios
   - Lead times: distribución log-normal calibrada con datos históricos
   - Disrupciones: proceso de Poisson para eventos de ruptura (frecuencia λ, duración exponencial)
   - Capacidad limitada en cada nodo (recursos SimPy)

2. **Políticas de inventario** — implementa y compara:
   - (s, Q): punto de reorden + cantidad fija
   - (s, S): punto de reorden + order-up-to level
   - (R, S): revisión periódica + order-up-to
   - (R, s, S): revisión periódica con punto de reorden
   - Para cada política: calcula parámetros óptimos analíticamente (Zipkin, Axsäter) y por simulación

3. **Efecto bullwhip (látigo)**:
   - Mide la amplificación de varianza en cada eslabón
   - Ratio de varianza de órdenes / varianza de demanda
   - Implementa estrategias de mitigación: VMI, information sharing, order smoothing
   - Cuantifica el impacto de cada estrategia

4. **Optimización integrada**:
   - Modelo de network design (MILP con Gurobi): localización óptima de CDs
   - Modelo de asignación de proveedores multi-criterio
   - Integra resultados de optimización en la simulación

5. **Análisis de riesgo**:
   - Simulación Monte Carlo: 1,000 réplicas con diferentes semillas
   - Value at Risk (VaR) y Conditional VaR del costo total
   - Análisis de sensibilidad: ¿qué parámetros impactan más? (tornado diagram)
   - Stress testing: ¿qué pasa si un proveedor clave falla por 2 semanas?

6. **Dashboard de KPIs**:
   - Fill rate, OTIF (On Time In Full), rotación de inventario
   - Cash-to-cash cycle time, costo total por unidad
   - Nivel de servicio por producto/cliente
   - Visualizaciones con matplotlib/plotly: evolución temporal, distribución de KPIs

7. **Código modular** con clases: SupplyChain, Node, Product, Policy, Simulator, Analyzer.`,
        porque:
          "La simulación de cadenas de suministro permite evaluar decisiones que no se pueden analizar analíticamente. Claude genera frameworks SimPy completos con políticas de inventario comparables, análisis de riesgo Monte Carlo y métricas estándar de la industria.",
        nivel: "avanzado",
        ia: "claude",
        tags: ["supply-chain", "SimPy", "simulación", "inventario", "bullwhip", "Monte-Carlo"],
      },
      {
        id: "log-2",
        titulo: "Vehicle Routing Problem con variantes realistas",
        descripcion:
          "Modelado exacto + ALNS para VRP con flota eléctrica, ventanas de tiempo y recarga",
        prompt: `Tengo un problema de ruteo de vehículos con estas características realistas:
- Clientes: [N — ejemplo: 120 clientes en el Área Metropolitana del Valle de Aburrá]
- Coordenadas: [latitud/longitud reales]
- Demanda: [peso y volumen por cliente]
- Flota: [ejemplo: 8 vehículos eléctricos con autonomía de 180 km, 4 camiones diésel de backup]
- Estaciones de recarga: [ejemplo: 6 estaciones con 2 cargadores cada una, tiempo de recarga función del SOC]
- Ventanas de tiempo: [duras o suaves con penalización]
- Restricciones adicionales: [restricciones de acceso vehicular en zonas del centro, zonas de carga/descarga con tiempos limitados]
- Objetivo: [minimizar costo total = distancia + tiempo + energía + penalizaciones]

Desarrolla una solución completa:

1. **Formulación MILP** (modelo exacto):
   - Variables de flujo binarias x_ijk (arco i→j por vehículo k)
   - Variables de tiempo de llegada s_ik
   - Variables de carga b_ik (estado de batería o carga del vehículo)
   - Restricciones: capacidad, ventanas de tiempo (Big-M o MTZ), eliminación de subtour, recarga
   - Modelo linealizado (evita productos de variables)
   - Implementación Gurobi 11 con lazy constraints para subtour elimination

2. **ALNS (Adaptive Large Neighborhood Search)**:
   - **Operadores de destrucción** (8+):
     * Random removal, worst removal, Shaw removal (similitud)
     * Cluster removal (remueve clientes geográficamente cercanos)
     * Route removal (elimina una ruta completa)
     * Time-based removal (clientes en ventana de tiempo similar)
     * Historical worst (basado en historial de inserciones costosas)
     * Zone-based removal (por zona de la ciudad)
   - **Operadores de reparación** (6+):
     * Greedy insertion (menor costo incremental)
     * Regret-k insertion (k=2,3)
     * Random best insertion (entre top-3)
     * Cluster-first route-second
     * Savings-based (Clarke-Wright adaptado)
     * Neural-guided (si tienes modelo ML pre-entrenado)
   - **Mecanismo adaptativo**: roulette wheel con pesos actualizados por segmento
   - **Criterio de aceptación**: SA con reheating periódico

3. **Búsqueda local intensiva**:
   - Movimientos intra-ruta: 2-opt, or-opt(1,2,3), reverse
   - Movimientos inter-ruta: relocate, swap, cross-exchange
   - Evaluación eficiente: O(1) usando concatenación de structs
   - Orden de exploración: aleatoria con first-improvement

4. **Componente de recarga** (para vehículos eléctricos):
   - Función de recarga no lineal (carga rápida hasta 80%, luego lenta)
   - Decisión: ¿cuándo y dónde recargar? ¿Cuánto recargar?
   - Inserción de estaciones de recarga como post-processing

5. **Visualización con folium** (mapas interactivos):
   - Mapa del Valle de Aburrá con rutas coloreadas por vehículo
   - Popup en cada cliente: ventana de tiempo, demanda, hora de visita
   - Estaciones de recarga marcadas con nivel de uso
   - Timeline de cada vehículo (Gantt chart)
   - Exporta a HTML interactivo

6. **Benchmarking**:
   - Instancias estándar: Solomon (VRPTW), Schneider et al. (E-VRPTW)
   - Compara con mejores conocidos (BKS)
   - Tabla de resultados en formato de journal

7. **Análisis de sensibilidad**: ¿cómo cambia la solución si aumento autonomía de la batería? ¿Si agrego estaciones de recarga?`,
        porque:
          "El VRP con vehículos eléctricos (E-VRPTW) es un problema de alta relevancia práctica y académica en 2026 (transición a flotas eléctricas). Claude puede generar tanto el modelo exacto como una metaheurística sofisticada con componente de recarga, además de visualizaciones geográficas con folium.",
        nivel: "avanzado",
        ia: "claude",
        tags: ["E-VRPTW", "ALNS", "OR-Tools", "folium", "ruteo", "Gurobi"],
      },
    ],
  },
];

// ============================================================
// PREPARACIÓN DE CLASES
// ============================================================

export const seccionClases: Seccion = {
  id: "clases",
  titulo: "Preparación de Clases",
  subtitulo:
    "Diseño curricular por competencias, material didáctico, evaluaciones y pedagogía activa",
  icono: "GraduationCap",
  color: "from-violet-400 to-purple-500",
  intro:
    "Claude puede transformar tu preparación de clases: desde generar syllabi alineados con la taxonomía de Bloom revisada, hasta crear bancos de problemas con dificultad calibrada, diseñar actividades de aula invertida, y elaborar rúbricas analíticas con descriptores específicos — no genéricos. La clave es dar contexto suficiente: nivel de los estudiantes, prerequisitos, y qué tipo de pensamiento quieres desarrollar.",
  prompts: [
    {
      id: "cls-1",
      titulo: "Diseñar un syllabus por competencias completo",
      descripcion:
        "Programa de curso alineado con resultados de aprendizaje medibles y taxonomía de Bloom",
      prompt: `Actúa como un experto en diseño curricular universitario con experiencia en programas de ingeniería acreditados. Necesito diseñar el syllabus de:

**Curso**: [nombre — ejemplo: "Métodos de Optimización" o "Análisis de Datos con Python"]
**Nivel**: [pregrado semestre 7 / maestría / doctorado]
**Duración**: [16 semanas, 3 horas presenciales + 1 hora práctica por semana]
**Prerrequisitos**: [lista — ejemplo: "Álgebra lineal, cálculo multivariado, probabilidad básica, programación en Python"]
**Perfil de estudiantes**: [ejemplo: "Ingenieros matemáticos y de sistemas, semestre 7-8, saben Python pero no tienen experiencia con solvers de optimización"]
**Tamaño del grupo**: [ejemplo: 25-30 estudiantes]

Genera un syllabus completo y profesional:

1. **Identificación del curso**: código, créditos, clasificación (obligatorio/electivo), componente (teórico/práctico/teórico-práctico)

2. **Descripción y justificación**: ¿por qué este curso es importante en el plan de estudios? ¿Qué brecha de competencias llena?

3. **Resultados de aprendizaje** (5-6):
   - Usa verbos de la taxonomía de Bloom REVISADA (Anderson & Krathwohl 2001)
   - Cada resultado con: verbo + contenido + contexto + criterio de calidad
   - Ejemplo: "Formular modelos de programación lineal entera mixta para problemas de logística, verificando la corrección de restricciones mediante instancias de prueba"
   - Mapea cada resultado al nivel de Bloom: recordar → comprender → aplicar → analizar → evaluar → crear

4. **Contenido semana por semana** (16 semanas):
   - Tema principal y subtemas
   - Resultado de aprendizaje asociado
   - Nivel de Bloom predominante esa semana
   - Lectura obligatoria (capítulo específico de libro o paper)
   - Actividad práctica o laboratorio
   - Entregable (si aplica)

5. **Metodología pedagógica**:
   - Combina: clase magistral (máx 40%), aprendizaje activo (mín 40%), trabajo autónomo (20%)
   - Especifica qué semanas usan aula invertida, ABP, pair programming, etc.
   - Uso de herramientas computacionales por semana

6. **Sistema de evaluación** (debe sumar 100%):
   - Al menos 5 instrumentos diferentes con peso y semana
   - Incluye evaluación formativa (sin nota) y sumativa
   - Diseña al menos 1 evaluación auténtica (problema real, no ejercicio de libro)
   - Incluye auto-evaluación y co-evaluación en al menos 1 actividad

7. **Política de uso de IA**:
   - Define qué está permitido y qué no, con gradientes
   - Ejemplos: "Pueden usar Claude para verificar soluciones pero deben documentar qué prompts usaron y qué modificaron"
   - Estrategia anti-dependencia: actividades que no se pueden resolver solo con IA

8. **Recursos**:
   - Libro de texto principal + 2 complementarios
   - Papers fundamentales del área (5-8)
   - Software: versiones específicas, cómo instalar
   - Datasets para prácticas

9. **Cronograma visual**: tabla Markdown con semanas, temas, evaluaciones y entregables

Formato: Markdown limpio, listo para convertir a PDF o subir al LMS.`,
      porque:
        "Un buen syllabus ahorra semanas de improvisación durante el semestre. Claude genera borradores completos con alineamiento constructivo (Biggs): cada resultado de aprendizaje tiene evaluaciones y actividades que lo desarrollan explícitamente.",
      nivel: "basico",
      ia: "claude",
      tags: ["syllabus", "competencias", "Bloom", "diseño-curricular"],
    },
    {
      id: "cls-2",
      titulo: "Banco de problemas con dificultad calibrada y errores comunes",
      descripcion:
        "Genera ejercicios con soluciones paso a paso, trampas frecuentes y variantes",
      prompt: `Genera un banco de 12 problemas sobre [TEMA — ejemplo: "Análisis de convergencia de métodos iterativos para sistemas lineales (Jacobi, Gauss-Seidel, SOR)"] para un curso de [NIVEL — ejemplo: maestría en matemáticas aplicadas].

Contexto de los estudiantes: [ejemplo: ya vieron álgebra lineal y análisis numérico básico, saben programar en Python, pero es su primer curso de posgrado]

Para cada problema incluye:

1. **Enunciado** claro y autocontenido:
   - Usa contexto del mundo real colombiano cuando sea natural (no forzado)
   - Incluye datos numéricos específicos (no solo "encuentre el...")
   - Clasifica: conceptual / procedimental / de aplicación / de análisis

2. **Dificultad calibrada** (1-5):
   ★ Aplicación directa de una definición o fórmula
   ★★ Requiere combinar 2 conceptos
   ★★★ Requiere razonamiento no trivial o demostración corta
   ★★★★ Problema abierto o que requiere creatividad
   ★★★★★ Nivel de examen de doctorado o pregunta de investigación

3. **Solución completa** paso a paso:
   - Cada paso justificado con el teorema o propiedad que usa
   - Cálculos intermedios explícitos (no saltar pasos)
   - Si hay cómputo: incluye el código Python que verifica la respuesta

4. **Errores frecuentes** (2-3 por problema):
   - Describe el error que cometen los estudiantes
   - Explica POR QUÉ lo cometen (malentendido conceptual subyacente)
   - Cómo detectar y prevenir el error

5. **Variante más difícil**: modifica el problema para subir 1 nivel de dificultad

6. **Conexiones**: ¿con qué otros temas del curso se relaciona este problema?

7. **Criterios de evaluación**: ¿qué espero en una respuesta de 10/10 vs. 7/10 vs. 5/10?

Distribución de dificultad:
- 3 problemas ★-★★ (accesibles para todos, construyen confianza)
- 5 problemas ★★-★★★ (nivel medio, la mayoría de la evaluación)
- 3 problemas ★★★★ (retadores, diferencian a los mejores)
- 1 problema ★★★★★ (bonus, pregunta abierta de investigación)

Formato: LaTeX compilable con el paquete exam o exsheets.`,
      porque:
        "Los mejores bancos de problemas tienen dificultad calibrada y documentan los errores comunes — algo que solo viene con años de experiencia docente. Claude puede generar esta experiencia condensada: soluciones detalladas, trampas frecuentes, y variantes para reutilizar el problema.",
      nivel: "basico",
      ia: "claude",
      tags: ["ejercicios", "LaTeX", "banco-problemas", "errores-comunes"],
    },
    {
      id: "cls-3",
      titulo: "Diseñar sesión completa de aula invertida",
      descripcion:
        "Material pre-clase + actividad en clase + evaluación formativa, todo articulado",
      prompt: `Diseña una sesión completa de aula invertida (flipped classroom) para:

**Tema**: [ejemplo: "Descomposición en Valores Singulares (SVD) y sus aplicaciones"]
**Curso**: [ejemplo: Álgebra Lineal Computacional, pregrado semestre 6]
**Duración de clase**: 110 minutos
**Estudiantes**: [ejemplo: 28 estudiantes, ingeniería matemática y de sistemas]
**Prerequisito de la sesión**: ya vieron eigenvalores y eigenvectores la semana pasada

=== FASE PRE-CLASE (estudiante hace solo, 45-60 min) ===

1. **Video explicativo** (guion detallado, máximo 12 minutos):
   - Minuto 0-2: motivación con ejemplo visual (compresión de imagen)
   - Minuto 2-7: definición de SVD, A = UΣVᵀ, con ejemplo numérico 3×2
   - Minuto 7-10: interpretación geométrica (qué hacen U, Σ, V a una esfera unitaria)
   - Minuto 10-12: aplicaciones: PCA, compresión, pseudo-inversa, rango numérico
   - Para cada minuto: describe qué se muestra en pantalla, qué se dice, qué animación

2. **Lectura dirigida** (15-20 min):
   - Secciones específicas del libro de texto con preguntas guía
   - "Mientras lees, responde: ¿por qué los valores singulares son siempre no negativos?"

3. **Quiz pre-clase** (5-8 preguntas, 10 min, en el LMS):
   - 3 preguntas de comprensión conceptual (verdadero/falso con justificación)
   - 2 preguntas de cálculo directo (ejemplo: encuentra σ₁ dado que AᵀA = ...)
   - 2 preguntas de conexión con temas previos
   - Retroalimentación automática inmediata para cada respuesta
   - El profesor revisa resultados antes de la clase para ajustar

=== FASE EN CLASE (110 minutos) ===

4. **Apertura: pregunta provocadora** (5 min):
   - "¿Cuántos números necesitamos para almacenar una imagen de 1000×1000? ¿Y si solo necesitamos el 95% de la información?"
   - Genera discusión en parejas

5. **Mini-lectura de refuerzo** (15 min):
   - Solo los conceptos que el quiz pre-clase mostró débiles
   - Usa visualizaciones interactivas (prepara un notebook de Jupyter o GeoGebra)
   - Incluye 2-3 preguntas de verificación rápida (Kahoot / Mentimeter)

6. **Actividad principal: reto colaborativo** (50 min):
   - Grupos de 4 personas
   - Problema: "Comprimir la imagen adjunta (256×256) usando SVD. Encuentren el mínimo número de valores singulares k que preserva el 95% de la información (medida con norma de Frobenius)."
   - Entregable: notebook de Jupyter con código, gráfica de error vs. k, y un párrafo de interpretación
   - El profesor circula y hace preguntas socráticamente

7. **Socialización y debate** (20 min):
   - 3 grupos presentan (5 min cada uno)
   - Clase discute: ¿todos obtuvieron el mismo k? ¿Por qué podría variar?
   - Conexión con PCA: ¿qué relación hay?

8. **Cierre y ticket de salida** (10 min):
   - "En una frase, ¿cuál es la idea más importante de la SVD?"
   - "¿Qué pregunta te queda sin resolver?"
   - Se recoge anónimamente para planear la siguiente sesión

9. **Mini-quiz de salida** (10 min):
   - 3 preguntas que evalúan los resultados de aprendizaje de la sesión
   - Se revisa en la siguiente clase

=== FASE POST-CLASE ===

10. **Tarea** (entrega en 1 semana):
    - Ejercicio que extiende: aplica SVD a reducción de dimensionalidad de un dataset real
    - Parte teórica: demostrar que la mejor aproximación de rango k es la SVD truncada (teorema de Eckart-Young)

11. **Recurso para profundizar**: video de 3Blue1Brown sobre transformaciones lineales, paper de Strang sobre SVD.`,
      porque:
        "El aula invertida bien diseñada tiene 3 fases articuladas (pre-clase, en clase, post-clase) donde cada fase prepara la siguiente. Claude genera la secuencia completa con contenido específico para tu tema — no plantillas genéricas.",
      nivel: "basico",
      ia: "claude",
      tags: ["aula-invertida", "pedagogía-activa", "evaluación-formativa", "SVD"],
    },
    {
      id: "cls-4",
      titulo: "Rúbrica analítica con descriptores específicos",
      descripcion:
        "Rúbricas detalladas que evalúan exactamente lo que quieres medir, no genéricas",
      prompt: `Crea una rúbrica analítica detallada para evaluar:
**Tipo de entregable**: [proyecto de investigación / presentación oral / código computacional / reporte técnico / paper]
**Tema del curso**: [ejemplo: "Proyecto final de Ciencia de Datos: análisis predictivo con datos reales"]
**Nivel**: [ejemplo: maestría en ciencia de datos y analítica]
**Peso en nota final**: [ejemplo: 30%]

La rúbrica debe ser ESPECÍFICA a este entregable (NO genérica):

1. **Criterios de evaluación** (6-8, específicos del dominio):
   - Ejemplo para ciencia de datos: "Calidad del EDA", "Justificación de preprocesamiento", "Rigor en validación del modelo", "Interpretabilidad y comunicación de resultados", "Calidad del código", "Reproducibilidad"
   - NO criterios genéricos como "Presentación" o "Esfuerzo"

2. **Niveles de desempeño** (4) para cada criterio:
   - Sobresaliente (5.0): describe exactamente qué se ve
   - Bueno (4.0): describe qué tiene y qué le falta vs sobresaliente
   - Aceptable (3.0): describe el mínimo aceptable
   - Insuficiente (<3.0): describe qué errores o ausencias lo hacen insuficiente
   - Los descriptores deben ser OBSERVABLES Y ESPECÍFICOS:
     * MAL: "Buen análisis de datos" (subjetivo)
     * BIEN: "El EDA incluye análisis de distribuciones, correlaciones y missing patterns con al menos 6 visualizaciones interpretadas correctamente"

3. **Puntajes** que sumen 100:
   - Asigna pesos diferentes a cada criterio (no todos iguales)
   - Los criterios más importantes del curso pesan más
   - Justifica la distribución de pesos

4. **Sección de retroalimentación cualitativa**:
   - 3 preguntas guía para que el evaluador dé feedback específico:
     * "¿Cuál fue la decisión metodológica más interesante?"
     * "¿Qué mejoraría significativamente la calidad del trabajo?"
     * "¿Qué error conceptual, si alguno, necesita corrección?"

5. **Calibración**:
   - Describe cómo calibrar la rúbrica con otro evaluador (inter-rater reliability)
   - Sugiere un ejercicio de calibración con un ejemplo de entregable

6. **Formatos**:
   - Tabla en Markdown (para compartir por LMS)
   - Tabla en LaTeX (para documentos oficiales)
   - Versión simplificada para estudiantes (sin pesos internos, solo descriptores)`,
      porque:
        "Las rúbricas genéricas no evalúan lo que importa. Claude genera descriptores observables y específicos para tu área, no frases vacías como 'demuestra comprensión'. La diferencia entre una rúbrica mediocre y una excelente está en los descriptores.",
      nivel: "basico",
      ia: "claude",
      tags: ["rúbricas", "evaluación", "descriptores", "retroalimentación"],
    },
    {
      id: "cls-5",
      titulo: "Diseñar evaluación auténtica con IA integrada",
      descripcion:
        "Evaluación que no se puede resolver solo con IA y que desarrolla pensamiento crítico",
      prompt: `Diseña una evaluación auténtica para un curso de [TEMA] que:
- Sea resistente a la copia con IA (no se puede resolver solo pegando el enunciado en ChatGPT/Claude)
- Desarrolle habilidades de pensamiento crítico y juicio profesional
- Sea relevante para la práctica profesional real

Contexto: [ejemplo: estudiantes de maestría en analítica, curso de Machine Learning, semana 12/16]

Estructura la evaluación:

1. **Contexto real**: usa un dataset real y público (indica cuál y de dónde descargarlo) con un problema de negocio concreto

2. **Componente de decisión**: los estudiantes deben tomar y JUSTIFICAR decisiones que no tienen una respuesta única:
   - "¿Por qué elegiste este modelo y no otro? Argumenta con evidencia."
   - "Tu cliente tiene presupuesto limitado para producción. ¿Qué trade-offs recomiendas?"

3. **Componente de crítica**: da un análisis INCORRECTO (con errores sutiles) y pide que lo identifiquen y corrijan
   - Proporciona un notebook con 3-5 errores metodológicos ocultos
   - Ejemplo: data leakage sutil, métrica inadecuada para el problema, interpretación incorrecta de SHAP values

4. **Componente de comunicación**: presentar resultados a una audiencia no técnica
   - "Prepara un memo de 1 página para el VP de Operaciones (no sabe ML)"

5. **Uso transparente de IA**:
   - "Puedes usar Claude/ChatGPT pero debes incluir un apéndice con: qué le preguntaste, qué te respondió, y qué modificaste y por qué"
   - Evalúa la CALIDAD del uso de IA (¿hizo preguntas inteligentes? ¿validó las respuestas?)

6. **Rúbrica de evaluación** alineada con estos componentes`,
      porque:
        "En 2026, las evaluaciones tradicionales (resolver un ejercicio) son obsoletas porque la IA las resuelve. Las evaluaciones auténticas evalúan juicio, decisión y pensamiento crítico — habilidades que la IA potencia pero no reemplaza.",
      nivel: "intermedio",
      ia: "claude",
      tags: ["evaluación-auténtica", "pensamiento-crítico", "anti-IA", "rúbrica"],
    },
  ],
};

// ============================================================
// INVESTIGACIÓN Y PAPERS
// ============================================================

export const seccionInvestigacion: Seccion = {
  id: "investigacion",
  titulo: "Investigación y Publicación",
  subtitulo:
    "Revisión de literatura, escritura académica, LaTeX de calidad editorial, respuesta a reviewers",
  icono: "BookOpen",
  color: "from-teal-400 to-emerald-500",
  intro:
    "Claude puede ser tu asistente de investigación más productivo: procesa y sintetiza papers que tú le proporcionas (no busca por sí solo), estructura argumentos, mejora la escritura académica en inglés o español, genera código LaTeX impecable, y te prepara para responder a reviewers difíciles. La clave es darle contexto: sube tus notas, borradores y papers de referencia a un Proyecto de Claude para mantener el contexto entre sesiones.",
  prompts: [
    {
      id: "inv-1",
      titulo: "Revisión sistemática de literatura con framework PRISMA",
      descripcion:
        "Protocolo completo para revisión de literatura con análisis, síntesis y detección de gaps",
      prompt: `Estoy preparando una revisión de literatura sobre [TEMA — ejemplo: "Aplicaciones de reinforcement learning en problemas de scheduling de producción"].

Ayúdame a estructurar el proceso siguiendo PRISMA 2020:

1. **Preguntas de investigación** (3-4):
   - RQ1: ¿Qué algoritmos de [X] se han aplicado a [Y]?
   - RQ2: ¿Qué resultados se han obtenido vs métodos clásicos?
   - RQ3: ¿Cuáles son las limitaciones y gaps?
   - Usa formato PICO si aplica (Población, Intervención, Comparación, Outcome)

2. **Estrategia de búsqueda**:
   - Genera strings de búsqueda optimizados para:
     * Scopus: TITLE-ABS-KEY(...)
     * Web of Science: TS=(...)
     * IEEE Xplore y ACM Digital Library
   - Usa operadores booleanos y truncamiento apropiados
   - Incluye sinónimos y términos relacionados

3. **Criterios de inclusión/exclusión**:
   - Período: [ejemplo: 2019-2026]
   - Tipo de publicación: journal, conferencia tier-1
   - Idioma, disponibilidad
   - Criterios de calidad mínima

4. **Plantilla de extracción de datos** (tabla con columnas):
   - Referencia, año, journal/conferencia, factor de impacto
   - Problema específico abordado
   - Método propuesto
   - Benchmark/datos usados
   - Métricas reportadas y resultados vs baseline
   - Limitaciones declaradas por los autores
   - Código disponible (sí/no, link)

5. **Taxonomía de clasificación**:
   - Eje 1: tipo de problema (flow shop, job shop, flexible, etc.)
   - Eje 2: tipo de método (model-based RL, model-free, hybrid, etc.)
   - Eje 3: representación del estado/acción
   - Genera un diagrama de clasificación en formato describible

6. **Ahora, procesa estos papers** (pega abstracts o secciones clave):
[PEGA AQUÍ ABSTRACTS O TEXTO DE PAPERS]

Para cada paper procesado:
- Clasifícalo según la taxonomía
- Extrae los datos para la plantilla
- Evalúa la calidad metodológica (1-5, con justificación)
- Identifica cómo se diferencia de tu trabajo
- Nota si hay contradicciones con otros papers del corpus

7. **Síntesis**:
   - Redacta una sección de Related Work de 1200-1500 palabras
   - Organiza por tema (no cronológicamente)
   - Identifica 3-5 gaps de investigación explícitos
   - Concluye posicionando tu contribución en los gaps identificados`,
      porque:
        "IMPORTANTE: Claude NO busca papers. Tú buscas en Scopus/WoS/Scholar y le pasas los abstracts o secciones clave. Claude es excelente procesando, clasificando y sintetizando lo que le proporcionas — puede procesar docenas de abstracts en minutos y detectar patrones que tú podrías pasar por alto.",
      nivel: "intermedio",
      ia: "claude",
      tags: ["revisión-literatura", "PRISMA", "síntesis", "gaps", "taxonomía"],
    },
    {
      id: "inv-2",
      titulo: "Mejorar escritura académica y simular peer review",
      descripcion:
        "Revisión completa de tu manuscrito como si fuera un reviewer exigente de journal Q1",
      prompt: `Actúa como Reviewer #2 — el más exigente — de [REVISTA — ejemplo: European Journal of Operational Research (EJOR), factor de impacto 6.5].

Contexto de la revista: [ejemplo: EJOR publica investigación en OR/MS con contribución metodológica clara. Espera rigor matemático, experimentación computacional sólida, y relevancia práctica.]

Revisa el siguiente texto de mi manuscrito. Evalúa con la severidad de un reviewer real:

=== CRITERIOS DE EVALUACIÓN ===

1. **Contribución y novedad** (crítico):
   - ¿Está clara la contribución? ¿Es suficientemente novedosa para esta revista?
   - ¿Se posiciona bien frente al estado del arte?
   - ¿El título y abstract reflejan la contribución real?

2. **Rigor metodológico** (crítico):
   - ¿Las hipótesis son razonables y explícitas?
   - ¿La formulación matemática es correcta? (verifica signos, dominios, consistencia)
   - ¿El método propuesto está bien justificado?

3. **Experimentación** (crítico):
   - ¿Son suficientes las instancias de prueba?
   - ¿La comparación es justa? (mismo tiempo, mismas instancias, tests estadísticos)
   - ¿Los resultados soportan las conclusiones?

4. **Escritura y estructura**:
   - ¿El inglés/español es fluido y preciso?
   - ¿Hay redundancias, ambigüedades o frases confusas?
   - ¿Las transiciones entre secciones son lógicas?

5. **Formato y estilo**:
   - ¿Las figuras son legibles y necesarias?
   - ¿Las tablas están bien formateadas?
   - ¿Las referencias están completas y actualizadas?

=== FORMATO DE LA REVISIÓN ===

Para cada problema encontrado:
- **Ubicación**: párrafo/sección exacta
- **Tipo**: Error crítico / Debilidad mayor / Debilidad menor / Sugerencia
- **Problema**: qué está mal y por qué
- **Sugerencia**: reescritura concreta o acción específica

Al final:
- **Recomendación**: Accept / Minor Revision / Major Revision / Reject
- **Resumen para el editor** (2-3 oraciones)
- **Resumen para los autores** (1 párrafo con las 3 mejoras más importantes)

TEXTO A REVISAR:
[PEGA TU MANUSCRITO O SECCIÓN AQUÍ]`,
      porque:
        "Simular el peer review antes de enviar puede ahorrarte meses de ida y vuelta. Claude identifica debilidades que un reviewer hostil señalaría. Consejo: haz esto 2-3 veces dándole diferentes 'personalidades' de reviewer (metodólogo estricto, aplicador práctico, teórico puro).",
      nivel: "intermedio",
      ia: "claude",
      tags: ["escritura", "peer-review", "manuscrito", "EJOR", "revisión"],
    },
    {
      id: "inv-3",
      titulo: "Generar LaTeX de calidad editorial y figuras TikZ",
      descripcion:
        "Templates, figuras vectoriales, tablas complejas, algoritmos y presentaciones Beamer profesionales",
      prompt: `Necesito generar LaTeX de calidad editorial. [ELIGE UNO O VARIOS]:

a) **Paper completo** en formato [Elsevier/Springer/IEEE/ACM]:
   - Template con todas las secciones (abstract, keywords, introducción, ..., referencias)
   - Configuración de paquetes optimizada (no paquetes redundantes)
   - Comandos personalizados para notación matemática frecuente
   - BibTeX formateado correctamente

b) **Figura TikZ/PGFplots profesional**:
   [DESCRIBE — ejemplo: "Diagrama de flujo de un algoritmo ALNS con 4 fases (destrucción, reparación, búsqueda local, aceptación), con flechas de decisión y colores por tipo de operación"]
   - Usa colores profesionales (no los colores por defecto)
   - Paleta: azules/grises para publicación formal, o colores vibrantes para presentación
   - Incluye leyenda si es necesario

c) **Tabla compleja de resultados**:
   [DESCRIBE — ejemplo: "Tabla con 8 columnas: Instancia, |V|, |E|, BKS, Mi-Método (best/avg/time), Gap(%)". 20 filas de datos agrupadas en Small/Medium/Large. El mejor valor en negrita."]
   - Usa booktabs (no líneas verticales)
   - siunitx para alineación decimal
   - Resaltado condicional del mejor valor
   - Fila de promedios al final

d) **Pseudocódigo de algoritmo** con algorithm2e:
   - Describe tu algoritmo en lenguaje natural
   - Genera pseudocódigo limpio con: Input, Output, foreach, if-else, return
   - Comenta las líneas no triviales
   - Usa notación consistente con el paper

e) **Presentación Beamer** profesional:
   - [N slides — ejemplo: 25 slides para conferencia de 20 minutos sobre optimización combinatoria]
   - Tema Beamer elegante (no el default azul): Metropolis, focus, o diseño personalizado
   - Estructura: motivación → problema → método → resultados → conclusiones
   - Figuras y tablas resumidas (no copiar del paper)
   - Slide de backup para preguntas

f) **Poster académico** (A0, landscape):
   - Estructura en 3-4 columnas
   - Secciones visuales claras
   - Figuras prominentes, texto mínimo
   - Usa beamerposter o tikzposter

Requisitos generales:
- Código LaTeX LIMPIO y bien comentado
- Que COMPILE sin errores (indica paquetes necesarios en el preámbulo)
- Estética profesional (nunca valores por defecto feos)
- Compatible con pdflatex, lualatex o xelatex (indica cuál)`,
      porque:
        "LaTeX puede ser extremadamente frustrante para figuras TikZ y tablas complejas. Claude genera código que compila a la primera y se ve profesional — ahorra horas de búsqueda en StackExchange.",
      nivel: "basico",
      ia: "claude",
      tags: ["LaTeX", "TikZ", "Beamer", "booktabs", "PGFplots", "poster"],
    },
    {
      id: "inv-4",
      titulo: "Responder a reviewers con estrategia y diplomacia",
      descripcion:
        "Genera respuestas punto por punto a los comentarios de los revisores de tu paper",
      prompt: `Recibí la decisión de [Major Revision / Minor Revision] de [REVISTA]. Necesito preparar la respuesta a los revisores.

Comentarios del Reviewer 1:
[PEGA LOS COMENTARIOS]

Comentarios del Reviewer 2:
[PEGA LOS COMENTARIOS]

Comentarios del Editor:
[PEGA LOS COMENTARIOS]

Mi contexto: [qué cambios ya hice, qué puedo cambiar, qué NO puedo o NO quiero cambiar y por qué]

Genera la respuesta con esta estructura:

1. **Carta al editor** (1 párrafo):
   - Agradece la oportunidad de revisar
   - Resume los cambios principales
   - Indica que todas las sugerencias fueron consideradas cuidadosamente

2. **Respuesta punto por punto** a cada reviewer:
   - Formato para cada comentario:
     * "Reviewer X, Comment Y:" [cita el comentario textual en itálica]
     * "Response:" [tu respuesta con tono profesional y constructivo]
     * "Changes made:" [describe el cambio específico en el manuscrito, con página/línea]

   - Para comentarios con los que ESTÁS DE ACUERDO:
     * Agradece la observación
     * Describe el cambio realizado
     * Cita el texto modificado

   - Para comentarios con los que NO ESTÁS DE ACUERDO:
     * Agradece la perspectiva
     * Explica tu posición con evidencia (cita papers, muestra datos)
     * Ofrece un compromiso si es posible
     * NUNCA seas confrontacional. Usa: "We respectfully note that..." o "While we appreciate this perspective..."

   - Para experimentos adicionales solicitados:
     * Si los haces: presenta los resultados nuevos
     * Si no puedes: explica por qué y propón una alternativa

3. **Cover letter actualizada** si se requiere

4. **Lista de cambios** (changelog) con marcadores de color en el PDF revisado

Tono general: profesional, agradecido, seguro pero no arrogante. Cada respuesta debe demostrar que tomaste el comentario en serio.`,
      porque:
        "Responder a reviewers es un arte diplomático. Claude puede ayudarte a mantener el tono correcto (agradecido pero firme), estructurar respuestas punto por punto, y — crucialmente — preparar respuestas para comentarios con los que no estás de acuerdo sin sonar defensivo.",
      nivel: "intermedio",
      ia: "claude",
      tags: ["reviewers", "revision", "respuesta", "diplomacia", "journal"],
    },
  ],
};

// ============================================================
// CÓDIGO CIENTÍFICO
// ============================================================

export const seccionCodigo: Seccion = {
  id: "codigo",
  titulo: "Código Científico",
  subtitulo:
    "Python, R, Julia, MATLAB — flujos de trabajo para computación científica de alto rendimiento",
  icono: "Code",
  color: "from-green-400 to-emerald-500",
  intro:
    "Claude genera código científico de alta calidad en Python 3.12+, Julia 1.11+, R 4.x y MATLAB. Puede traducir entre lenguajes preservando la semántica numérica, optimizar rendimiento con vectorización y JIT (Numba, JAX), crear visualizaciones de calidad publicable, y documentar código para reproducibilidad. Especialmente fuerte: genera código que no solo funciona, sino que es idiomático en el lenguaje destino.",
  prompts: [
    {
      id: "cod-1",
      titulo: "Traducir entre lenguajes científicos idiomáticamente",
      descripcion:
        "Convierte código entre Python, R, Julia y MATLAB preservando semántica numérica y estilo",
      prompt: `Traduce el siguiente código de [ORIGEN — ejemplo: MATLAB] a [DESTINO — ejemplo: Python 3.12+ con numpy/scipy]:

\`\`\`[lenguaje_origen]
[PEGA TU CÓDIGO AQUÍ]
\`\`\`

**Contexto**: [qué hace el código, en qué proyecto se usa, qué precisión numérica necesito]

Requisitos para la traducción:

1. **Semántica exacta**:
   - Verifica que ambas versiones produzcan los MISMOS resultados numéricos
   - Cuidado con: indexación (MATLAB/Julia/R: 1-based vs Python: 0-based)
   - Cuidado con: orden de almacenamiento (MATLAB: column-major vs C/Python: row-major)
   - Cuidado con: convenciones de broadcast
   - Cuidado con: generación de números aleatorios (semillas no son equivalentes entre lenguajes)

2. **Traducción idiomática** (no literal):
   - MATLAB for loops → numpy vectorización
   - MATLAB cell arrays → Python listas/diccionarios según el caso
   - R data.frame → pandas DataFrame (no numpy arrays)
   - Julia's multiple dispatch → Python clases o funciones tipadas
   - Usa las librerías estándar del destino (scipy.linalg, no implementación manual)

3. **Equivalencias de funciones** (tabla de mapeo):
   - [origen] → [destino] para cada función usada
   - Señala funciones SIN equivalente directo e impleméntalas

4. **Manejo de diferencias de precisión**:
   - MATLAB usa float64 por defecto, Python/numpy también, Julia Float64
   - R usa double, pero cuidado con integer overflow
   - Documenta si hay diferencias en resultados por precisión

5. **Tests de verificación**:
   - Genera un script de test que ejecute ambas versiones con los mismos datos de entrada
   - Compara resultados con tolerancia numérica apropiada (rtol=1e-10 o similar)
   - Incluye edge cases: matrices singulares, vectores vacíos, NaN/Inf

6. **Documentación**:
   - Type hints (Python), docstrings en estilo del lenguaje destino
   - Notas sobre dependencias y versiones requeridas

7. **Mejoras opcionales**: si el código original es ineficiente, propón optimizaciones en el lenguaje destino (pero primero genera la traducción fiel).`,
      porque:
        "La traducción literal entre lenguajes produce código feo e ineficiente. Claude traduce idiomáticamente — por ejemplo, un loop de MATLAB se convierte en operación vectorizada de numpy, no en un for loop de Python. Además conoce las sutilezas de indexación y almacenamiento.",
      nivel: "intermedio",
      ia: "claude",
      tags: ["traducción", "MATLAB", "Julia", "R", "Python", "interoperabilidad"],
    },
    {
      id: "cod-2",
      titulo: "Optimizar rendimiento de código numérico",
      descripcion:
        "Profiling, vectorización, Numba JIT, JAX, paralelismo y aceleración GPU",
      prompt: `Mi código en [LENGUAJE — ejemplo: Python] es demasiado lento. Tarda [X — ejemplo: 45 minutos] en procesar [Y — ejemplo: una simulación de Monte Carlo con 1M escenarios para un modelo de 200 variables].

\`\`\`[lenguaje]
[PEGA TU CÓDIGO AQUÍ]
\`\`\`

Analiza y optimiza sistemáticamente:

1. **Profiling** (identifica los cuellos de botella):
   - Genera código de profiling con cProfile y line_profiler
   - Identifica qué líneas/funciones consumen más tiempo
   - Mide también memoria con memory_profiler y tracemalloc
   - ¿Hay copias de arrays innecesarias? ¿Hay re-cálculos evitables?

2. **Nivel 1 — Algoritmo** (mayor impacto):
   - ¿El algoritmo es el correcto? ¿Hay uno asintóticamente mejor?
   - ¿Se puede reformular el problema para evitar cálculos redundantes?
   - Memoización, programación dinámica, aproximaciones

3. **Nivel 2 — Vectorización** (numpy/scipy):
   - Reemplaza todos los loops de Python por operaciones vectorizadas
   - Usa scipy.linalg para álgebra lineal (usa BLAS/LAPACK internamente)
   - Broadcasting en vez de meshgrid cuando sea posible
   - Usa np.einsum para contracciones tensorials complejas

4. **Nivel 3 — JIT Compilation**:
   - **Numba @njit**: para funciones numéricas puras que no se pueden vectorizar
   - **Numba @vectorize**: para ufuncs personalizadas
   - Muestra cómo: anotar tipos, evitar Python objects, usar parallel=True
   - **JAX (jax.jit + jax.vmap)**: como alternativa funcional, especialmente si hay gradientes
   - Compara rendimiento: Python puro vs numpy vs Numba vs JAX

5. **Nivel 4 — Paralelismo**:
   - multiprocessing.Pool para tareas CPU-bound independientes
   - concurrent.futures para abstracción de alto nivel
   - joblib.Parallel para loops embarazosamente paralelos
   - Estima el speedup con la ley de Amdahl

6. **Nivel 5 — GPU** (si vale la pena):
   - CuPy como drop-in replacement de numpy
   - JAX con jax.devices() para GPU
   - ¿El problema tiene suficiente compute/memory ratio para beneficiarse de GPU?

7. **Benchmarks comparativos**:
   - Tabla: versión original vs cada nivel de optimización
   - Mide: tiempo, memoria, speedup, esfuerzo de implementación
   - Gráfico de barras comparativo

8. **Versión final optimizada**: código limpio, documentado, con benchmarks incluidos.`,
      porque:
        "La optimización tiene niveles: algoritmo > vectorización > JIT > paralelismo > GPU. Claude analiza primero si el algoritmo es correcto (el mayor impacto) antes de micro-optimizar. Además conoce las APIs modernas de Numba, JAX y CuPy en sus versiones 2026.",
      nivel: "intermedio",
      ia: "claude",
      tags: ["optimización", "Numba", "JAX", "vectorización", "GPU", "profiling"],
    },
    {
      id: "cod-3",
      titulo: "Visualizaciones científicas de calidad publicable",
      descripcion:
        "Gráficos matplotlib/plotly que cumplen las guías de estilo de revistas académicas",
      prompt: `Genera visualizaciones de CALIDAD PUBLICABLE para una revista académica.

**Datos**: [describe o adjunta — ejemplo: "Resultados de 4 algoritmos sobre 30 instancias: dataframe con columnas Instance, Size, Algo1_best, Algo1_avg, Algo1_time, Algo2_best, ..., BKS (best known solution)"]

**Tipo de gráficos necesarios**: [elige varios]
- Perfiles de rendimiento (performance profiles)
- Box plots comparativos
- Convergencia de algoritmos (fitness vs tiempo/iteración)
- Heatmap de resultados por instancia
- Scatter plot con correlaciones
- Gráfico de barras agrupadas con error bars
- Violin plots
- Diagrama de Pareto (frente)

**Destino**: [revista — ejemplo: EJOR / INFORMS JoC / Nature / IEEE / poster A0]

Genera código Python 3.12+ con matplotlib/seaborn/plotly:

1. **Configuración global de estilo** (función reutilizable):
   - Fuente: serif para labels (si la revista lo permite), sans-serif consistente
   - Tamaño de fuente: ≥ 10pt para texto, ≥ 12pt para labels de ejes
   - Tamaño de figura: ajustado al ancho de columna de la revista (single column: ~3.5in, double: ~7in)
   - DPI: 300 para raster, vectorial (PDF/SVG) preferido
   - Paleta de colores: accesible para daltonismo (viridis, cividis, o paleta personalizada con verificación con colorblindcheck)
   - Grosor de líneas: ≥ 1pt, distinguibles en blanco y negro
   - Marcadores: diferentes formas (no solo colores) para accesibilidad
   - No gridlines por defecto (solo si ayudan a la lectura)

2. **Cada gráfico como función parametrizable**:
   - Input: DataFrame + configuración
   - Output: figura matplotlib
   - Ejes con labels claros, unidades entre paréntesis
   - Leyenda bien posicionada (fuera del área de datos si es posible)
   - Sin título (los journals usan captions, no títulos en la figura)

3. **Exportación múltiple**:
   - PDF vectorial (para el paper)
   - SVG (para editar en Inkscape/Illustrator si es necesario)
   - PNG 300 dpi (para versión web)
   - Formato EPS si la revista lo requiere

4. **Versión interactiva con Plotly**:
   - Para presentaciones y exploración
   - Tooltips informativos
   - Export a HTML standalone

5. **Subplot layouts profesionales**:
   - GridSpec para layouts complejos
   - Subplots compartiendo ejes cuando corresponda
   - Espaciado correcto (tight_layout + constrained_layout)

Genera una función por tipo de gráfico, con ejemplo de uso y output esperado.`,
      porque:
        "El 70% de las figuras en papers se ven amateur porque usan defaults de matplotlib. Claude genera código con configuración profesional: tamaños de fuente legibles, paletas accesibles para daltonismo, y formatos correctos para el ancho de columna de la revista específica.",
      nivel: "basico",
      ia: "claude",
      tags: ["matplotlib", "plotly", "visualización", "publicación", "accesibilidad"],
    },
  ],
};

// ============================================================
// TÉCNICAS DE PROMPTING
// ============================================================

export const tecnicasPrompting: TecnicaPrompting[] = [
  {
    nombre: "Chain of Thought (Razonamiento paso a paso)",
    descripcion:
      "Pide a la IA que muestre su razonamiento completo antes de dar la respuesta final. Esencial para matemáticas, lógica y problemas complejos. Multiplica la precisión en tareas de razonamiento.",
    ejemplo:
      '"Resuelve este problema paso a paso. Muestra tu razonamiento completo, incluyendo hipótesis intermedias y verificaciones. Solo da la respuesta final después de completar toda la derivación."',
    cuando:
      "Demostraciones matemáticas, derivaciones, problemas de optimización, análisis de complejidad, depuración de código, cualquier tarea que requiera razonamiento encadenado de más de 3 pasos.",
  },
  {
    nombre: "Role Prompting (Asignar expertise específica)",
    descripcion:
      "Dale a la IA un rol con expertise definida para contextualizar el nivel y estilo de sus respuestas. La técnica más simple y con mayor impacto en la calidad.",
    ejemplo:
      '"Actúa como un investigador sénior en optimización combinatoria con 20 años de experiencia publicando en EJOR, Computers & OR, y INFORMS JoC. Has supervisado 15 tesis doctorales y conoces profundamente el estado del arte en metaheurísticas."',
    cuando:
      "Siempre. Define el nivel de expertise que esperas. Un prompt con rol genera respuestas significativamente más profundas y técnicamente correctas que uno sin rol.",
  },
  {
    nombre: "Few-Shot Learning (Aprender del ejemplo)",
    descripcion:
      "Proporciona 2-3 ejemplos del formato y calidad que esperas antes de tu pregunta real. La IA replica el patrón con notable fidelidad.",
    ejemplo: `"Aquí hay 2 ejemplos del formato que quiero:

Ejemplo 1:
Problema: Demuestra que todo grupo de orden p² es abeliano.
Solución: [formato con Lema, Prueba, □]

Ejemplo 2: [otro ejemplo en el mismo formato]

Ahora, con el mismo formato, resuelve: [tu problema]"`,
    cuando:
      "Cuando el formato de salida es crítico: tablas con estructura específica, notación matemática particular, estilo de pseudocódigo del paper, formato LaTeX de una revista.",
  },
  {
    nombre: "Descomposición de tareas complejas",
    descripcion:
      "Divide problemas grandes en sub-tareas abordables secuencialmente. Evita que la IA genere respuestas superficiales al tratar de cubrir todo a la vez.",
    ejemplo: `"Vamos a diseñar este algoritmo en 4 fases. Desarrolla SOLO la Fase 1 ahora:

Fase 1: Representación de la solución y función objetivo
Fase 2: Operadores de vecindad (la abordaremos después)
Fase 3: Mecanismo de búsqueda (la abordaremos después)
Fase 4: Calibración y experimentos (la abordaremos después)

Cuando termine la Fase 1, esperaré tu retroalimentación antes de continuar."`,
    cuando:
      "Diseño de cursos completos, papers, pipelines de análisis multi-etapa, proyectos de software. Todo lo que tenga más de ~2000 palabras de output esperado.",
  },
  {
    nombre: "Refinamiento iterativo (nunca un solo prompt)",
    descripcion:
      "Las mejores respuestas vienen de conversaciones iterativas, no de un único prompt perfecto. Empieza amplio, refina con feedback específico.",
    ejemplo: `"Buena base, pero necesito estos ajustes:
1. El modelo MIP no considera restricciones de capacidad por turno — agrégalas
2. Usa Gurobi en vez de PuLP, con callbacks para logging del gap
3. Agrega análisis de sensibilidad del lado derecho de las restricciones (ranging)
4. La tabla de resultados necesita una columna de gap y una de tiempo"`,
    cuando:
      "SIEMPRE. Es la técnica más importante. Trata cada interacción con IA como una colaboración iterativa, no como una consulta transaccional.",
  },
  {
    nombre: "Metacognición (auto-crítica y verificación)",
    descripcion:
      "Pide a la IA que revise su propia respuesta buscando errores y debilidades. Especialmente valioso en matemáticas donde los errores sutiles son comunes.",
    ejemplo: `"Ahora revisa críticamente tu respuesta:
1. ¿Hay errores en las derivaciones matemáticas? Verifica cada paso.
2. ¿El código tiene bugs? Haz un trace mental con datos de ejemplo.
3. ¿Las hipótesis son razonables y están explícitas?
4. ¿Hay casos borde que no consideré?
5. Corrige todo lo que encuentres y explica qué estaba mal."`,
    cuando:
      "Después de cualquier respuesta larga con matemáticas, código, o razonamiento complejo. Especialmente útil para demostraciones y formulaciones de optimización.",
  },
  {
    nombre: "Restricciones explícitas (acotar el espacio de respuesta)",
    descripcion:
      "Define exactamente lo que NO quieres, el formato exacto de salida, y las limitaciones técnicas. Reduce drasticamente la necesidad de iterar.",
    ejemplo: `"Requisitos estrictos:
- NO uses librerías externas más allá de numpy y scipy (no sklearn)
- Código compatible con Python 3.10+ estándar
- Cada función con type hints y docstring en formato Google
- Formato de salida: JSON con estos campos exactos: {method, params, result, elapsed_s}
- Máximo 200 líneas de código (sin contar comments y docstrings)
- NO incluyas explicaciones en texto, solo código con comentarios"`,
    cuando:
      "Cuando necesitas compatibilidad específica, trabajas bajo restricciones de producción, o la IA tiende a sobre-complicar. También cuando quieres código sin explicación.",
  },
  {
    nombre: "Pensamiento extendido de Claude",
    descripcion:
      "Claude tiene un modo de pensamiento profundo donde razona internamente antes de responder. Ideal para problemas que requieren considerar múltiples enfoques y evaluar trade-offs complejos. Se activa describiendo la dificultad del problema.",
    ejemplo: `"Este es un problema de investigación abierto y difícil que requiere consideración cuidadosa. Antes de responder, piensa profundamente sobre:
- ¿Cuáles son los posibles enfoques? ¿Cuáles son sus trade-offs?
- ¿Hay sutilezas que un investigador junior podría pasar por alto?
- ¿Qué evidencia soporta cada alternativa?
Tómate el tiempo que necesites para razonar antes de dar tu respuesta estructurada."`,
    cuando:
      "Problemas de investigación abiertos, demostraciones de complejidad computacional, diseño de algoritmos novedosos, revisión crítica de metodología, y cualquier decisión donde hay múltiples enfoques válidos con trade-offs no triviales.",
  },
  {
    nombre: "Prompt de sistema + contexto persistente (Projects)",
    descripcion:
      "Usa Projects de Claude para subir archivos (papers, datos, código) y mantener instrucciones persistentes. Cada conversación dentro del proyecto tiene acceso a todo el contexto — ideal para proyectos de investigación que duran meses.",
    ejemplo: `"En las instrucciones del proyecto de Claude, escribe:

'Soy investigador en optimización combinatoria. Mi framework de trabajo usa Python 3.12 + Gurobi 11 + numpy. Siempre genera código compatible con este stack. Mis papers siguen el formato de EJOR. Cuando revises mis textos, sé exigente como un reviewer de journal Q1. Mi proyecto actual es sobre vehicle routing con vehículos eléctricos.'

Luego sube: tu paper en progreso, papers de referencia, tu código actual, y tus datos."`,
    cuando:
      "Para cualquier proyecto de investigación o curso que dure más de una sesión. Evita re-explicar contexto en cada conversación. Sube tu paper, tus datos, y tu código como contexto persistente.",
  },
];

// ============================================================
// COMPARATIVA DE IAs (actualizada marzo 2026)
// ============================================================

export type IAComparativa = {
  nombre: string;
  fortalezas: string[];
  debilidades: string[];
  mejorPara: string[];
  acceso: string;
  color: string;
};

export const comparativaIAs: IAComparativa[] = [
  {
    nombre: "Claude (Anthropic)",
    fortalezas: [
      "Razonamiento matemático riguroso — el más preciso en derivaciones y demostraciones paso a paso",
      "Código largo, limpio, bien documentado y ejecutable — genera pipelines completos de 500+ líneas",
      "Ventana de contexto masiva (200K tokens) — puede procesar papers completos, datasets, y código extenso",
      "Pensamiento extendido para problemas difíciles — razona internamente antes de responder",
      "Artifacts: genera visualizaciones, apps interactivas y documentos completos en línea",
      "Projects: sube archivos y mantén contexto persistente entre conversaciones",
      "Claude Code (CLI): agente de terminal que lee tu proyecto completo y hace cambios coordinados",
      "Honestidad calibrada — admite cuando no sabe, no fabrica respuestas confidentes",
      "Excelente en LaTeX, escritura académica bilingüe, y revisión de manuscritos",
    ],
    debilidades: [
      "No busca en internet en tiempo real (necesitas proporcionarle los textos/papers)",
      "No genera imágenes (usa herramientas externas para diagramas)",
      "Límite de tokens de salida por respuesta (usa descomposición de tareas para sortear esto)",
    ],
    mejorPara: [
      "Demostraciones matemáticas, derivaciones y análisis formal",
      "Código científico complejo (Python, R, Julia) — pipelines completos",
      "Revisión y mejora de papers académicos — simular peer review",
      "Análisis de documentos extensos (papers, datasets, código)",
      "Tareas que requieren razonamiento profundo y multi-paso",
      "Diseño de syllabi y material pedagógico",
      "Formulación de modelos de optimización",
    ],
    acceso: "claude.ai (gratis limitado, Pro $20/mes, Team/Enterprise). API disponible.",
    color: "from-orange-400 to-amber-500",
  },
  {
    nombre: "ChatGPT (OpenAI)",
    fortalezas: [
      "Búsqueda en internet integrada — puede encontrar papers recientes y noticias",
      "Generación de imágenes con DALL-E 3 — diagramas, figuras conceptuales",
      "Code Interpreter: ejecuta Python en la nube, analiza archivos subidos",
      "Canvas: editor colaborativo para código y texto",
      "Amplio ecosistema de GPTs personalizados",
      "Bueno en conversación general, brainstorming y lluvia de ideas",
    ],
    debilidades: [
      "Menos riguroso en matemáticas formales — tiende a sobreconfiar en sus respuestas",
      "Código generado puede tener errores sutiles que presenta con alta confianza",
      "Ventana de contexto efectiva menor en conversaciones largas",
      "Tendencia a \"alucinaciones\" con referencias bibliográficas (inventa papers)",
    ],
    mejorPara: [
      "Buscar información actualizada en internet",
      "Generar imágenes y diagramas conceptuales",
      "Análisis de datos exploratorio rápido con Code Interpreter",
      "Brainstorming y generación de ideas",
      "Prototipado rápido de código simple",
    ],
    acceso: "chatgpt.com (gratis limitado, Plus $20/mes, Team $25/mes). API disponible.",
    color: "from-green-400 to-emerald-500",
  },
  {
    nombre: "GitHub Copilot",
    fortalezas: [
      "Integrado directamente en VS Code, JetBrains, Neovim — cero fricción",
      "Autocompletado de código en tiempo real basado en el contexto del proyecto",
      "Copilot Chat: hace preguntas sobre tu codebase dentro del editor",
      "Copilot Workspace: planifica y ejecuta cambios multi-archivo",
      "Excelente para código repetitivo, tests unitarios y refactoring",
    ],
    debilidades: [
      "No es bueno para razonamiento matemático abstracto",
      "Sugerencias de autocompletado a veces incorrectas o inseguras",
      "Limitado a contexto del IDE — no procesa documentos externos",
      "No genera explicaciones detalladas ni derivaciones",
    ],
    mejorPara: [
      "Escribir código rápidamente dentro del IDE, especialmente patterns repetitivos",
      "Completar funciones a partir de docstrings o comentarios",
      "Generar tests unitarios automáticamente",
      "Refactoring de código existente",
      "Explorar APIs desconocidas con autocompletado",
    ],
    acceso: "GitHub Copilot Individual ($10/mes), Business ($19/mes). Gratis para académicos con GitHub Education.",
    color: "from-blue-400 to-indigo-500",
  },
  {
    nombre: "Gemini (Google)",
    fortalezas: [
      "Contexto extremadamente largo (hasta 2M tokens en Gemini 1.5 Pro)",
      "Multimodal nativo: procesa texto, imagen, video y audio simultáneamente",
      "Integración con Google Workspace (Docs, Sheets, Slides)",
      "Acceso a Google Search para información actualizada",
      "Capacidad de procesar videos completos y responder preguntas sobre ellos",
      "Deep Research: investigación autónoma con múltiples búsquedas",
    ],
    debilidades: [
      "Menos consistente en tareas técnicas profundas que Claude",
      "Tiende a mezclar información de distintas fuentes sin verificar",
      "La calidad varía significativamente entre versiones (Flash vs Pro vs Ultra)",
      "Código generado es correcto pero menos pulido",
    ],
    mejorPara: [
      "Analizar videos de conferencias o clases grabadas",
      "Procesar documentos extremadamente largos (libros completos)",
      "Buscar y sintetizar información de múltiples fuentes web",
      "Trabajar con contenido multimedia (audio, video, imágenes)",
      "Integración con herramientas Google (Gmail, Calendar, Docs)",
    ],
    acceso: "gemini.google.com (gratis limitado, Advanced $20/mes con Google One AI Premium). API disponible.",
    color: "from-cyan-400 to-blue-500",
  },
];

// ============================================================
// FLUJOS DE TRABAJO COMPLETOS
// ============================================================

export type FlujoTrabajo = {
  id: string;
  titulo: string;
  descripcion: string;
  pasos: {
    numero: number;
    titulo: string;
    ia: string;
    prompt: string;
    nota: string;
  }[];
};

export const flujosTrabajo: FlujoTrabajo[] = [
  {
    id: "flujo-paper",
    titulo: "Escribir un paper de principio a fin",
    descripcion:
      "Flujo de 6 etapas desde la idea hasta el manuscrito listo para enviar a una revista Q1, combinando múltiples herramientas de IA.",
    pasos: [
      {
        numero: 1,
        titulo: "Estructurar la contribución y crear el Project",
        ia: "Claude (Projects)",
        prompt: `Crea un nuevo Project en Claude y sube: tus notas, datos, código previo.

En las instrucciones del proyecto escribe:
"Mi área es [X]. Estoy escribiendo un paper para [revista]. Mi contribución es [Y]. Ayúdame con rigor académico. Usa formato LaTeX cuando sea apropiado."

Luego en la conversación:
"Tengo los siguientes resultados preliminares:
- [Resultado 1: describe con datos]
- [Resultado 2]
- [Resultado 3]

1. ¿Es esto suficiente para un paper en [revista]? Si no, ¿qué falta?
2. Identifica la contribución principal (¿qué es nuevo y por qué importa?)
3. Sugiere 3 títulos informativos (no clickbait)
4. Redacta un abstract de 250 palabras siguiendo estructura: contexto, gap, contribución, método, resultados, implicaciones
5. Propón la estructura del paper con subsecciones
6. Lista las 10 referencias más importantes que debo citar"`,
        nota: "Usar Projects es crucial: Claude recuerda todo el contexto entre conversaciones. Sube tus datos, código y notas al proyecto desde el inicio.",
      },
      {
        numero: 2,
        titulo: "Revisar y sintetizar literatura",
        ia: "Google Scholar + Claude",
        prompt: `[Busca papers en Google Scholar, Scopus o WoS. Descarga PDFs o copia abstracts.]

En Claude (mismo Project):
"Aquí están los abstracts de 20 papers relacionados con mi trabajo. Los encontré en Scopus buscando [tu string de búsqueda].

[PEGA LOS 20 ABSTRACTS]

Para cada paper:
1. Clasifícalo: directamente relacionado / tangencial / background
2. Extrae: método, datos, resultados clave, limitaciones
3. ¿Cómo se diferencia mi trabajo de este paper?

Al final:
- Identifica los 3 gaps de investigación principales
- Redacta una sección de Related Work de 1200 palabras que posicione mi contribución en esos gaps
- Organiza temáticamente, no cronológicamente"`,
        nota: "IMPORTANTE: Claude NO busca papers por sí solo. Tú buscas en Scholar/Scopus y le proporcionas los textos. Si quieres buscar papers, usa ChatGPT con búsqueda web o Gemini con Deep Research como primer paso.",
      },
      {
        numero: 3,
        titulo: "Escribir la metodología y formulación",
        ia: "Claude",
        prompt: `"Escribe la sección de Metodología de mi paper. Mi método es:
[Describe tu método en lenguaje informal pero técnico]

La sección debe incluir:
1. Definición formal del problema (notación matemática)
2. Descripción del método propuesto con justificación de cada decisión
3. Análisis de complejidad (tiempo y espacio)
4. Pseudocódigo del algoritmo principal (formato algorithm2e)
5. Detalles de implementación relevantes

Usa la notación que definimos en las secciones previas (mantén consistencia).
Formato: LaTeX con numeración de ecuaciones."`,
        nota: "Claude mantiene consistencia de notación si todo está en el mismo Project. Si el método es complejo, descompón: primero la formulación, luego el algoritmo, luego el análisis.",
      },
      {
        numero: 4,
        titulo: "Generar figuras y tablas de resultados",
        ia: "Claude (Artifacts)",
        prompt: `"Mis resultados experimentales son:
[Pega datos como CSV, diccionario Python, o describe]

Genera:
1. Código Python/matplotlib para cada figura:
   - Performance profiles (Dolan-Moré)
   - Box plots comparativos
   - Convergencia promedio con banda de confianza
   - Todas en calidad publicación para [revista]
2. Tablas en LaTeX con booktabs:
   - Resultados comparativos con mejor valor en negrita
   - Tabla de p-values de tests estadísticos
3. ¿Qué figuras adicionales fortalecerían el paper?"`,
        nota: "Usa Artifacts de Claude para previsualizar las figuras antes de generar el código final. Pide variaciones y ajusta colores/tamaños interactivamente.",
      },
      {
        numero: 5,
        titulo: "Pulir el manuscrito completo",
        ia: "Claude",
        prompt: `"Revisa este manuscrito completo como Reviewer #2 (el más exigente) de [revista].

Evalúa:
- Claridad y suficiencia de la contribución
- Rigor de la metodología y formulación
- Suficiencia y fairness de los experimentos
- Calidad de la escritura (¿es publicable?)
- Debilidades que un reviewer hostil señalaría

Para cada problema: ubicación exacta + tipo (crítico/mayor/menor) + sugerencia concreta.
Al final: recomendación (Accept/Minor/Major/Reject) y las 3 mejoras más impactantes.

[PEGA EL MANUSCRITO COMPLETO]"`,
        nota: "Haz esto 2-3 veces con diferentes 'personalidades' de reviewer: (1) metodólogo estricto, (2) aplicador práctico, (3) teórico puro. Cada perspectiva revela debilidades diferentes.",
      },
      {
        numero: 6,
        titulo: "Preparar la submission",
        ia: "Claude + Copilot",
        prompt: `"Prepara los archivos para submission a [revista]:
1. Cover letter al editor (1 página): por qué este paper es relevante para su revista
2. Highlights (3-5 bullet points de máximo 85 caracteres)
3. Lista de reviewers sugeridos (genera criterios de selección, TÚ pones los nombres)
4. Checklist de la revista: [pega los requisitos de la revista]
5. Verifica: ¿todas las figuras son de resolución suficiente? ¿La bibliografía está completa?"`,
        nota: "NO pidas a Claude nombres de reviewers — podría inventarlos. Tú defines los nombres basándote en los papers que citaste. Claude ayuda con la carta y el checklist.",
      },
    ],
  },
  {
    id: "flujo-curso",
    titulo: "Diseñar un curso nuevo desde cero",
    descripcion:
      "Flujo de 5 etapas para crear un curso completo: desde competencias hasta material de cada sesión, con evaluación integrada.",
    pasos: [
      {
        numero: 1,
        titulo: "Definir competencias, estructura y evaluación",
        ia: "Claude",
        prompt: `"Voy a diseñar un curso completamente nuevo:

Curso: [nombre]
Programa: [ingeniería matemática / maestría en analítica / etc.]
Semestre: [posición en el plan de estudios]
Prerrequisitos: [lista]
Duración: [16 semanas, X horas/semana]
Estudiantes: [perfil, tamaño del grupo]

Fase 1 — Genera SOLO la arquitectura del curso:
1. Justificación: ¿por qué es necesario este curso en el plan de estudios?
2. 5-6 resultados de aprendizaje con taxonomía de Bloom revisada
3. Mapa de 16 semanas con temas y nivel de Bloom por semana
4. Sistema de evaluación: instrumentos, pesos, semanas
5. Política de uso de IA específica para este curso

NO generes contenido detallado aún — solo la arquitectura."`,
        nota: "CLAVE: no pidas todo de una vez. Primero la arquitectura, luego iteras sobre ella, y solo después generas contenido detallado.",
      },
      {
        numero: 2,
        titulo: "Generar material detallado semana por semana",
        ia: "Claude",
        prompt: `"Para la semana [N] del curso, tema: [tema]

Resultado de aprendizaje asociado: [RA que definimos en Fase 1]

Genera:
1. Notas de clase (Markdown, 6-10 páginas):
   - Desarrollo teórico con ejemplos
   - Conexiones con semanas anteriores
   - Aplicación práctica con datos reales
2. 5 problemas con soluciones (dificultad ★ a ★★★★)
3. Slides en Beamer (18-22 slides):
   - Diseño profesional (tema Metropolis)
   - Figuras y diagramas TikZ
   - Preguntas intercaladas para mantener atención
4. Laboratorio/práctica computacional:
   - Notebook Jupyter con ejercicios guiados
   - Datos reales para trabajar
5. Lectura obligatoria y recursos complementarios"`,
        nota: "Haz esto semana por semana, dando feedback a Claude para mantener coherencia y nivel. Si algo es demasiado fácil o difícil, dilo para que calibre.",
      },
      {
        numero: 3,
        titulo: "Crear evaluaciones con variantes anti-copia",
        ia: "Claude",
        prompt: `"Diseña el [parcial 1 / proyecto / examen final] del curso:

1. Enunciado completo (con contexto real)
2. Solucionario detallado paso a paso
3. Rúbrica analítica con descriptores específicos
4. Criterios de uso de IA: qué pueden usar y cómo documentar su uso
5. Genera 3 VARIANTES del examen:
   - Misma estructura y dificultad
   - Datos numéricos diferentes
   - Para reducir posibilidad de copia
6. Guía de calificación para el monitor/auxiliar"`,
        nota: "Las variantes con datos numéricos diferentes hacen que copiar sea detectable. Claude puede generar múltiples versiones automáticamente.",
      },
      {
        numero: 4,
        titulo: "Diseñar proyecto final auténtico",
        ia: "Claude",
        prompt: `"Diseña un proyecto final que:
1. Use datos reales y públicos (indica dataset específico)
2. Requiera decisiones que la IA no puede tomar sola
3. Incluya componente de comunicación (presentación a audiencia no técnica)
4. Sea evaluable con rúbrica objetiva
5. Sea factible en [4-6 semanas] con [X horas/semana]
6. Tenga variantes para que cada equipo trabaje algo diferente

Incluye: enunciado, timeline, entregables intermedios, rúbrica, y ejemplos de proyectos previos (ficticios pero realistas)."`,
        nota: "Los mejores proyectos finales tienen datos reales + decisiones de negocio + presentación. Claude genera el framework completo.",
      },
      {
        numero: 5,
        titulo: "Compilar el syllabus oficial y material del LMS",
        ia: "Claude",
        prompt: `"Ahora compila todo lo que hemos creado en:
1. Syllabus oficial (formato institucional) en PDF/Markdown
2. Estructura de carpetas para el LMS (Moodle/Brightspace/Canvas):
   - Semana 1/ ... Semana 16/
   - Evaluaciones/
   - Recursos/
3. Cronograma visual (diagrama de Gantt o tabla)
4. Guía del estudiante: qué esperar, cómo usar IA, recursos
5. Guía del monitor/auxiliar: cómo calificar, errores frecuentes

Todo coherente y alineado con lo que definimos en las fases anteriores."`,
        nota: "Claude es excelente manteniendo coherencia si todo el diseño se hizo en el mismo Project. Verifica que los pesos de evaluación sumen 100% y que los RAs estén cubiertos.",
      },
    ],
  },
];

// ============================================================
// TIPS AVANZADOS DE CLAUDE (actualizado marzo 2026)
// ============================================================

export type TipAvanzado = {
  titulo: string;
  descripcion: string;
  como: string;
  ejemplo: string;
};

export const tipsAvanzados: TipAvanzado[] = [
  {
    titulo: "Projects: tu laboratorio de investigación persistente",
    descripcion:
      "Projects te permite subir archivos (PDFs, CSVs, código, imágenes) y definir instrucciones que aplican a todas las conversaciones del proyecto. Ideal para investigación que dura semanas o meses — Claude recuerda tu paper, tus datos y tus preferencias.",
    como: "claude.ai → Projects → Nuevo proyecto → Sube tus archivos → Define instrucciones del proyecto con tu contexto, área de expertise y preferencias de formato.",
    ejemplo:
      "Crea un proyecto \"Paper VRP Eléctrico\" con: tu borrador actual, los 10 papers de referencia, tu dataset de instancias, y tu código Python. En las instrucciones: \"Soy investigador en OR, publico en EJOR, uso Python 3.12 + Gurobi 11. Sé riguroso y exigente.\"",
  },
  {
    titulo: "Artifacts: prototipa visualizaciones y apps al instante",
    descripcion:
      "Claude genera código ejecutable (HTML/CSS/JS, React, SVG, Mermaid) como Artifacts que puedes previsualizar, editar y descargar. Ideal para crear visualizaciones interactivas, dashboards de presentación, y diagramas sin salir de Claude.",
    como: "Pide explícitamente un artifact: \"Genera un artifact con una visualización interactiva de...\" o \"Crea un componente React que muestre...\"",
    ejemplo:
      "\"Genera un artifact HTML interactivo que visualice cómo evoluciona el frente de Pareto de un algoritmo NSGA-II en cada generación. Permite ajustar el número de generaciones con un slider y muestra las soluciones no dominadas coloreadas por crowding distance.\"",
  },
  {
    titulo: "Pensamiento extendido: para problemas realmente difíciles",
    descripcion:
      "Claude puede activar un modo de razonamiento profundo donde piensa internamente antes de responder. No necesitas una sintaxis especial: simplemente describe la dificultad del problema. Usa esto para demostraciones, diseño de algoritmos novedosos, y análisis con múltiples trade-offs.",
    como: "Describe el problema como difícil o complejo: \"Este es un problema abierto...\" o \"Necesito un análisis profundo considerando múltiples perspectivas...\" Claude automáticamente dedica más razonamiento.",
    ejemplo:
      "\"Necesito demostrar que mi problema de ruteo con recarga es NP-hard. Es un problema difícil porque la restricción de recarga no se mapea fácilmente a ninguna reducción estándar. Explora al menos 3 posibles reducciones y evalúa cuál es más elegante antes de desarrollar la prueba completa.\"",
  },
  {
    titulo: "Sube imágenes: ecuaciones, diagramas, errores, slides",
    descripcion:
      "Claude analiza imágenes con alta precisión. Sube fotos de derivaciones en el tablero, capturas de errores de compilación, diagramas, gráficos de papers, o slides de presentaciones. Es multimodal — entiende texto, código y figuras en imágenes.",
    como: "Arrastra la imagen al chat o usa el botón de adjuntar. Sé específico sobre qué quieres que haga con la imagen.",
    ejemplo:
      "Toma foto de una derivación en el tablero que no te quedó clara. Claude la transcribe a LaTeX, verifica cada paso, identifica errores si los hay, y sugiere una versión corregida.",
  },
  {
    titulo: "Claude Code: agente de terminal para proyectos completos",
    descripcion:
      "Claude Code es un agente de línea de comandos que lee tu proyecto completo, ejecuta comandos, modifica múltiples archivos de manera coordinada, corre tests, y despliega. Ideal para refactoring, debugging, y desarrollo de software científico.",
    como: "Instala con: npm install -g @anthropic-ai/claude-code. Navega a tu proyecto y ejecuta: claude. Dale instrucciones en lenguaje natural.",
    ejemplo:
      "\"Refactoriza todo el pipeline de análisis de datos: separa EDA, preprocesamiento y modelado en módulos distintos, agrega type hints a todas las funciones, crea tests unitarios, y verifica que los resultados numéricos no cambien.\"",
  },
  {
    titulo: "Estrategia multi-IA: usa cada herramienta para su fortaleza",
    descripcion:
      "No uses una sola IA para todo. Cada herramienta tiene fortalezas distintas. Define un flujo que combine lo mejor de cada una según la tarea. Esto multiplica tu productividad.",
    como: "Define un workflow: ChatGPT/Gemini para búsqueda → Claude para análisis/código/escritura → Copilot para implementación en el IDE.",
    ejemplo:
      "Flujo para revisión de literatura: (1) Busca papers con Google Scholar, (2) Usa ChatGPT con internet para encontrar papers muy recientes que Scholar no indexó, (3) Sube los PDFs a un Project de Claude para análisis profundo y síntesis, (4) Escribe el Related Work en Claude, (5) Pule el LaTeX con Copilot en VS Code.",
  },
  {
    titulo: "MCP (Model Context Protocol): conecta Claude a tus herramientas",
    descripcion:
      "MCP es un protocolo abierto que permite conectar Claude a herramientas externas: bases de datos, APIs, sistemas de archivos, Slack, GitHub, y más. Ideal para crear flujos de trabajo automatizados entre Claude y tus sistemas.",
    como: "Configura servidores MCP en Claude Desktop o Claude Code. Hay servidores pre-construidos para GitHub, bases de datos SQL, sistemas de archivos, y más.",
    ejemplo:
      "Conecta Claude a tu base de datos PostgreSQL con resultados experimentales. Ahora puedes pedir: \"Analiza los resultados del último batch de experimentos, compara con los anteriores, y genera la tabla de resultados para el paper\" — Claude accede directamente a la base de datos.",
  },
  {
    titulo: "Prompts encadenados con referencias cruzadas",
    descripcion:
      "En conversaciones largas, Claude mantiene contexto. Aprovecha esto para construir incrementalmente: cada prompt hace referencia a lo anterior. Esto produce resultados mucho más coherentes que prompts aislados.",
    como: "Usa referencias explícitas: \"Usando la formulación MIP que definimos arriba...\" o \"Modifica el código del paso anterior para agregar...\"",
    ejemplo:
      "Prompt 1: Formula el modelo MIP → Prompt 2: \"Ahora implementa la formulación anterior en Gurobi\" → Prompt 3: \"Agrega las inequalities que derivamos\" → Prompt 4: \"Genera la tabla de resultados con el formato que usamos en el paper\". Cada paso construye sobre el anterior.",
  },
];

// ============================================================
// ERRORES COMUNES (expandidos)
// ============================================================

export type ErrorComun = {
  error: string;
  ejemplo: string;
  correccion: string;
};

export const erroresComunes: ErrorComun[] = [
  {
    error: "Prompts vagos sin contexto",
    ejemplo: "\"Explícame machine learning\"",
    correccion:
      "\"Explica el algoritmo de gradient boosting para un ingeniero matemático que ya domina árboles de decisión. Incluye: función de pérdida, cómo se construye cada árbol secuencialmente, por qué funciona el ensemble (bias-variance tradeoff), y un ejemplo numérico con 5 datos y 3 iteraciones.\"",
  },
  {
    error: "No dar el contexto suficiente del problema",
    ejemplo: "\"Revisa mi código\" (sin pegar el código ni decir qué hace ni qué falla)",
    correccion:
      "\"Revisa este código Python que implementa un filtro de Kalman extendido para tracking de posición GPS. El problema: diverge después de 100 iteraciones cuando hay gaps en las observaciones. [pega código]. La entrada es [describe]. Sospecho que el Jacobiano está mal calculado.\"",
  },
  {
    error: "Confiar ciegamente sin verificar",
    ejemplo: "Copiar y pegar código o ecuaciones directamente al paper sin ejecutar ni verificar",
    correccion:
      "SIEMPRE: (1) ejecuta el código y verifica con un caso conocido, (2) revisa las ecuaciones paso a paso, (3) busca las referencias que cita (Claude puede inventar títulos de papers). Pide a Claude que se auto-critique: \"Ahora revisa tu respuesta y busca errores.\"",
  },
  {
    error: "No iterar — aceptar la primera respuesta",
    ejemplo: "Hacer un solo prompt y usar la respuesta tal cual, incluso si no es ideal",
    correccion:
      "Trata la conversación como una colaboración iterativa: \"Buen inicio, pero: (1) falta la restricción de capacidad por turno, (2) el código debería usar Gurobi, no PuLP, (3) la tabla necesita columna de gap\". Las mejores respuestas vienen en el prompt 3 o 4, no en el primero.",
  },
  {
    error: "Pedir que busque papers o datos (no puede)",
    ejemplo: "\"Dame los 10 papers más recientes sobre optimización de rutas con vehículos eléctricos\"",
    correccion:
      "Busca TÚ en Scopus/Scholar. Luego: \"Aquí están los abstracts de 15 papers que encontré sobre E-VRPTW [pega abstracts]. Clasifícalos por método (exacto/heurístico/metaheurístico), extrae resultados clave, e identifica los 3 gaps principales para posicionar mi contribución.\"",
  },
  {
    error: "No especificar el formato de salida esperado",
    ejemplo: "\"Dame una tabla comparativa\" (sin definir columnas, formato, ni orden)",
    correccion:
      "\"Genera una tabla comparativa en LaTeX (booktabs, siunitx) con columnas: Método | Complejidad temporal | Complejidad espacial | Garantía de aproximación | Ventajas | Limitaciones | Referencia clave. Ordena por complejidad temporal ascendente. El mejor valor de cada columna numérica en negrita.\"",
  },
  {
    error: "Prompts demasiado largos sin estructura",
    ejemplo: "Un párrafo continuo de 500 palabras pidiendo 15 cosas mezcladas",
    correccion:
      "Estructura con numeración y secciones claras. Usa Markdown: encabezados, listas, negrita para énfasis. Separa las instrucciones del contexto. Si pides más de 5 cosas, considera descomponer en múltiples prompts secuenciales.",
  },
  {
    error: "Usar la IA equivocada para la tarea",
    ejemplo: "Pedir a Claude que busque en internet, o pedir a ChatGPT una demostración formal rigurosa",
    correccion:
      "Usa cada IA para su fortaleza: ChatGPT/Gemini para búsqueda web, Claude para razonamiento matemático y código largo, Copilot para autocompletado en el IDE. La estrategia multi-IA multiplica tu productividad.",
  },
];

// ============================================================
// NAVEGACIÓN
// ============================================================

export const navegacion = [
  { id: "inicio", label: "Inicio" },
  { id: "areas", label: "Áreas" },
  { id: "clases", label: "Clases" },
  { id: "investigacion", label: "Papers" },
  { id: "codigo", label: "Código" },
  { id: "tecnicas", label: "Prompting" },
  { id: "comparativa", label: "IAs" },
  { id: "flujos", label: "Flujos" },
  { id: "tips", label: "Tips" },
  { id: "errores", label: "Errores" },
];
