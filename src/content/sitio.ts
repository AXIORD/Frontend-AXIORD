export interface SeccionNav {
  id: string;
  nombre: string;
  href: string;
}

export interface Pilar {
  id: string;
  titulo: string;
  etiqueta: string;
  descripcion: string;
  detalle: string;
}

export interface Capacidad {
  id: string;
  titulo: string;
  etiquetas: [string, string, string];
  entregable: string;
  descripcion: string;
  especialistas: number[];
}

export interface Etapa {
  numero: string;
  nombre: string;
  subtitulo: string;
  descripcion: string;
  entregables: string[];
  imagen: string;
  tema: "profundo" | "bosque" | "vegetal" | "verde";
}

export interface Integrante {
  id: number;
  iniciales: string;
  nombre: string;
  rol: string;
  especialidad: string;
  enfoque: string;
  correo?: string;
}

export interface PreguntaFrecuente {
  pregunta: string;
  respuesta: string;
}

export const sitio = {
  nombre: "AXIORD",
  lema: "Axioma y orden en software a medida",
  ubicacion: "Cañete, Perú",
  zonaHoraria: "America/Lima",
  descripcion:
    "AXIORD es un estudio de análisis de sistemas y desarrollo de aplicativos web a medida en Cañete, Perú, fundado por seis analistas de sistemas.",
  contacto: {
    correo: "hola@axiord.pe",
    horarioInicio: 9,
    horarioFin: 18,
  },
};

export const navIzquierda: SeccionNav[] = [
  { id: "inicio", nombre: "Inicio", href: "/" },
  { id: "nosotros", nombre: "Nosotros", href: "/nosotros/" },
  { id: "servicios", nombre: "Capacidades", href: "/#capacidades" },
];

export const navDerecha: SeccionNav[] = [
  { id: "proyectos", nombre: "Proceso", href: "/proyectos/" },
  { id: "equipo", nombre: "Equipo", href: "/equipo/" },
  { id: "contacto", nombre: "Contacto", href: "/#contacto" },
];

export const manifiestoTexto =
  "Seis analistas de sistemas fundamos AXIORD en Cañete para devolver claridad, rigor y orden a la forma en que las empresas operan su software.";

export const pilares: Pilar[] = [
  {
    id: "axioma",
    titulo: "Axioma",
    etiqueta: "01 · COMPRENSIÓN REAL",
    descripcion: "ANTES DE ESCRIBIR CÓDIGO, ENTENDEMOS EL PROBLEMA DE RAÍZ",
    detalle:
      "Mapeamos tus procesos reales, entrevistamos a quienes operan día a día y distinguimos lo esencial del ruido.",
  },
  {
    id: "orden",
    titulo: "Estructura",
    etiqueta: "02 · ARQUITECTURA LIMPIA",
    descripcion: "CADA DATO, FLUJO Y PERMISO TIENE UN LUGAR EXACTO",
    detalle:
      "Diseñamos modelos de datos y reglas de negocio coherentes para que el sistema crezca sin volverse frágil.",
  },
  {
    id: "claridad",
    titulo: "Claridad",
    etiqueta: "03 · INTERFACES SIN FRICCIÓN",
    descripcion: "SOFTWARE INTERNO QUE TU EQUIPO ENTIENDE DESDE EL PRIMER DÍA",
    detalle:
      "Construimos pantallas rápidas, legibles y adaptables a escritorio y móvil, pensadas para el trabajo real.",
  },
  {
    id: "precision",
    titulo: "Precisión",
    etiqueta: "04 · ENTREGAS VERIFICABLES",
    descripcion: "AVANZAMOS POR HITOS CONCRETOS QUE PUEDES PROBAR EN VIVO",
    detalle:
      "Sin cajas negras: validamos cada módulo funcionando con los usuarios finales antes de pasar al siguiente.",
  },
  {
    id: "continuidad",
    titulo: "Continuidad",
    etiqueta: "05 · SOPORTE Y DOCUMENTACIÓN",
    descripcion: "SISTEMAS DOCUMENTADOS Y LISTOS PARA EVOLUCIONAR CONTIGO",
    detalle:
      "Entregamos código mantenible, documentación clara y acompañamiento técnico para dar respaldo a tu operación.",
  },
];

export const capacidades: Capacidad[] = [
  {
    id: "analisis",
    titulo: "Análisis de Sistemas",
    etiquetas: ["Procesos", "Requisitos", "Diagnóstico"],
    entregable: "Especificación + Arquitectura",
    descripcion:
      "Ordenamos procesos dispersos, levantamos requisitos precisos y definimos exactamente qué debe resolver el sistema.",
    especialistas: [1, 2, 6],
  },
  {
    id: "aplicativos",
    titulo: "Aplicativos Web Internos",
    etiquetas: ["A medida", "Operaciones", "Multiusuario"],
    entregable: "Plataforma en producción",
    descripcion:
      "Herramientas de gestión para solicitudes, inventarios, aprobaciones y seguimiento operativo entre áreas.",
    especialistas: [2, 3, 4],
  },
  {
    id: "portales",
    titulo: "Portales & Paneles",
    etiquetas: ["Reportes", "Trazabilidad", "Roles"],
    entregable: "Dashboard + Control de acceso",
    descripcion:
      "Interfaces ejecutivas y operativas con indicadores en tiempo real, auditoría y permisos diferenciados.",
    especialistas: [3, 5],
  },
  {
    id: "integraciones",
    titulo: "Integraciones & APIs",
    etiquetas: ["Conexión", "Automatización", "Datos"],
    entregable: "Servicios + Documentación",
    descripcion:
      "Conectamos tus herramientas actuales para eliminar doble digitación, hojas sueltas y errores manuales.",
    especialistas: [2, 4, 6],
  },
  {
    id: "modernizacion",
    titulo: "Modernización Web",
    etiquetas: ["Rendimiento", "Migración", "UX"],
    entregable: "Rediseño + Optimización",
    descripcion:
      "Transformamos sistemas heredados o flujos en hojas de cálculo en aplicativos web rápidos y sostenibles.",
    especialistas: [1, 3, 5, 6],
  },
];

export const etapas: Etapa[] = [
  {
    numero: "01",
    nombre: "Entender",
    subtitulo: "Diagnóstico operativo y levantamiento",
    descripcion:
      "Conversamos sobre el problema real, observamos a las personas que lo enfrentan cada día y definimos qué resultado concreto necesita la empresa.",
    entregables: ["Mapa de procesos", "Objetivos medibles", "Alcance inicial"],
    imagen: "/origen.webp",
    tema: "profundo",
  },
  {
    numero: "02",
    nombre: "Diseñar",
    subtitulo: "Arquitectura de información y prototipo",
    descripcion:
      "Convertimos los requisitos en estructura de datos, flujos de pantalla y una propuesta visual revisable antes de invertir tiempo en programación.",
    entregables: ["Modelo de datos", "Flujos interactivos", "Plan por hitos"],
    imagen: "/proceso.webp",
    tema: "bosque",
  },
  {
    numero: "03",
    nombre: "Construir",
    subtitulo: "Desarrollo iterativo y validación continua",
    descripcion:
      "Programamos por etapas cortas y revisamos módulos reales funcionando con tu equipo para corregir detalles a tiempo.",
    entregables: ["Entregas parciales", "Pruebas con usuarios", "Control de calidad"],
    imagen: "/arquitectura.webp",
    tema: "vegetal",
  },
  {
    numero: "04",
    nombre: "Entregar",
    subtitulo: "Despliegue, capacitación y continuidad",
    descripcion:
      "Verificamos todo lo acordado en producción, capacitamos al equipo y dejamos documentación clara para garantizar continuidad.",
    entregables: ["Puesta en marcha", "Manual operativo", "Soporte acordado"],
    imagen: "/equipo.webp",
    tema: "verde",
  },
];

export const integrantes: Integrante[] = [
  {
    id: 1,
    iniciales: "A1",
    nombre: "Integrante 01",
    rol: "Análisis de Sistemas",
    especialidad: "Levantamiento de procesos · Reglas de negocio",
    enfoque: "Traduce operaciones complejas en requisitos claros y verificables.",
  },
  {
    id: 2,
    iniciales: "A2",
    nombre: "Integrante 02",
    rol: "Arquitectura de Software",
    especialidad: "Modelado de datos · APIs · Seguridad",
    enfoque: "Diseña bases sólidas para que el aplicativo escale sin fricción.",
  },
  {
    id: 3,
    iniciales: "A3",
    nombre: "Integrante 03",
    rol: "Ingeniería Frontend",
    especialidad: "Interfaces web · Accesibilidad · Rendimiento",
    enfoque: "Convierte flujos operativos en pantallas ágiles para escritorio y móvil.",
  },
  {
    id: 4,
    iniciales: "A4",
    nombre: "Integrante 04",
    rol: "Ingeniería Backend",
    especialidad: "Servicios web · Integraciones · Bases de datos",
    enfoque: "Construye lógica confiable, trazable y rápida para operaciones críticas.",
  },
  {
    id: 5,
    iniciales: "A5",
    nombre: "Integrante 05",
    rol: "Diseño de Producto & UX",
    especialidad: "Prototipado · Sistemas de diseño · Usabilidad",
    enfoque: "Asegura que cada pantalla reduzca pasos y errores para el usuario final.",
  },
  {
    id: 6,
    iniciales: "A6",
    nombre: "Integrante 06",
    rol: "Calidad & Continuidad",
    especialidad: "Pruebas funcionales · Documentación · Despliegue",
    enfoque: "Valida cada entrega contra lo acordado y respalda la puesta en producción.",
  },
];

export const preguntasFrecuentes: PreguntaFrecuente[] = [
  {
    pregunta: "¿Qué tipo de proyectos desarrolla AXIORD?",
    respuesta:
      "Nos especializamos en análisis de sistemas y desarrollo de aplicativos web a medida: gestión de solicitudes, inventarios, paneles operativos, portales internos e integraciones entre áreas.",
  },
  {
    pregunta: "¿Trabajan solo en Cañete o también con empresas de otras ciudades?",
    respuesta:
      "Nuestro equipo base está en Cañete, Perú, y trabajamos tanto de forma presencial en la zona como en modalidad remota con organizaciones de todo el país.",
  },
  {
    pregunta: "¿Qué pasa si todavía no tenemos definidos los requisitos técnicos?",
    respuesta:
      "Precisamente ahí empieza nuestro valor. Los seis fundadores somos analistas de sistemas: iniciamos con una etapa de diagnóstico para ordenar el proceso y definir el alcance contigo.",
  },
  {
    pregunta: "¿Cómo podemos ver avances durante el desarrollo?",
    respuesta:
      "Trabajamos por etapas verificables. Al cierre de cada hito te mostramos un entorno funcional en el navegador para que tu equipo pruebe y valide antes de continuar.",
  },
  {
    pregunta: "¿Qué ocurre después de entregar el aplicativo?",
    respuesta:
      "Entregamos el sistema desplegado, documentado y con capacitación para tu equipo. También ofrecemos planes de mantenimiento y evolución según las necesidades de tu operación.",
  },
];
