import { useEffect, useRef, useState, type SyntheticEvent } from "react";
import { AlertCircle, Check, Loader2, LogOut, RotateCcw, Send } from "lucide-react";

interface ContactoFormProps {
  correo: string;
}

interface GoogleUser {
  name: string;
  email: string;
  picture?: string;
}

interface GoogleAccountsId {
  initialize: (config: {
    client_id: string;
    callback: (response: { credential: string }) => void;
  }) => void;
  renderButton: (
    parent: HTMLElement,
    options: Record<string, string | number>
  ) => void;
}

declare global {
  interface Window {
    google?: {
      accounts?: {
        id?: GoogleAccountsId;
      };
    };
  }
}

const TIPOS = [
  "Aplicativo Web",
  "Aplicativo Móvil",
  "Diseño UI/UX",
  "Integraciones",
] as const;

function decodeGoogleJwt(token: string): GoogleUser | null {
  try {
    const base64 = token.split(".")[1]?.replace(/-/g, "+").replace(/_/g, "/");
    if (!base64) return null;
    const json = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => `%${`00${c.charCodeAt(0).toString(16)}`.slice(-2)}`)
        .join("")
    );
    const data = JSON.parse(json) as { name?: string; email?: string; picture?: string };
    if (!data.email) return null;
    return {
      name: data.name ?? data.email.split("@")[0] ?? "Usuario",
      email: data.email,
      picture: data.picture,
    };
  } catch {
    return null;
  }
}

export function ContactoForm({ correo }: ContactoFormProps) {
  const clientId = import.meta.env.PUBLIC_GOOGLE_CLIENT_ID as string | undefined;
  const emailjsServiceId = import.meta.env.PUBLIC_EMAILJS_SERVICE_ID as string | undefined;
  const emailjsTemplateId = import.meta.env.PUBLIC_EMAILJS_TEMPLATE_ID as string | undefined;
  const emailjsPublicKey = import.meta.env.PUBLIC_EMAILJS_PUBLIC_KEY as string | undefined;
  const googleBtnRef = useRef<HTMLDivElement>(null);

  const [googleUser, setGoogleUser] = useState<GoogleUser | null>(null);
  const [tipo, setTipo] = useState<string>(TIPOS[0]);
  const [empresa, setEmpresa] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [faltaClientId, setFaltaClientId] = useState(false);

  useEffect(() => {
    if (!clientId || googleUser) return;

    const initGsi = () => {
      const gsi = window.google?.accounts?.id;
      if (!gsi || !googleBtnRef.current) return;
      gsi.initialize({
        client_id: clientId,
        callback: ({ credential }) => {
          const user = decodeGoogleJwt(credential);
          if (user) {
            setGoogleUser(user);
            setErrorMsg(null);
          }
        },
      });
      googleBtnRef.current.innerHTML = "";
      gsi.renderButton(googleBtnRef.current, {
        theme: "outline",
        size: "large",
        shape: "pill",
        text: "continue_with",
        locale: "es",
        width: 260,
      });
    };

    if (window.google?.accounts?.id) {
      initGsi();
      return;
    }

    const scriptId = "google-gsi-client";
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }
    script.addEventListener("load", initGsi);
    return () => script?.removeEventListener("load", initGsi);
  }, [clientId, googleUser]);

  const cerrarGoogle = () => {
    setGoogleUser(null);
  };

  const enviarCorreo = async () => {
    if (!googleUser || enviando) return;
    if (!emailjsServiceId || !emailjsTemplateId || !emailjsPublicKey) {
      setErrorMsg(
        `Faltan configurar las variables de EmailJS en .env para enviar correos a ${correo}.`
      );
      return;
    }

    setEnviando(true);
    setErrorMsg(null);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 10000);

    try {
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          service_id: emailjsServiceId,
          template_id: emailjsTemplateId,
          user_id: emailjsPublicKey,
          template_params: {
            from_name: googleUser.name,
            from_email: googleUser.email,
            empresa: empresa || "No especificada",
            servicio: tipo,
            message: mensaje,
            reply_to: googleUser.email,
          },
        }),
      });

      if (!res.ok) {
        const errText = await res.text().catch(() => "");
        throw new Error(errText || "Error al enviar");
      }

      setEnviado(true);
      setMensaje("");
    } catch (err) {
      const isTimeout = err instanceof DOMException && err.name === "AbortError";
      setErrorMsg(
        isTimeout
          ? "El servidor tardó demasiado en responder. Por favor, inténtalo de nuevo."
          : `No se pudo enviar el mensaje. Revisa tu conexión o inténtalo otra vez.`
      );
    } finally {
      window.clearTimeout(timeoutId);
      setEnviando(false);
    }
  };

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    void enviarCorreo();
  };

  if (enviado) {
    return (
      <div className="py-8 space-y-6 animate-[axiord-pop_0.45s_cubic-bezier(0.16,1,0.3,1)_both]">
        <style>{`
          @keyframes axiord-pop {
            from { opacity: 0; transform: translateY(12px) scale(0.98); }
            to { opacity: 1; transform: translateY(0) scale(1); }
          }
          @keyframes axiord-check-draw {
            from { stroke-dashoffset: 24; }
            to { stroke-dashoffset: 0; }
          }
        `}</style>
        <div className="relative inline-flex items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-emerald-500/25 animate-ping [animation-iteration-count:1] [animation-duration:0.9s]"
          />
          <span className="relative inline-flex w-13 h-13 rounded-full bg-emerald-600 text-white items-center justify-center shadow-sm">
            <Check
              className="w-6 h-6 [stroke-dasharray:24] animate-[axiord-check-draw_0.45s_0.12s_ease-out_both]"
              strokeWidth={2.5}
            />
          </span>
        </div>
        <div className="space-y-2">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-tinta">
            ¡Mensaje enviado!
          </h2>
          <p className="text-sm sm:text-base text-grafito leading-relaxed max-w-[46ch]">
            Recibimos tu consulta desde{" "}
            <strong className="text-tinta font-semibold">
              {googleUser?.email}
            </strong>
            . Te responderemos pronto a ese mismo correo.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEnviado(false)}
          className="px-6 h-11 rounded-full border border-borde bg-blanco text-xs font-bold text-tinta hover:border-tinta transition-colors cursor-pointer"
        >
          Enviar otra consulta
        </button>
      </div>
    );
  }

  if (!googleUser) {
    return (
      <div className="p-6 sm:p-8 rounded-2xl bg-papel border border-borde space-y-5">
        <div className="space-y-2">
          <h2 className="font-display font-extrabold text-xl sm:text-2xl text-tinta">
            Inicia sesión para escribirnos
          </h2>
          <p className="text-sm text-grafito leading-relaxed max-w-[42ch]">
            Al ingresar con Google tomamos automáticamente tu nombre y correo
            para responderte sin formularios largos.
          </p>
        </div>

        <div className="space-y-3">
          {clientId ? (
            <div
              ref={googleBtnRef}
              className="min-h-[44px] w-fit max-w-full overflow-hidden [&_svg]:w-5 [&_svg]:h-5 [&_svg]:shrink-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setFaltaClientId(true)}
              className="inline-flex items-center gap-3 px-5 h-11 rounded-full border border-borde bg-blanco text-sm font-bold text-tinta hover:border-tinta transition-colors cursor-pointer"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                />
              </svg>
              Continuar con Google
            </button>
          )}

          {faltaClientId && !clientId && (
            <p className="text-xs text-grafito bg-blanco border border-borde rounded-xl px-4 py-2.5">
              Para activar el login real con Google, agrega{" "}
              <code className="font-mono text-tinta">PUBLIC_GOOGLE_CLIENT_ID</code>{" "}
              en tu archivo <code className="font-mono text-tinta">.env</code>.
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-7">
      {/* Cuenta verificada con Google */}
      <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-papel border border-borde">
        <div className="flex items-center gap-3 min-w-0">
          {googleUser.picture ? (
            <img
              src={googleUser.picture}
              alt={googleUser.name}
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover shrink-0"
            />
          ) : (
            <span className="w-10 h-10 rounded-full bg-tinta text-blanco flex items-center justify-center text-sm font-bold shrink-0">
              {googleUser.name[0]?.toUpperCase()}
            </span>
          )}
          <div className="min-w-0">
            <p className="text-sm font-bold text-tinta truncate">
              {googleUser.name}
            </p>
            <p className="text-xs text-grafito truncate">{googleUser.email}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={cerrarGoogle}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-grafito hover:text-tinta transition-colors shrink-0 cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          Cambiar
        </button>
      </div>

      {/* 3. Servicio + Empresa */}
      <div className="space-y-2">
        <span className="block text-xs font-semibold text-tinta">Servicio</span>
        <div className="flex flex-wrap gap-2">
          {TIPOS.map((item) => {
            const activo = tipo === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={activo}
                onClick={() => setTipo(item)}
                className={`px-4 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                  activo
                    ? "bg-tinta text-blanco border-tinta"
                    : "bg-blanco text-tinta/75 border-borde hover:border-tinta hover:text-tinta"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <label className="block space-y-1.5">
        <span className="text-xs font-semibold text-tinta">Empresa o negocio (opcional)</span>
        <input
          type="text"
          value={empresa}
          onChange={(e) => setEmpresa(e.target.value)}
          placeholder="Nombre de tu empresa"
          className="w-full px-4 py-3 rounded-xl bg-papel border border-borde text-tinta text-sm focus:bg-blanco focus:border-tinta outline-none transition-colors"
        />
      </label>

      <label className="block space-y-1.5">
        <span className="text-xs font-semibold text-tinta">Mensaje *</span>
        <textarea
          required
          rows={4}
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          placeholder="Cuéntanos qué necesitas construir..."
          className="w-full px-4 py-3.5 rounded-xl bg-papel border border-borde text-tinta text-sm focus:bg-blanco focus:border-tinta outline-none transition-colors resize-y"
        />
      </label>

      {errorMsg && (
        <div
          role="alert"
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700"
        >
          <div className="flex items-start gap-2.5 text-xs font-medium leading-relaxed">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
          <button
            type="button"
            onClick={() => void enviarCorreo()}
            disabled={enviando}
            className="inline-flex items-center justify-center gap-1.5 px-4 h-9 rounded-full bg-red-600 text-white text-xs font-bold hover:bg-red-700 transition-colors shrink-0 cursor-pointer disabled:opacity-60"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reintentar envío
          </button>
        </div>
      )}

      <div>
        <button
          type="submit"
          disabled={enviando}
          data-magnetic
          className="inline-flex items-center gap-2.5 px-8 h-12 rounded-full bg-tinta text-blanco text-sm font-bold hover:bg-azul transition-colors cursor-pointer disabled:opacity-60"
        >
          {enviando ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Enviando...</span>
            </>
          ) : (
            <>
              <span>Enviar mensaje</span>
              <Send className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
