export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface Servicio {
  numero: string;
  id: "analisis" | "aplicativos" | "paneles" | "integraciones";
  titulo: string;
  resumen: string;
  descripcion: string;
  entregables: string[];
  idealPara: string;
}

export interface EtapaProceso {
  numero: string;
  titulo: string;
  texto: string;
  salida: string;
}

export interface ValorAxiord {
  letra: "A" | "X" | "I" | "O" | "R" | "D";
  nombre: string;
  raiz: "AXI" | "ORD";
  texto: string;
}

export interface Integrante {
  id: number;
  nombre: string;
  slug: string;
  iniciales: string;
  /** Edita este texto cuando definan el rol real de cada integrante. */
  rol: string;
}

export const marca = {
  nombre: "AXIORD",
  formula: "Axioma + Orden",
  descripcion:
    "AXIORD es un equipo de seis personas en Cañete, Perú. Analizamos cómo opera una empresa y construimos aplicativos web a medida para ese flujo de trabajo.",
  ubicacion: "Cañete, Perú",
  correo: "hola@axiord.pe",
  horario: { inicio: 9, fin: 18, dias: "Lun–Vie" },
  axi: {
    origen: "Axioma",
    texto: "Principios fundamentales, lógica, razonamiento y precisión.",
  },
  ord: {
    origen: "Orden",
    texto: "Organización, estructura, planificación y disciplina.",
  },
} as const;

export const navegacion: NavItem[] = [
  { id: "inicio", label: "Inicio", href: "/" },
  { id: "servicios", label: "Servicios", href: "/servicios/" },
  { id: "proyectos", label: "Proyectos", href: "/proyectos/" },
  { id: "nosotros", label: "Nosotros", href: "/nosotros/" },
  { id: "contacto", label: "Contacto", href: "/contacto/" },
];

export const valoresAxiord: ValorAxiord[] = [
  {
    letra: "A",
    nombre: "Arquitectura",
    raiz: "AXI",
    texto:
      "Definimos la estructura antes de construir: datos, permisos y módulos que puedan crecer sin rehacerse.",
  },
  {
    letra: "X",
    nombre: "eXcelencia",
    raiz: "AXI",
    texto:
      "Cuidamos el detalle: código legible, pantallas rápidas y pruebas antes de cada entrega.",
  },
  {
    letra: "I",
    nombre: "Innovación",
    raiz: "AXI",
    texto:
      "Usamos tecnología actual cuando resuelve un problema concreto de la operación.",
  },
  {
    letra: "O",
    nombre: "Organización",
    raiz: "ORD",
    texto:
      "Ordenamos procesos, información y responsables para que el sistema refleje cómo trabaja tu equipo.",
  },
  {
    letra: "R",
    nombre: "Responsabilidad",
    raiz: "ORD",
    texto:
      "Cumplimos los alcances y fechas acordados, y respondemos por lo que entregamos.",
  },
  {
    letra: "D",
    nombre: "Desarrollo",
    raiz: "ORD",
    texto:
      "Construimos por etapas cortas y las mostramos funcionando para corregir a tiempo.",
  },
];

export const integrantes: Integrante[] = [
  { id: 1, nombre: "Snayder", slug: "snayder", iniciales: "S", rol: "Análisis y desarrollo de software" },
  { id: 2, nombre: "Dario", slug: "dario", iniciales: "D", rol: "Análisis y desarrollo de software" },
  { id: 3, nombre: "Samuel", slug: "samuel", iniciales: "S", rol: "Análisis y desarrollo de software" },
  { id: 4, nombre: "Hugo", slug: "hugo", iniciales: "H", rol: "Análisis y desarrollo de software" },
  { id: 5, nombre: "Roberto", slug: "roberto", iniciales: "R", rol: "Análisis y desarrollo de software" },
  { id: 6, nombre: "Jeanpier", slug: "jeanpier", iniciales: "J", rol: "Análisis y desarrollo de software" },
];

export const servicios: Servicio[] = [
  {
    numero: "01",
    id: "analisis",
    titulo: "Análisis de sistemas",
    resumen: "Entender el proceso antes de programarlo.",
    descripcion:
      "Levantamos cómo funciona tu operación: quién hace qué, con qué información y bajo qué reglas. Lo dejamos documentado para decidir qué construir y en qué orden.",
    entregables: ["Mapa de procesos", "Requisitos y reglas de negocio", "Modelo de datos"],
    idealPara: "Procesos que hoy viven en hojas de cálculo, chats y correos.",
  },
  {
    numero: "02",
    id: "aplicativos",
    titulo: "Aplicativos web a medida",
    resumen: "Sistemas para registrar, aprobar y dar seguimiento.",
    descripcion:
      "Desarrollamos aplicaciones multiusuario para solicitudes, inventarios, pedidos o atención a clientes. Se usan desde el navegador, en computadora o celular.",
    entregables: ["Aplicación web responsive", "Usuarios, roles y permisos", "Despliegue y capacitación"],
    idealPara: "Equipos que superaron las hojas de cálculo o un software que no se adapta.",
  },
  {
    numero: "03",
    id: "paneles",
    titulo: "Portales y paneles",
    resumen: "Indicadores y reportes según quién los mira.",
    descripcion:
      "Paneles con cifras actualizadas y acceso distinto por rol: gerencia ve el resumen, cada área ve lo suyo. Los reportes se exportan y los cambios quedan registrados.",
    entregables: ["Panel por rol", "Reportes exportables", "Historial de cambios"],
    idealPara: "Áreas que deciden con datos que hoy se arman a mano cada semana.",
  },
  {
    numero: "04",
    id: "integraciones",
    titulo: "Integraciones y modernización",
    resumen: "Conectar lo que ya usas y renovar lo que quedó atrás.",
    descripcion:
      "Conectamos tus herramientas para que un dato se registre una sola vez, y migramos aplicaciones antiguas a tecnología web actual, sin perder la información existente.",
    entregables: ["APIs y conexiones", "Migración de datos", "Documentación técnica"],
    idealPara: "Empresas con varios sistemas que no se hablan entre sí.",
  },
];

export const etapasProceso: EtapaProceso[] = [
  {
    numero: "01",
    titulo: "Diagnóstico",
    texto:
      "Conversamos con quienes operan el proceso y registramos cómo se hace hoy, con sus excepciones.",
    salida: "Alcance y mapa del proceso",
  },
  {
    numero: "02",
    titulo: "Diseño",
    texto:
      "Definimos el modelo de datos, los roles y las pantallas. Lo revisas en un prototipo antes de que se programe.",
    salida: "Prototipo navegable",
  },
  {
    numero: "03",
    titulo: "Construcción",
    texto:
      "Programamos por etapas cortas. Al cerrar cada una, tu equipo prueba el avance en un entorno de pruebas.",
    salida: "Módulos funcionando",
  },
  {
    numero: "04",
    titulo: "Entrega",
    texto:
      "Publicamos en producción, capacitamos al equipo y entregamos la documentación del sistema.",
    salida: "Sistema y manual",
  },
];
