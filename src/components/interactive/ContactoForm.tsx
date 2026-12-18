import { useState, type SyntheticEvent } from "react";

interface ContactoFormProps {
  correo: string;
}

const TIPOS = [
  "Análisis de Sistemas",
  "Aplicativo Web",
  "Portal / Panel",
  "Integración",
] as const;

export function ContactoForm({ correo }: ContactoFormProps) {
  const [tipo, setTipo] = useState<string>(TIPOS[0]);
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[AXIORD] ${tipo} — ${empresa || nombre}`);
    const body = encodeURIComponent(
      `Nombre: ${nombre}\nCorreo: ${email}\nEmpresa: ${empresa || "No especificada"}\nTipo: ${tipo}\n\nDetalle:\n${mensaje}`
    );
    window.location.href = `mailto:${correo}?subject=${subject}&body=${body}`;
    setEnviado(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-grafito mb-3">
          Tipo de proyecto
        </p>
        <div className="flex flex-wrap gap-2">
          {TIPOS.map((item) => {
            const activo = tipo === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={activo}
                onClick={() => setTipo(item)}
                className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                  activo
                    ? "bg-tinta text-blanco border-tinta"
                    : "bg-blanco text-tinta border-borde hover:border-tinta"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <label className="block space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-grafito">Nombre *</span>
          <input
            type="text"
            required
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Tu nombre"
            className="w-full py-3 bg-transparent border-b border-borde text-tinta text-sm focus:border-azul outline-none transition-colors"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-grafito">Correo *</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nombre@empresa.pe"
            className="w-full py-3 bg-transparent border-b border-borde text-tinta text-sm focus:border-azul outline-none transition-colors"
          />
        </label>
      </div>

      <label className="block space-y-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-grafito">Empresa</span>
        <input
          type="text"
          value={empresa}
          onChange={(e) => setEmpresa(e.target.value)}
          placeholder="Nombre de tu empresa (opcional)"
          className="w-full py-3 bg-transparent border-b border-borde text-blanco text-sm focus:border-azul outline-none transition-colors"
        />
      </label>

      <label className="block space-y-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-grafito">Cuéntanos el proyecto *</span>
        <textarea
          required
          rows={4}
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          placeholder="Qué proceso quieren ordenar o qué aplicativo necesitan..."
          className="w-full py-3 bg-transparent border-b border-borde text-tinta text-sm focus:border-azul outline-none transition-colors resize-y"
        />
      </label>

      <div className="pt-2">
        <button
          type="submit"
          data-magnetic
          className="px-8 h-12 rounded-full bg-tinta text-blanco text-sm font-bold hover:bg-azul transition-colors cursor-pointer"
        >
          Enviar consulta →
        </button>
      </div>

      {enviado && (
        <p role="status" className="text-sm text-azul font-medium">
          Se abrió tu cliente de correo con los datos listos. También puedes escribirnos a {correo}.
        </p>
      )}
    </form>
  );
}
