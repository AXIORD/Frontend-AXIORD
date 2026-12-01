export const secciones = [
  { id: "inicio", nombre: "Inicio" },
  { id: "nosotros", nombre: "Nosotros" },
  { id: "proyectos", nombre: "Proyectos" },
  { id: "equipo", nombre: "Equipo" },
];

export const contacto: { general: string | null } = { general: null };

export const fundadores: { nombre: string; rol: string; correo?: string }[] = [];

export const proyectos: { nombre: string; descripcion: string }[] = [];

export const servicios = [
  { nombre: "Análisis de sistemas", descripcion: "Entender los procesos, ordenar los requisitos y definir qué debe resolver el sistema." },
  { nombre: "Desarrollo de aplicativos web", descripcion: "Diseñamos y desarrollamos aplicativos web a partir de los requisitos de cada proyecto." },
];

export const etapas = [
  { nombre: "Entender", descripcion: "Conversamos sobre el problema, las personas que lo enfrentan y el resultado esperado." },
  { nombre: "Diseñar", descripcion: "Delimitamos el alcance y convertimos los requisitos en una propuesta que se pueda revisar." },
  { nombre: "Construir", descripcion: "Desarrollamos por etapas y revisamos lo que funciona con las personas que usarán la solución." },
  { nombre: "Entregar", descripcion: "Verificamos lo acordado y documentamos lo necesario para dar continuidad al sistema." },
];

export function rutaSeccion(id: string) {
  return id === "inicio" ? "/" : `/${id}/`;
}
