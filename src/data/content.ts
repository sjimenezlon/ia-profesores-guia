// ============================================================
// CONTENIDO COMPLETO DE LA GUÍA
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
    titulo: "Optimizacion Matematica",
    subtitulo: "Combinatoria, multiobjetivo, heuristicas y programacion lineal entera",
    icono: "TrendingUp",
    color: "from-emerald-400 to-teal-500",
    intro:
      "La IA puede acelerar dramaticamente el ciclo de investigacion en optimizacion: desde formular modelos, generar codigo solver, analizar paisajes de soluciones, hasta redactar papers. Claude es particularmente fuerte en razonamiento matematico paso a paso.",
    prompts: [
      {
        id: "opt-1",
        titulo: "Formular un modelo de optimizacion",
        descripcion: "Convierte una descripcion en lenguaje natural a un modelo matematico formal",
        prompt: `Actua como un experto en investigacion de operaciones. Tengo el siguiente problema:

[Describe tu problema aqui - ejemplo: Una empresa tiene 3 plantas y 5 centros de distribucion. Cada planta tiene capacidad limitada. Necesito minimizar el costo total de transporte cumpliendo la demanda de cada centro.]

Por favor:
1. Define claramente los conjuntos, parametros y variables de decision
2. Escribe la funcion objetivo con notacion matematica
3. Lista todas las restricciones
4. Clasifica el problema (LP, MIP, MINLP, etc.)
5. Sugiere al menos 2 enfoques de solucion (exacto y heuristico)
6. Escribe el modelo en formato compatible con PuLP (Python)`,
        porque:
          "Claude puede manejar la formalización completa porque entiende tanto el lenguaje natural como la notación matemática. Al pedir el código PuLP directamente, obtienes un modelo ejecutable.",
        nivel: "intermedio",
        ia: "claude",
        tags: ["modelado", "programacion-lineal", "PuLP"],
      },
      {
        id: "opt-2",
        titulo: "Disenar una metaheuristica personalizada",
        descripcion: "Crea un algoritmo heuristico adaptado a tu problema especifico",
        prompt: `Soy investigador en optimizacion combinatoria. Estoy trabajando en un problema de [tipo: VRP/scheduling/bin packing/etc.] con las siguientes caracteristicas especiales:
- [Restriccion 1]
- [Restriccion 2]
- [Funcion objetivo especial]

Necesito disenar una metaheuristica hibrida. Por favor:
1. Analiza que metaheuristicas son mas apropiadas para este tipo de estructura (SA, GA, GRASP, VNS, etc.) y justifica
2. Propón un algoritmo hibrido que combine lo mejor de al menos 2 enfoques
3. Diseña los operadores de vecindad especificos para mi problema
4. Define una representacion de solucion eficiente
5. Sugiere una estrategia de calibracion de parametros (irace, F-race, etc.)
6. Implementa un esqueleto del algoritmo en Python con comentarios detallados`,
        porque:
          "Claude puede razonar sobre las estructuras del problema y sugerir combinaciones no obvias de metaheurísticas, además de generar código funcional.",
        nivel: "avanzado",
        ia: "claude",
        tags: ["metaheuristicas", "combinatoria", "algoritmos"],
      },
      {
        id: "opt-3",
        titulo: "Analisis de complejidad computacional",
        descripcion: "Analiza la complejidad de tu problema y explora reducciones",
        prompt: `Necesito analizar la complejidad computacional del siguiente problema de decision:

[Describe el problema]

Por favor:
1. Demuestra que el problema esta en NP (certificado polinomial)
2. Sugiere un problema NP-completo conocido para la reduccion
3. Construye la reduccion polinomial paso a paso
4. Discute las implicaciones practicas: que tan dificiles son las instancias tipicas?
5. Identifica casos especiales polinomiales (grafos especiales, restricciones adicionales)
6. Recomienda estrategias algoritmicas dado el analisis`,
        porque:
          "Las demostraciones de NP-completitud requieren razonamiento formal riguroso. Claude puede guiarte paso a paso en la construcción de reducciones.",
        nivel: "avanzado",
        ia: "claude",
        tags: ["complejidad", "NP-completo", "reducciones"],
      },
      {
        id: "opt-4",
        titulo: "Comparar solvers y benchmarks",
        descripcion: "Genera scripts para benchmarking sistematico de solvers",
        prompt: `Estoy comparando diferentes enfoques para resolver instancias de [tipo de problema]. Tengo implementaciones en:
- Gurobi (modelo MIP)
- Mi metaheuristica (Python)
- [Otro solver/algoritmo]

Genera un framework completo de benchmarking en Python que:
1. Cargue instancias desde archivos estandar ([formato])
2. Ejecute cada solver con time limits configurables
3. Recopile metricas: gap de optimalidad, tiempo, memoria, evolucion de la solucion
4. Genere tablas estilo paper academico (media, mediana, desv. std.)
5. Cree graficos de perfiles de rendimiento (performance profiles de Dolan-More)
6. Exporte resultados en LaTeX (tablas listas para paper)

Usa buenas practicas: semillas fijas, multiples runs, intervalos de confianza.`,
        porque:
          "Automatizar el pipeline de benchmarking ahorra semanas. Claude genera código completo y conoce las convenciones de la comunidad de optimización.",
        nivel: "avanzado",
        ia: "claude",
        tags: ["benchmarking", "Gurobi", "performance-profiles"],
      },
    ],
  },
  {
    id: "metodos-numericos",
    titulo: "Metodos Numericos y EDPs",
    subtitulo: "Elementos finitos, Galerkin, wavelets, ecuaciones diferenciales",
    icono: "Grid3x3",
    color: "from-blue-400 to-indigo-500",
    intro:
      "Desde discretizaciones de EDPs hasta implementaciones de metodos de Galerkin, la IA puede asistir en derivaciones matematicas, verificacion de codigo numerico y visualizacion de soluciones.",
    prompts: [
      {
        id: "num-1",
        titulo: "Derivar una formulacion variacional",
        descripcion: "Transforma una EDP fuerte a su forma debil paso a paso",
        prompt: `Actua como un experto en analisis numerico de EDPs. Tengo la siguiente ecuacion diferencial parcial en forma fuerte:

[Escribe tu EDP aqui, ejemplo: -div(k(x) grad(u)) + c(x)u = f(x) en Omega, con condiciones de frontera mixtas]

Por favor:
1. Deriva la formulacion variacional (forma debil) paso a paso, mostrando cada integracion por partes
2. Identifica el espacio de Hilbert apropiado (H1, H(div), etc.)
3. Verifica las condiciones del teorema de Lax-Milgram (coercividad, continuidad)
4. Plantea la discretizacion por elementos finitos con elementos P1 (o el que sea apropiado)
5. Escribe las matrices elementales de rigidez y masa
6. Implementa en Python con FEniCS/FEniCSx o scikit-fem`,
        porque:
          "Las derivaciones variacionales son tediosas pero cruciales. Claude puede mostrar cada paso y verificar la consistencia matemática.",
        nivel: "avanzado",
        ia: "claude",
        tags: ["EDP", "forma-debil", "FEM", "FEniCS"],
      },
      {
        id: "num-2",
        titulo: "Implementar un esquema numerico con verificacion",
        descripcion: "Codigo numerico con orden de convergencia verificado",
        prompt: `Necesito implementar el metodo de [Crank-Nicolson / Runge-Kutta / DG / etc.] para resolver:

[Tu ecuacion]

En Python, genera:
1. La implementacion limpia del esquema numerico
2. Una solucion exacta manufacturada para verificacion
3. Un estudio de convergencia (refina h y/o dt) que muestre el orden esperado
4. Graficos de la solucion y del error en escala log-log
5. Analisis de estabilidad (CFL si aplica)

Usa numpy y matplotlib. Comenta cada paso critico del algoritmo.`,
        porque:
          "La verificación con soluciones manufacturadas es estándar en la comunidad. Claude genera el pipeline completo: implementación + verificación + visualización.",
        nivel: "intermedio",
        ia: "claude",
        tags: ["convergencia", "verificacion", "esquemas-numericos"],
      },
      {
        id: "num-3",
        titulo: "Analisis de wavelets para señales",
        descripcion: "Descomposicion wavelet con interpretacion matematica",
        prompt: `Soy investigador en analisis de señales/wavelets. Tengo una señal [tipo: sísmica/cardiaca/atmosferica/etc.] y necesito:

1. Explica las diferencias entre la transformada wavelet continua (CWT) y discreta (DWT) en el contexto de mi aplicacion
2. Recomienda la wavelet madre mas apropiada y justifica (Daubechies, Morlet, Coiflet, etc.)
3. Implementa en Python con PyWavelets:
   - Descomposicion multinivel
   - Escalograma (CWT)
   - Denoising con umbralización (soft/hard) y seleccion automatica de umbral
   - Reconstruccion y error
4. Interpreta los coeficientes en cada nivel de resolucion
5. Compara con FFT: cuando es preferible cada enfoque?`,
        porque:
          "Claude puede conectar la teoría matemática de wavelets con implementaciones prácticas y ayudar a interpretar resultados en contexto.",
        nivel: "avanzado",
        ia: "claude",
        tags: ["wavelets", "señales", "PyWavelets", "transformadas"],
      },
    ],
  },
  {
    id: "ciencia-datos",
    titulo: "Ciencia de Datos y Machine Learning",
    subtitulo: "ML, NLP, vision por computadora, big data, estadistica",
    icono: "Brain",
    color: "from-purple-400 to-pink-500",
    intro:
      "La IA puede asistir en cada etapa del pipeline de ciencia de datos: desde la exploracion y limpieza hasta el modelado, evaluacion e interpretacion de resultados.",
    prompts: [
      {
        id: "ds-1",
        titulo: "Pipeline completo de ML con rigor estadistico",
        descripcion: "Desde EDA hasta modelo final con validacion cruzada estratificada",
        prompt: `Actua como un cientifico de datos senior. Tengo un dataset con las siguientes caracteristicas:
- [Numero de registros, features, tipo de problema (clasificacion/regresion)]
- [Variables importantes]
- [Desbalance? Datos faltantes? Series temporales?]

Genera un pipeline completo en Python (sklearn + pandas) que incluya:
1. EDA exhaustivo: distribuciones, correlaciones, outliers, tests de normalidad
2. Preprocesamiento: imputacion (justifica KNN vs iterativo vs simple), encoding, scaling
3. Feature engineering: interacciones, transformaciones, seleccion (mutual info, RFE, LASSO)
4. Modelado: compara al menos 4 algoritmos con validacion cruzada estratificada k=10
5. Calibracion de probabilidades (Platt/isotonica) si es clasificacion
6. Evaluacion: metricas apropiadas, intervalos de confianza bootstrap, curvas ROC/PR
7. Interpretabilidad: SHAP values globales y locales
8. Documenta cada decision metodologica con justificacion estadistica`,
        porque:
          "Un pipeline riguroso requiere muchas decisiones metodológicas. Claude puede justificar cada una y generar código reproducible.",
        nivel: "avanzado",
        ia: "claude",
        tags: ["pipeline", "sklearn", "SHAP", "validacion-cruzada"],
      },
      {
        id: "ds-2",
        titulo: "Analisis estadistico bayesiano",
        descripcion: "Modelado bayesiano con PyMC para investigacion",
        prompt: `Quiero realizar un analisis bayesiano de [tu problema]. Mis datos tienen:
- Variable respuesta: [tipo]
- Predictores: [lista]
- Estructura: [jerarquica? longitudinal? espacial?]

En Python con PyMC (v5+):
1. Justifica por que un enfoque bayesiano es apropiado aqui vs frecuentista
2. Define priors informativos o debilmente informativos (justifica cada eleccion)
3. Especifica el modelo generativo completo
4. Implementa el modelo en PyMC con muestreo NUTS
5. Diagnosticos: R-hat, ESS, traceplot, divergencias
6. Posterior predictive checks
7. Comparacion de modelos: LOO-CV (ELPD), WAIC
8. Interpreta los resultados en lenguaje accesible para un paper
9. Genera figuras publicables con ArviZ`,
        porque:
          "El análisis bayesiano requiere muchas decisiones sobre priors y diagnósticos. Claude conoce las mejores prácticas de la comunidad bayesiana.",
        nivel: "avanzado",
        ia: "claude",
        tags: ["bayesiano", "PyMC", "MCMC", "priors"],
      },
      {
        id: "ds-3",
        titulo: "NLP para analisis de textos academicos",
        descripcion: "Procesamiento de lenguaje natural para corpus de investigacion",
        prompt: `Tengo un corpus de [N] textos academicos en [idioma] sobre [tema]. Necesito:

1. Preprocesamiento: tokenizacion, lematizacion, stopwords para texto academico en [idioma]
2. Analisis exploratorio: frecuencias, n-gramas, nube de palabras
3. Topic modeling: compara LDA vs BERTopic, selecciona K optimo (coherencia)
4. Analisis de sentimiento/stance si aplica
5. Embeddings con sentence-transformers para busqueda semantica
6. Clustering de documentos similares
7. Visualizacion interactiva de topicos (pyLDAvis o similar)
8. Extraccion de entidades y relaciones clave

Usa Python con spaCy, gensim/BERTopic, y sentence-transformers. El codigo debe ser modular y documentado.`,
        porque:
          "El análisis de literatura es una tarea común en investigación. Claude puede generar pipelines NLP completos adaptados a textos académicos.",
        nivel: "intermedio",
        ia: "claude",
        tags: ["NLP", "topic-modeling", "embeddings", "BERTopic"],
      },
      {
        id: "ds-4",
        titulo: "Deep Learning: arquitectura a medida",
        descripcion: "Diseña redes neuronales para problemas especificos de investigacion",
        prompt: `Estoy trabajando en un problema de [descripcion] con datos de tipo [tabular/imagen/serie temporal/grafo/texto].

Dimensiones: [shapes de input/output]
Restricciones: [GPU limitada? Tiempo real? Interpretabilidad?]

En PyTorch:
1. Recomienda la arquitectura base mas apropiada y justifica (CNN, Transformer, GNN, LSTM, etc.)
2. Diseña modificaciones especificas para mi problema
3. Implementa el modelo con forward pass claro
4. Define la funcion de perdida apropiada (y si es custom, derivala)
5. Estrategia de entrenamiento: scheduler, early stopping, regularizacion
6. Data augmentation especifica para mi tipo de dato
7. Metricas de evaluacion y validacion
8. Codigo de entrenamiento limpio con logging (wandb o tensorboard)`,
        porque:
          "Diseñar arquitecturas requiere experiencia y conocimiento de las últimas técnicas. Claude puede proponer y justificar decisiones de diseño.",
        nivel: "avanzado",
        ia: "claude",
        tags: ["deep-learning", "PyTorch", "arquitecturas", "entrenamiento"],
      },
    ],
  },
  {
    id: "estimacion-señales",
    titulo: "Estimacion y Analisis de Señales",
    subtitulo: "Bayesiano, asimilacion de datos, filtros, series temporales",
    icono: "Activity",
    color: "from-cyan-400 to-blue-500",
    intro:
      "La IA puede asistir en la implementacion de filtros, la asimilacion de datos, el analisis de series temporales y la estimacion en sistemas dinamicos.",
    prompts: [
      {
        id: "est-1",
        titulo: "Filtro de Kalman y extensiones",
        descripcion: "Implementa filtros de Kalman adaptados a tu sistema",
        prompt: `Tengo un sistema dinamico con las siguientes caracteristicas:
- Modelo de estado: [lineal/no-lineal, ecuaciones]
- Modelo de observacion: [ecuaciones]
- Ruido: [gaussiano? no-gaussiano? correlado?]
- Dimension del estado: [N]

Implementa en Python:
1. Si es lineal: Filtro de Kalman clasico con derivacion paso a paso
2. Si es no-lineal: compara EKF, UKF y EnKF, implementa los tres
3. Analisis de observabilidad del sistema
4. Tuning de matrices Q y R (incluye metodo adaptativo)
5. Smoothing (Rauch-Tung-Striebel o equivalente)
6. Visualizacion: estados estimados vs reales, intervalos de confianza, innovaciones
7. Analisis de consistencia del filtro (NIS, NEES)
8. Si la dimension es alta, implementa EnKF con localizacion`,
        porque:
          "Los filtros de Kalman tienen muchas variantes y sutilezas de implementación. Claude puede generar implementaciones correctas y comparativas.",
        nivel: "avanzado",
        ia: "claude",
        tags: ["Kalman", "estimacion", "sistemas-dinamicos", "EnKF"],
      },
      {
        id: "est-2",
        titulo: "Asimilacion de datos",
        descripcion: "Combina modelos numericos con observaciones",
        prompt: `Trabajo en asimilacion de datos para [atmosfera/oceano/epidemiologia/otro]. Mi sistema tiene:
- Modelo numerico: [descripcion, dimension ~N]
- Observaciones: [tipo, frecuencia, cobertura espacial]
- Retos: [no-linealidad, alta dimension, observaciones escasas]

Ayudame a:
1. Comparar enfoques: 3D-Var, 4D-Var, EnKF, particle filter - justifica cual usar
2. Implementar el enfoque seleccionado paso a paso en Python
3. Disenar la matriz de covarianza del error del background (B) o el ensemble
4. Manejar observaciones con operador de observacion no-lineal
5. Diagnosticos: spread-skill, rank histogram, CRPS
6. Estrategia de inflation y localizacion si uso ensemble
7. Experimentos OSSE (Observing System Simulation Experiment) para validar`,
        porque:
          "La asimilación de datos es un campo que combina estadística, física y computación. Claude puede ayudar a navegar las decisiones metodológicas.",
        nivel: "avanzado",
        ia: "claude",
        tags: ["asimilacion", "EnKF", "4D-Var", "geofisica"],
      },
    ],
  },
  {
    id: "computacion-formal",
    titulo: "Computacion Formal y Verificacion",
    subtitulo: "Logica, model checking, demostracion automatica de teoremas",
    icono: "Shield",
    color: "from-red-400 to-orange-500",
    intro:
      "La IA puede asistir en la especificacion formal de sistemas, la formulacion de propiedades, la escritura de pruebas en asistentes de pruebas, y la comprension de contraejemplos generados por model checkers.",
    prompts: [
      {
        id: "form-1",
        titulo: "Especificar y verificar un sistema con logica temporal",
        descripcion: "Model checking con especificaciones LTL/CTL",
        prompt: `Tengo un sistema concurrente/reactivo con la siguiente descripcion:
[Describe tu sistema: protocolo, controlador, circuito, etc.]

Ayudame a:
1. Modelar el sistema como un sistema de transiciones o automata
2. Identificar las propiedades de correccion relevantes:
   - Safety (algo malo nunca pasa)
   - Liveness (algo bueno eventualmente pasa)
   - Fairness (justicia)
3. Expresarlas en LTL o CTL con justificacion de la logica elegida
4. Escribir el modelo en NuSMV o SPIN (Promela)
5. Interpretar un posible contraejemplo
6. Sugerir refinamientos si la propiedad falla
7. Discutir la explosion de estados y tecnicas de mitigacion (BDD, partial order reduction, abstraccion)`,
        porque:
          "La especificación formal requiere traducir requisitos informales a lógica temporal. Claude puede guiar este proceso y generar modelos verificables.",
        nivel: "avanzado",
        ia: "claude",
        tags: ["model-checking", "LTL", "CTL", "NuSMV", "verificacion"],
      },
      {
        id: "form-2",
        titulo: "Demostrar teoremas con asistente de pruebas",
        descripcion: "Escribir pruebas formales en Lean 4, Coq o Isabelle",
        prompt: `Quiero demostrar formalmente el siguiente teorema:
[Enunciado del teorema]

En [Lean 4 / Coq / Isabelle]:
1. Define los tipos y estructuras necesarios
2. Enuncia el teorema formalmente
3. Desarrolla la prueba paso a paso, explicando cada tactica
4. Si la prueba es larga, descomponla en lemas auxiliares
5. Muestra como verificar que la prueba compila
6. Sugiere teoremas relacionados que podria demostrar como extension

Para cada paso de la prueba, explica la intuicion matematica detras de la tactica usada.`,
        porque:
          "Escribir pruebas formales es difícil incluso para expertos. Claude puede sugerir tácticas y ayudar a depurar pruebas que no compilan.",
        nivel: "avanzado",
        ia: "claude",
        tags: ["Lean4", "Coq", "pruebas-formales", "tacticas"],
      },
    ],
  },
  {
    id: "logistica",
    titulo: "Logistica y Cadenas de Suministro",
    subtitulo: "Modelado, simulacion, ruteo de vehiculos, planificacion",
    icono: "Truck",
    color: "from-yellow-400 to-amber-500",
    intro:
      "La IA puede asistir en el modelado de cadenas de suministro, la simulacion de escenarios, la optimizacion de rutas y la planificacion de produccion.",
    prompts: [
      {
        id: "log-1",
        titulo: "Modelar una cadena de suministro completa",
        descripcion: "Modelo de simulacion con analisis de escenarios",
        prompt: `Necesito modelar una cadena de suministro con:
- [N] proveedores, [M] plantas, [K] centros de distribucion, [L] clientes
- Caracteristicas: [lead times estocasticos? demanda incierta? multiples productos?]
- Decisiones: [inventario, transporte, localizacion, produccion]

En Python con SimPy (simulacion) + PuLP (optimizacion):
1. Crea un modelo de simulacion de eventos discretos de la cadena
2. Modela la demanda con la distribucion apropiada (ajustala a datos si los tengo)
3. Implementa politicas de inventario (s,Q), (s,S), (R,S) y comparalas
4. Integra un modelo de optimizacion para las decisiones estrategicas
5. Analisis de sensibilidad: que parametros impactan mas el costo total?
6. Simulacion Monte Carlo para cuantificar riesgo
7. Dashboard con graficos de KPIs: fill rate, rotacion, costo total, efecto latigo
8. Exporta resultados en formato para presentar a tomadores de decision`,
        porque:
          "Combinar simulación y optimización es poderoso pero complejo. Claude puede generar frameworks integrados y ayudar con las decisiones de modelado.",
        nivel: "avanzado",
        ia: "claude",
        tags: ["supply-chain", "SimPy", "simulacion", "inventario"],
      },
      {
        id: "log-2",
        titulo: "Vehicle Routing Problem con variantes",
        descripcion: "Modelado y solucion de problemas de ruteo con restricciones reales",
        prompt: `Tengo un problema de ruteo de vehiculos con estas caracteristicas:
- [N] clientes con coordenadas y demandas
- [M] vehiculos con capacidad [C]
- Variantes: [ventanas de tiempo? pickup-delivery? flota heterogenea? electricos?]
- Objetivo: [minimizar distancia/tiempo/costo/emisiones]

Genera:
1. Formulacion matematica completa (MILP)
2. Implementacion con OR-Tools (Google) incluyendo todas las restricciones
3. Una metaheuristica ALNS (Adaptive Large Neighborhood Search) en Python
4. Generador de instancias para testing
5. Visualizacion de rutas con matplotlib o folium (si tengo coordenadas reales)
6. Comparacion de calidad de solucion vs tiempo de computo
7. Analisis: gap vs optimo (si es resoluble) o vs mejores conocidos`,
        porque:
          "El VRP y sus variantes son problemas centrales en logística. Claude puede generar tanto modelos exactos como heurísticas eficientes.",
        nivel: "avanzado",
        ia: "claude",
        tags: ["VRP", "OR-Tools", "ALNS", "ruteo"],
      },
    ],
  },
];

// ============================================================
// SECCIÓN: PREPARACIÓN DE CLASES
// ============================================================

export const seccionClases: Seccion = {
  id: "clases",
  titulo: "Preparacion de Clases",
  subtitulo: "Diseño de cursos, material didactico, evaluaciones y pedagogia activa",
  icono: "GraduationCap",
  color: "from-violet-400 to-purple-500",
  intro:
    "Claude puede transformar la forma en que preparas tus clases: desde generar syllabi alineados con competencias, hasta crear problemas con soluciones detalladas, diseñar rubricas y planificar actividades de aprendizaje activo.",
  prompts: [
    {
      id: "cls-1",
      titulo: "Disenar un syllabus por competencias",
      descripcion: "Genera un programa de curso completo alineado con resultados de aprendizaje",
      prompt: `Actua como un experto en diseño curricular universitario. Necesito diseñar el syllabus de:

Curso: [nombre, ejemplo: "Optimizacion Combinatoria"]
Nivel: [pregrado avanzado / maestria / doctorado]
Duracion: [16 semanas, 3h/semana]
Prerrequisitos: [lista]
Perfil estudiantes: [ingenieros matematicos, sistemas, etc.]

Genera un syllabus completo que incluya:
1. Descripcion del curso y justificacion
2. 4-6 resultados de aprendizaje medibles (usa taxonomia de Bloom revisada)
3. Contenido semana a semana con temas, subtemas y lecturas
4. Metodologia: combina clase magistral, aula invertida, ABP
5. Evaluacion: diseña al menos 4 instrumentos diferentes con rubricas
6. Recursos: libros de texto, papers fundamentales, herramientas computacionales
7. Politica de uso de IA (permite uso critico, no copia)
8. Para cada semana sugiere una actividad practica o laboratorio`,
      porque:
        "Diseñar un syllabus riguroso toma días. Claude puede generar un borrador completo que luego ajustas según tu experiencia y contexto.",
      nivel: "basico",
      ia: "claude",
      tags: ["syllabus", "competencias", "diseño-curricular"],
    },
    {
      id: "cls-2",
      titulo: "Generar problemas con soluciones graduales",
      descripcion: "Crea bancos de ejercicios con dificultad progresiva",
      prompt: `Genera un banco de 10 problemas sobre [tema] para un curso de [nivel].

Para cada problema:
1. Enunciado claro y bien contextuado (usa problemas del mundo real colombiano cuando sea posible)
2. Clasificacion de dificultad (1-5 estrellas)
3. Solucion completa paso a paso
4. Errores comunes que cometen los estudiantes y como prevenirlos
5. Variante mas dificil del mismo problema
6. Conexion con otros temas del curso

Organiza los problemas en dificultad creciente. Los primeros 3 deben ser accesibles para todos, los siguientes 4 de nivel medio, y los ultimos 3 deben ser retadores para los mejores estudiantes.

Formato: LaTeX listo para compilar.`,
      porque:
        "Crear buenos problemas es una de las tareas más valiosas y que más tiempo consume. Claude puede generar bancos completos que luego filtras y adaptas.",
      nivel: "basico",
      ia: "claude",
      tags: ["ejercicios", "LaTeX", "banco-problemas"],
    },
    {
      id: "cls-3",
      titulo: "Disenar una actividad de aula invertida",
      descripcion: "Material pre-clase, actividad en clase y evaluacion formativa",
      prompt: `Diseña una sesion completa de aula invertida (flipped classroom) para el tema:
[Tema, ejemplo: "Convergencia de metodos iterativos para sistemas lineales"]

Pre-clase (estudiante hace solo):
1. Video corto (guion de max 10 min) que cubra los conceptos clave
2. Lectura dirigida con preguntas guia
3. Quiz rapido de auto-evaluacion (5 preguntas con retroalimentacion)

En clase (90 minutos):
1. Actividad de enganche (5 min): pregunta provocadora o demo
2. Mini-lectura de clarificacion (15 min): solo lo que el quiz previo mostro debil
3. Actividad principal (45 min): problema abierto colaborativo
4. Socializacion y debate (15 min)
5. Ticket de salida (10 min): evaluacion formativa

Post-clase:
1. Tarea que extienda lo aprendido
2. Recurso adicional para estudiantes que quieran profundizar`,
      porque:
        "El aula invertida requiere mucho material preparado. Claude puede diseñar la secuencia completa: pre-clase, en clase y post-clase.",
      nivel: "basico",
      ia: "claude",
      tags: ["aula-invertida", "pedagogia-activa", "evaluacion-formativa"],
    },
    {
      id: "cls-4",
      titulo: "Crear rubricas analiticas de evaluacion",
      descripcion: "Rubricas detalladas para proyectos, presentaciones y codigo",
      prompt: `Crea una rubrica analitica detallada para evaluar:
[Tipo: proyecto de investigacion / presentacion oral / codigo computacional / paper / taller]

Tema del curso: [tema]
Peso en la nota final: [%]

La rubrica debe incluir:
1. 5-7 criterios de evaluacion relevantes
2. 4 niveles de desempeño para cada criterio (Excelente/Bueno/Aceptable/Insuficiente)
3. Descriptores especificos y observables para cada celda (no genéricos)
4. Puntajes claros que sumen 100%
5. Formato tabla lista para imprimir o compartir

Ademas:
- Incluye una seccion de retroalimentacion cualitativa
- Sugiere como calibrar la rubrica con un par evaluador
- Formato en LaTeX y en Markdown`,
      porque:
        "Las rúbricas detalladas mejoran la transparencia y consistencia de la evaluación. Claude genera descriptores específicos, no genéricos.",
      nivel: "basico",
      ia: "claude",
      tags: ["rubricas", "evaluacion", "retroalimentacion"],
    },
  ],
};

// ============================================================
// SECCIÓN: INVESTIGACIÓN Y PAPERS
// ============================================================

export const seccionInvestigacion: Seccion = {
  id: "investigacion",
  titulo: "Investigacion y Publicacion",
  subtitulo: "Revision de literatura, escritura academica, LaTeX, analisis critico",
  icono: "BookOpen",
  color: "from-teal-400 to-emerald-500",
  intro:
    "Claude puede ser un asistente de investigacion excepcional: ayuda a revisar literatura, estructurar argumentos, pulir la escritura academica y generar codigo LaTeX de calidad editorial.",
  prompts: [
    {
      id: "inv-1",
      titulo: "Revision sistematica de literatura",
      descripcion: "Framework para analizar y sintetizar papers en tu area",
      prompt: `Estoy preparando una revision de literatura sobre [tema de investigacion].

Ayudame a estructurar el proceso:
1. Define las preguntas de investigacion de la revision (PICO si aplica)
2. Sugiere strings de busqueda para Scopus, Web of Science y Google Scholar
3. Criterios de inclusion/exclusion
4. Crea una plantilla de extraccion de datos (tabla) con campos relevantes
5. Framework de analisis: taxonomia para clasificar los papers encontrados
6. Estructura sugerida para la seccion de revision en mi paper

Ahora, te voy a ir pasando abstracts de papers. Para cada uno:
- Clasificalo segun la taxonomia
- Extrae: metodo, datos, resultados principales, limitaciones
- Evalua la calidad metodologica
- Identifica como se relaciona con mi trabajo

[Pega abstracts aqui]`,
      porque:
        "IMPORTANTE: Claude no busca papers por sí solo, pero es excelente procesando y sintetizando los que tú le proporcionas. Copia abstracts o secciones de papers para que los analice.",
      nivel: "intermedio",
      ia: "claude",
      tags: ["revision-literatura", "sistematica", "sintesis"],
    },
    {
      id: "inv-2",
      titulo: "Mejorar la escritura academica",
      descripcion: "Revision de estilo, claridad y coherencia de tu manuscrito",
      prompt: `Actua como un revisor experimentado de [revista/conferencia, ejemplo: European Journal of Operational Research].

Revisa el siguiente texto academico. Evalua:
1. Claridad y precision del lenguaje
2. Estructura logica de los argumentos
3. Uso correcto de terminologia tecnica
4. Transiciones entre parrafos y secciones
5. Fortaleza de la contribucion (¿esta clara la novedad?)
6. Potenciales debilidades que un reviewer señalaria

Para cada problema:
- Señala la ubicacion exacta
- Explica por que es un problema
- Sugiere una reescritura mejorada
- Clasifica la severidad: critico / importante / menor

Al final, da una evaluacion global: Accept / Minor revision / Major revision / Reject, y justifica.

TEXTO:
[Pega tu texto aqui]`,
      porque:
        "Claude puede simular el proceso de peer review y ayudarte a fortalecer tu manuscrito antes de enviarlo. Esto no reemplaza la revisión real pero te prepara mejor.",
      nivel: "intermedio",
      ia: "claude",
      tags: ["escritura", "peer-review", "manuscrito"],
    },
    {
      id: "inv-3",
      titulo: "Generar LaTeX de calidad editorial",
      descripcion: "Templates, figuras TikZ, tablas complejas y formato de revistas",
      prompt: `Necesito generar en LaTeX:

[Elige una o varias:]
a) Un template completo para paper en formato [IEEE/Springer/Elsevier/ACM]
b) Una figura TikZ/PGFplots de: [describe tu diagrama/grafico]
c) Una tabla compleja con: [datos multicolumna, colores, lineas parciales]
d) Algoritmo en pseudocodigo con el paquete algorithm2e
e) Un beamer profesional para presentar [tema] en [conferencia]
f) Bibliografia en BibTeX con [N] entradas formateadas correctamente

Requisitos:
- Codigo limpio y bien comentado
- Que compile sin errores (indica paquetes necesarios)
- Estetica profesional (no usar valores por defecto feos)
- Si es figura, incluye ejes con labels, leyenda y titulo`,
      porque:
        "LaTeX puede ser frustrante para figuras y tablas complejas. Claude genera código que compila y se ve profesional.",
      nivel: "basico",
      ia: "claude",
      tags: ["LaTeX", "TikZ", "beamer", "paper"],
    },
  ],
};

// ============================================================
// SECCIÓN: CÓDIGO CIENTÍFICO
// ============================================================

export const seccionCodigo: Seccion = {
  id: "codigo",
  titulo: "Codigo Cientifico",
  subtitulo: "Python, R, Julia, MATLAB — flujos de trabajo para computacion cientifica",
  icono: "Code",
  color: "from-green-400 to-emerald-500",
  intro:
    "Claude es excepcionalmente fuerte generando codigo cientifico. Puede traducir entre lenguajes, optimizar rendimiento, documentar y crear visualizaciones de calidad publicable.",
  prompts: [
    {
      id: "cod-1",
      titulo: "Traducir entre lenguajes cientificos",
      descripcion: "Convierte codigo entre Python, R, Julia y MATLAB preservando semantica",
      prompt: `Traduce el siguiente codigo de [MATLAB/R/Python/Julia] a [Python/R/Julia/MATLAB]:

\`\`\`[lenguaje_origen]
[Pega tu codigo aqui]
\`\`\`

Requisitos:
1. Preserva la semantica exacta (mismos resultados numericos)
2. Usa las librerias idiomaticas del lenguaje destino (no traduzcas literalmente)
3. Señala diferencias de indexacion (0 vs 1-based)
4. Advierte sobre diferencias de precision (float64 vs float32)
5. Si hay funciones sin equivalente directo, implementalas
6. Incluye tests que verifiquen que ambas versiones dan el mismo resultado
7. Documenta con docstrings en el estilo del lenguaje destino`,
      porque:
        "La traducción literal de código entre lenguajes produce código feo e ineficiente. Claude traduce de forma idiomática.",
      nivel: "intermedio",
      ia: "claude",
      tags: ["traduccion", "MATLAB", "Julia", "R", "Python"],
    },
    {
      id: "cod-2",
      titulo: "Optimizar rendimiento de codigo numerico",
      descripcion: "Profiling, vectorizacion, paralelismo y aceleracion",
      prompt: `Mi codigo en [Python/Julia/etc.] es demasiado lento. Tarda [X] en procesar [Y].

\`\`\`[lenguaje]
[Pega tu codigo aqui]
\`\`\`

Analiza y optimiza:
1. Identifica los cuellos de botella (complejidad algoritmica y constantes)
2. Vectoriza operaciones (numpy/scipy en vez de loops)
3. Evalua si vale la pena: Numba JIT, Cython, o multiprocessing
4. Propón una version optimizada con benchmarks comparativos
5. Si aplica, sugiere una version que use GPU (CuPy/JAX/CUDA)
6. Perfila memoria: hay copias innecesarias?
7. ¿El algoritmo es el correcto o hay uno asintoticamente mejor?

Muestra el speedup esperado para cada optimizacion.`,
      porque:
        "La optimización requiere entender tanto el algoritmo como las particularidades del hardware. Claude puede identificar oportunidades que no son obvias.",
      nivel: "intermedio",
      ia: "claude",
      tags: ["optimizacion-codigo", "Numba", "vectorizacion", "profiling"],
    },
    {
      id: "cod-3",
      titulo: "Crear visualizaciones cientificas publicables",
      descripcion: "Graficos matplotlib/plotly de calidad para papers y presentaciones",
      prompt: `Genera una visualizacion de alta calidad para publicacion academica.

Datos: [describe tus datos o adjunta un ejemplo]
Tipo de grafico: [lineas/barras/heatmap/3D/contorno/violin/etc.]
Destino: [paper en revista / poster / presentacion / reporte]

Requisitos en matplotlib/seaborn:
1. Fuentes legibles (min 12pt), compatible con el formato de la revista
2. Paleta de colores accesible (colorblind-friendly: viridis, cividis, etc.)
3. Ejes con labels claros, unidades, y formato numerico apropiado
4. Leyenda bien posicionada
5. Multiples subplots si necesario (GridSpec)
6. Exportar en vectorial (PDF/SVG) y raster (PNG 300dpi)
7. Codigo reutilizable: funcion que recibe datos y parametros
8. Version alternativa en Plotly para presentaciones interactivas`,
      porque:
        "Las visualizaciones por defecto de matplotlib son feas para publicación. Claude genera código con estética profesional lista para journal.",
      nivel: "basico",
      ia: "claude",
      tags: ["matplotlib", "visualizacion", "graficos", "publicacion"],
    },
  ],
};

// ============================================================
// TÉCNICAS DE PROMPTING
// ============================================================

export const tecnicasPrompting: TecnicaPrompting[] = [
  {
    nombre: "Chain of Thought (CoT)",
    descripcion:
      "Pide a la IA que razone paso a paso antes de dar una respuesta. Esencial para matematicas y logica.",
    ejemplo:
      'Agrega al inicio del prompt: "Piensa paso a paso. Muestra tu razonamiento completo antes de dar la respuesta final."',
    cuando:
      "Demostraciones, derivaciones, problemas de optimizacion, analisis de complejidad, cualquier tarea que requiera razonamiento multi-paso.",
  },
  {
    nombre: "Role Prompting (Asignar un rol)",
    descripcion:
      "Dale a la IA un rol especifico para contextualizar sus respuestas. Cambia drasticamente la calidad.",
    ejemplo:
      '"Actua como un investigador senior en optimizacion combinatoria con 20 años de experiencia publicando en top journals."',
    cuando:
      "Siempre. Es la tecnica mas simple y efectiva. Define el nivel de expertise que esperas.",
  },
  {
    nombre: "Few-Shot Learning",
    descripcion:
      "Proporciona 2-3 ejemplos del formato y calidad que esperas antes de tu pregunta real.",
    ejemplo:
      '"Aqui hay 2 ejemplos de como quiero que formatees la respuesta: [ejemplo 1] [ejemplo 2]. Ahora, haz lo mismo para: [tu pregunta]"',
    cuando:
      "Cuando el formato de salida es especifico (tablas, codigo con estilo particular, notacion especifica).",
  },
  {
    nombre: "Descomposicion de tareas",
    descripcion:
      "Divide problemas complejos en sub-tareas mas pequeñas y abordables una a una.",
    ejemplo:
      '"Vamos a abordar este problema en 3 fases. Fase 1: [tarea]. Cuando termines la Fase 1, espera mi retroalimentacion antes de continuar."',
    cuando:
      "Proyectos grandes, diseño de cursos completos, papers, pipelines de analisis. Evita respuestas superficiales.",
  },
  {
    nombre: "Prompt iterativo (refinamiento)",
    descripcion:
      "Comienza con un prompt amplio y refina basado en la respuesta. No intentes el prompt perfecto al primer intento.",
    ejemplo:
      '"Buena base, pero: (1) el modelo no considera restricciones de capacidad, (2) necesito que el codigo use Gurobi en vez de PuLP, (3) agrega analisis de sensibilidad."',
    cuando:
      "Siempre. Las mejores respuestas vienen de conversaciones iterativas, no de un solo prompt.",
  },
  {
    nombre: "Metacognicion (pedir auto-critica)",
    descripcion: "Pide a la IA que critique su propia respuesta y la mejore.",
    ejemplo:
      '"Ahora revisa tu respuesta: ¿hay errores matematicos? ¿El codigo tiene bugs? ¿Las hipotesis son razonables? Corrige lo que encuentres."',
    cuando:
      "Despues de respuestas largas o tecnicas. Especialmente util en demostraciones matematicas y codigo.",
  },
  {
    nombre: "Restricciones explicitas",
    descripcion: "Define claramente lo que NO quieres, el formato exacto y las limitaciones.",
    ejemplo:
      '"NO uses librerias externas. El codigo debe correr en Python 3.10+ standard. Formato de salida: JSON con estos campos exactos: [...]"',
    cuando:
      "Cuando necesitas compatibilidad especifica, o cuando la IA tiende a sobre-complicar.",
  },
  {
    nombre: "Extended Thinking (pensamiento extendido)",
    descripcion:
      "Claude tiene un modo de pensamiento extendido que le permite razonar internamente antes de responder. Actívalo para problemas difíciles.",
    ejemplo:
      '"Este es un problema difícil que requiere pensamiento profundo. Tómate el tiempo que necesites para razonar antes de responder."',
    cuando:
      "Problemas de investigación abiertos, demostraciones complejas, diseño de algoritmos novedosos, análisis que requieran considerar muchos factores.",
  },
];

// ============================================================
// COMPARATIVA DE IAs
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
      "Razonamiento matematico riguroso y paso a paso",
      "Codigo largo, limpio y bien documentado",
      "Analisis de documentos extensos (hasta 200K tokens de contexto)",
      "Respuestas matizadas y honestas (admite cuando no sabe)",
      "Excelente en LaTeX, escritura academica y correccion",
      "Modo de pensamiento extendido para problemas dificiles",
      "Artifacts: genera visualizaciones, apps y documentos interactivos",
      "Projects: sube archivos y manten contexto persistente",
    ],
    debilidades: [
      "No busca en internet en tiempo real (sin herramientas externas)",
      "Puede ser conservador en respuestas (prefiere precision sobre velocidad)",
      "Limite de tokens de salida por respuesta",
    ],
    mejorPara: [
      "Demostraciones matematicas y derivaciones",
      "Codigo cientifico complejo (Python, R, Julia)",
      "Revision y mejora de papers",
      "Analisis de documentos largos",
      "Tareas que requieren razonamiento profundo",
    ],
    acceso: "claude.ai (gratis limitado, Pro $20/mes), API",
    color: "from-orange-400 to-amber-500",
  },
  {
    nombre: "ChatGPT (OpenAI)",
    fortalezas: [
      "Busqueda en internet integrada",
      "Generacion de imagenes (DALL-E)",
      "Plugin ecosystem amplio",
      "Bueno en conversacion general y brainstorming",
      "Code Interpreter para analisis de datos interactivo",
    ],
    debilidades: [
      "Puede ser menos riguroso en matematicas complejas",
      "Tiende a dar respuestas demasiado seguras (overconfidence)",
      "El contexto se pierde en conversaciones largas",
    ],
    mejorPara: [
      "Busqueda de informacion actualizada",
      "Generacion de imagenes y diagramas",
      "Analisis de datos exploratorio rapido",
      "Brainstorming y lluvia de ideas",
    ],
    acceso: "chatgpt.com (gratis limitado, Plus $20/mes), API",
    color: "from-green-400 to-emerald-500",
  },
  {
    nombre: "GitHub Copilot",
    fortalezas: [
      "Integrado directamente en el editor (VS Code, JetBrains)",
      "Autocompletado de codigo en tiempo real",
      "Entiende el contexto del proyecto completo",
      "Excelente para codigo repetitivo y boilerplate",
    ],
    debilidades: [
      "No es bueno para razonamiento matematico abstracto",
      "No genera explicaciones detalladas",
      "Solo util dentro del editor",
    ],
    mejorPara: [
      "Escribir codigo rapido dentro del IDE",
      "Completar funciones basandose en docstrings",
      "Generar tests unitarios",
      "Codigo repetitivo y patrones conocidos",
    ],
    acceso: "GitHub Copilot ($10/mes, gratis para academicos)",
    color: "from-blue-400 to-indigo-500",
  },
  {
    nombre: "Gemini (Google)",
    fortalezas: [
      "Contexto muy largo (hasta 1M tokens)",
      "Integrado con Google Workspace",
      "Multimodal (texto, imagen, video, audio)",
      "Acceso a busqueda de Google",
    ],
    debilidades: [
      "Menos consistente en tareas tecnicas profundas",
      "Puede mezclar informacion de distintas fuentes sin verificar",
    ],
    mejorPara: [
      "Analisis de videos y contenido multimedia",
      "Buscar y sintetizar informacion de multiples fuentes",
      "Trabajar con documentos muy largos",
      "Integracion con herramientas Google",
    ],
    acceso: "gemini.google.com (gratis limitado, Advanced $20/mes), API",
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
    titulo: "Escribir un paper de investigacion de principio a fin",
    descripcion:
      "Flujo completo desde la idea hasta el manuscrito listo para enviar",
    pasos: [
      {
        numero: 1,
        titulo: "Estructurar la contribucion",
        ia: "Claude",
        prompt: `Soy investigador en [area]. Tengo los siguientes resultados:
- [Resultado 1]
- [Resultado 2]
- [Resultado 3]

Ayudame a:
1. Identificar la contribucion principal (¿que es nuevo y por que importa?)
2. Sugerir 3 titulos potenciales (informativos, no clickbait)
3. Redactar un abstract de 250 palabras
4. Proponer la estructura del paper (secciones y subsecciones)
5. Identificar las 5 referencias mas importantes que debo citar`,
        nota: "Usa Projects de Claude para subir tus resultados, figuras y notas como contexto persistente.",
      },
      {
        numero: 2,
        titulo: "Revisar literatura relacionada",
        ia: "Claude + Google Scholar",
        prompt: `Aqui estan los abstracts de 15 papers relacionados con mi trabajo [pega abstracts].

Para cada uno:
1. Clasifica: directamente relacionado / tangencial / background
2. Extrae: metodo, resultados clave, limitaciones
3. ¿Como se diferencia mi trabajo de cada uno?

Al final, redacta una seccion de Related Work de 800 palabras que posicione mi contribucion.`,
        nota: "Busca los papers en Google Scholar o Scopus. Pega abstracts o secciones clave en Claude para análisis.",
      },
      {
        numero: 3,
        titulo: "Generar figuras y tablas",
        ia: "Claude",
        prompt: `Mis resultados experimentales son: [pega datos o describe].

Genera:
1. Codigo Python/matplotlib para cada figura del paper (calidad publicacion)
2. Tablas en LaTeX con los resultados comparativos
3. Sugerencias de que figuras adicionales fortalecerian el paper`,
        nota: "Usa Artifacts de Claude para previsualizar las figuras antes de generar el código final.",
      },
      {
        numero: 4,
        titulo: "Pulir el manuscrito",
        ia: "Claude",
        prompt: `Revisa este manuscrito completo como si fueras Reviewer #2 (el mas exigente).

Evalua:
- Claridad de la contribucion
- Rigor de la metodologia
- Suficiencia de los experimentos
- Calidad de la escritura
- Debilidades que un reviewer hostil señalaria

Da sugerencias concretas de mejora para cada seccion.`,
        nota: "Haz esto 2-3 veces con diferentes 'roles' de reviewer para cubrir distintas perspectivas.",
      },
    ],
  },
  {
    id: "flujo-curso",
    titulo: "Diseñar un curso nuevo desde cero",
    descripcion:
      "Desde la definicion de competencias hasta el material de cada sesion",
    pasos: [
      {
        numero: 1,
        titulo: "Definir competencias y estructura",
        ia: "Claude",
        prompt: `Voy a diseñar un curso de [tema] para [nivel].
Contexto: [programa academico, prerrequisitos, # estudiantes]

1. Define 5 competencias del curso (taxonomia de Bloom)
2. Diseña la estructura de 16 semanas
3. Para cada semana: tema, subtemas, competencia asociada
4. Sugiere la estrategia de evaluacion (pesos, instrumentos)`,
        nota: "Itera sobre la estructura antes de pasar al contenido detallado.",
      },
      {
        numero: 2,
        titulo: "Generar material por sesion",
        ia: "Claude",
        prompt: `Para la semana [N] del curso, tema "[tema]":

Genera:
1. Notas de clase (formato Markdown, 5-8 paginas)
2. 5 problemas con soluciones (dificultad progresiva)
3. Slides en Beamer (15-20 slides)
4. 1 actividad practica/laboratorio
5. Lecturas recomendadas y recursos`,
        nota: "Haz esto semana por semana, dando feedback a Claude para que mantenga coherencia.",
      },
      {
        numero: 3,
        titulo: "Crear evaluaciones",
        ia: "Claude",
        prompt: `Diseña el [parcial 1 / taller / proyecto final] del curso:

1. Enunciado completo
2. Solucionario detallado
3. Rubrica de evaluacion
4. Criterios de uso de IA (¿permitido? ¿con que restricciones?)
5. Variantes del examen para evitar copia (al menos 2 versiones)`,
        nota: "Pide variantes para tener versiones diferentes y reducir el riesgo de copia.",
      },
    ],
  },
];

// ============================================================
// TIPS AVANZADOS DE CLAUDE
// ============================================================

export type TipAvanzado = {
  titulo: string;
  descripcion: string;
  como: string;
  ejemplo: string;
};

export const tipsAvanzados: TipAvanzado[] = [
  {
    titulo: "Usa Projects para investigacion continua",
    descripcion:
      "Projects te permite subir archivos (PDFs, datos, codigo) y mantener contexto entre conversaciones. Ideal para un proyecto de investigacion que dura meses.",
    como: "En claude.ai → Projects → Nuevo proyecto → Sube tus archivos base (papers, datasets, notas)",
    ejemplo:
      "Sube tu paper en progreso, los papers de referencia y tus datos experimentales. Claude recuerda todo entre sesiones.",
  },
  {
    titulo: "Artifacts para prototipado rapido",
    descripcion:
      "Claude puede generar código ejecutable (HTML/JS/React), diagramas SVG y documentos completos como Artifacts que puedes previsualizar y descargar.",
    como: 'Pide: "Genera un artifact con una visualizacion interactiva de..." o "Crea un componente React que..."',
    ejemplo:
      "Pide una visualización interactiva de un algoritmo de optimización que muestre cómo evoluciona la solución en cada iteración.",
  },
  {
    titulo: "Pensamiento extendido para problemas dificiles",
    descripcion:
      "Claude puede activar un modo de pensamiento profundo para problemas que requieren mucho razonamiento. Es especialmente util para demostraciones y diseño de algoritmos.",
    como: 'Menciona que es un problema difícil o complejo. O pide explícitamente: "Piensa profundamente sobre esto."',
    ejemplo:
      "Para demostrar NP-completitud de un nuevo problema, pide a Claude que active pensamiento extendido y explore múltiples estrategias de reducción.",
  },
  {
    titulo: "Sube imagenes para analisis",
    descripcion:
      "Claude puede analizar imagenes: graficos, diagramas, ecuaciones escritas a mano, capturas de pantalla de errores, slides.",
    como: "Arrastra una imagen al chat o usa el boton de adjuntar.",
    ejemplo:
      "Toma foto de una derivacion en el tablero que no te quedo clara. Claude la transcribe a LaTeX y verifica cada paso.",
  },
  {
    titulo: "Claude Code para proyectos de software",
    descripcion:
      "Claude Code es un agente en terminal que puede leer tu proyecto completo, ejecutar comandos, y hacer cambios coordinados en multiples archivos.",
    como: "Instala Claude Code (CLI). Navega a tu proyecto y ejecuta 'claude' en terminal.",
    ejemplo:
      "Usa Claude Code para refactorizar un pipeline de análisis de datos completo, correr tests, y deployar cambios.",
  },
  {
    titulo: "Combina multiples IAs estrategicamente",
    descripcion:
      "No uses una sola IA. Usa cada una para lo que es mejor: Claude para razonamiento, ChatGPT para busqueda, Copilot para codigo en el IDE.",
    como: "Define un flujo de trabajo que combine herramientas según la tarea.",
    ejemplo:
      "Busca papers con ChatGPT (tiene internet) → Analiza los papers con Claude (mejor razonamiento) → Implementa el codigo con Copilot (en el IDE).",
  },
];

// ============================================================
// ERRORES COMUNES
// ============================================================

export type ErrorComun = {
  error: string;
  ejemplo: string;
  correccion: string;
};

export const erroresComunes: ErrorComun[] = [
  {
    error: "Prompts demasiado vagos",
    ejemplo: '"Explicame machine learning"',
    correccion:
      '"Explica el algoritmo de gradient boosting para un ingeniero matematico que ya sabe arboles de decision. Incluye: funcion de perdida, como se construye cada arbol, y por que funciona el ensemble. Da un ejemplo numerico pequeño."',
  },
  {
    error: "No dar contexto suficiente",
    ejemplo: '"Revisa mi codigo" (sin pegar el codigo)',
    correccion:
      '"Revisa este codigo de Python que implementa un filtro de Kalman extendido. El problema es que diverge despues de 100 iteraciones. [pega codigo]. Mis datos de entrada son [describe]. ¿Donde puede estar el error?"',
  },
  {
    error: "Confiar ciegamente en la respuesta",
    ejemplo: "Copiar y pegar codigo sin verificar",
    correccion:
      "Siempre verifica: ejecuta el codigo, chequea las matematicas, busca las referencias. Pide a Claude que critique su propia respuesta.",
  },
  {
    error: "No iterar sobre las respuestas",
    ejemplo: "Hacer un solo prompt y aceptar la respuesta",
    correccion:
      'Trata la conversacion como una colaboracion. Di: "Buen inicio, pero ajusta X", "El enfoque es correcto pero falta Y", "Ahora hazlo mas riguroso".',
  },
  {
    error: "Pedir que busque papers (no puede)",
    ejemplo: '"Busca los 10 papers mas recientes sobre X"',
    correccion:
      '"Aqui estan los abstracts de 10 papers que encontre sobre X [pega abstracts]. Analizalos, clasificalos y sintetiza los hallazgos principales."',
  },
  {
    error: "No especificar el formato de salida",
    ejemplo: '"Dame una tabla comparativa"',
    correccion:
      '"Dame una tabla comparativa en formato LaTeX con columnas: Metodo | Complejidad | Ventajas | Desventajas | Referencia. Ordena por complejidad ascendente."',
  },
];

// ============================================================
// NAVEGACIÓN
// ============================================================

export const navegacion = [
  { id: "inicio", label: "Inicio" },
  { id: "areas", label: "Areas de Investigacion" },
  { id: "clases", label: "Clases" },
  { id: "investigacion", label: "Papers" },
  { id: "codigo", label: "Codigo" },
  { id: "tecnicas", label: "Tecnicas" },
  { id: "comparativa", label: "Comparativa IAs" },
  { id: "flujos", label: "Flujos de Trabajo" },
  { id: "tips", label: "Tips Avanzados" },
  { id: "errores", label: "Errores Comunes" },
];
