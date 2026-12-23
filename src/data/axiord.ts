export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface Servicio {
  numero: string;
  id: "web" | "movil" | "analisis" | "integraciones";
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
    "Desarrollo de software, aplicativos web y móviles a medida para empresas en Cañete y Lima Sur. Analizamos cómo opera tu negocio para crear sistemas claros y escalables.",
  ubicacion: "Cañete, Perú",
  correo: "contacto@axiord.website",
  whatsapp: {
    numero: "51913365766",
    display: "+51 913 365 766",
    mensaje: "Hola quisiera agendar una reunión para conocer más sobre AXIORD y sus servicios.",
  },
  horario: { inicio: 12, fin: 18, dias: "Lun–Vie" },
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
  { id: 7, nombre: "Carlos", slug: "carlos", iniciales: "C", rol: "Análisis y desarrollo de software" },
];

export const servicios: Servicio[] = [
  {
    numero: "01",
    id: "web",
    titulo: "Aplicativos Web",
    resumen: "Plataformas, tiendas online y sistemas de gestión desde el navegador.",
    descripcion:
      "Desarrollamos sistemas web a medida para ventas, inventarios, pedidos o administración interna. Funcionan rápido en computadora o celular con usuarios, roles y reportes.",
    entregables: ["Plataforma web responsive", "Roles y permisos", "Panel de control"],
    idealPara: "Negocios que necesitan ordenar su operación o vender en línea con un sistema propio.",
  },
  {
    numero: "02",
    id: "movil",
    titulo: "Aplicativos Móviles",
    resumen: "Apps Android e iOS para clientes, pedidos o equipos en campo.",
    descripcion:
      "Construimos aplicaciones móviles intuitivas conectadas en tiempo real con tu sistema web: ideales para clientes que compran, repartidores o personal que registra datos fuera de oficina.",
    entregables: ["App Android / iOS", "Notificaciones en tiempo real", "Publicación en tiendas"],
    idealPara: "Empresas que quieren llegar directo al celular de sus clientes o agilizar trabajo en campo.",
  },
  {
    numero: "03",
    id: "analisis",
    titulo: "Análisis y Diseño UI/UX",
    resumen: "Entender el proceso y prototipar las pantallas antes de programar.",
    descripcion:
      "Levantamos cómo funciona tu negocio, definimos la arquitectura de datos y diseñamos un prototipo navegable para que veas y apruebes cómo se verá el sistema antes de construirlo.",
    entregables: ["Mapa de procesos", "Prototipo UI/UX", "Modelo de datos"],
    idealPara: "Proyectos que parten de cero o procesos que hoy viven en hojas de cálculo y chats.",
  },
  {
    numero: "04",
    id: "integraciones",
    titulo: "Integraciones y Soporte",
    resumen: "Conectar pagos, APIs y mantener el sistema estable en producción.",
    descripcion:
      "Integramos pasarelas de pago, mensajería o herramientas externas para evitar trabajo duplicado, además de encargarnos del despliegue en la nube y el soporte continuo.",
    entregables: ["Pasarelas y APIs", "Despliegue en la nube", "Mantenimiento continuo"],
    idealPara: "Equipos que necesitan conectar sus herramientas y operar sin caídas.",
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
