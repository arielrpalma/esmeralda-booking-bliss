import { ArrowLeft } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { OPEN_COOKIE_SETTINGS_EVENT } from "@/components/CookieConsent";

const sections = [
  {
    title: "Datos necesarios y reservas",
    paragraphs: [
      "Lovable aloja el sitio y utiliza una cookie estrictamente necesaria para su funcionamiento. La reserva se realiza mediante Multiapart, que procesa las fechas, la cantidad de huéspedes y los datos de contacto que la persona ingresa para gestionar su estadía.",
      "Si nos escribís por WhatsApp, la conversación queda sujeta también a las condiciones de ese servicio. Los pagos realizados desde las páginas de cobro se procesan mediante Mercado Pago; Esmeralda Apart no guarda los números completos de las tarjetas.",
    ],
  },
  {
    title: "Analítica y publicidad",
    paragraphs: [
      "Usamos Lovable y Google Analytics para conocer visitas, páginas vistas e interacciones, y mejorar el funcionamiento del sitio. Google y Meta pueden recibir identificadores publicitarios y eventos de conversión para medir y optimizar campañas.",
      "Cuando Multiapart confirma una reserva, informamos únicamente que la reserva fue registrada. No enviamos a Google ni a Meta el nombre, el email, el teléfono del huésped ni el importe de la reserva como si fuera un pago.",
    ],
  },
  {
    title: "Tu elección y cómo cambiarla",
    paragraphs: [
      "En las regiones donde el consentimiento es obligatorio, la analítica y la publicidad permanecen bloqueadas hasta que aceptes. Rechazarlas no impide usar el sitio, reservar ni contactarnos. La señal Global Privacy Control de tu navegador también desactiva estas mediciones.",
      "Podés cambiar tu elección en cualquier momento desde «Configuración de cookies», disponible en el pie de página y en el menú de accesibilidad. Las nuevas elecciones se aplican a los eventos posteriores; no se reenvían los que fueron bloqueados.",
    ],
  },
  {
    title: "Contacto",
    paragraphs: [
      "Para consultar sobre tus datos o ejercer tus derechos de privacidad, podés escribirnos por WhatsApp al +54 9 3472 43-3334. Esmeralda Desarrollos es responsable del tratamiento de los datos recibidos para gestionar consultas y reservas.",
    ],
  },
];

export default function Privacidad() {
  return (
    <main className="min-h-screen bg-background px-6 py-16 text-foreground">
      <Helmet>
        <title>Privacidad y cookies | Esmeralda Apart</title>
        <meta name="description" content="Información sobre analítica, publicidad, reservas y opciones de privacidad de Esmeralda Apart." />
        <link rel="canonical" href="https://esmeraldaapart.com.ar/privacidad" />
      </Helmet>
      <article className="mx-auto max-w-3xl">
        <Link to="/" className="mb-10 inline-flex items-center gap-2 font-body text-sm text-primary hover:underline">
          <ArrowLeft size={16} aria-hidden="true" /> Volver al inicio
        </Link>
        <p className="mb-3 font-body text-xs uppercase tracking-[0.25em] text-primary">Esmeralda Apart</p>
        <h1 className="mb-6 font-display text-4xl font-semibold md:text-5xl">Privacidad y cookies</h1>
        <p className="mb-10 font-body leading-relaxed text-muted-foreground">
          Esta página explica qué información se utiliza cuando visitás el sitio, consultás disponibilidad o reservás, y cómo controlar las mediciones de analítica y publicidad.
        </p>
        <div className="space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-4 font-display text-2xl font-semibold">{section.title}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph} className="mb-3 font-body leading-relaxed text-muted-foreground">{paragraph}</p>)}
            </section>
          ))}
        </div>
        <button
          type="button"
          className="mt-10 rounded-md border border-border px-5 py-3 font-body text-sm font-semibold text-foreground hover:bg-muted"
          onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT))}
        >
          Configuración de cookies
        </button>
        <p className="mt-10 font-body text-xs text-muted-foreground">Última actualización: 16 de diciembre de 2026.</p>
      </article>
    </main>
  );
}
