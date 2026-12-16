import { motion } from "framer-motion";
import { ChevronDown, KeyRound, Clock, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { HolidayGreeting } from "@/components/holiday/HolidayGarland";
import { isMotionStopped } from "@/lib/accessibility";

// Background slideshow images (first one is the LCP image).
const SLIDES = [
  "/images/hero.webp",
  "/images/gallery1.webp",
  "/images/gallery5.webp",
  "/images/gallery4.webp",
  "/images/gallery3.webp",
  "/images/gallery6.webp",
  "/images/gallery2.webp",
];

const HeroSection = () => {
  const [slide, setSlide] = useState(0);
  const [loaded, setLoaded] = useState(1);

  useEffect(() => {
    const id = setInterval(() => {
      if (isMotionStopped() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      setSlide((s) => (s + 1) % SLIDES.length);
      setLoaded((n) => Math.min(SLIDES.length, n + 1));
    }, 6000);
    // Preload the next images after first paint
    const t = setTimeout(() => setLoaded(2), 2000);
    return () => { clearInterval(id); clearTimeout(t); };
  }, []);

  const scrollToBooking = () => {
    // The booking bar is fixed at the bottom; scroll to top to keep focus on it.
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden">
      {SLIDES.map((src, i) =>
        i === 0 || i <= loaded ? (
          <img
            key={src}
            src={src}
            srcSet={i === 0 ? "/images/hero-mobile.webp 800w, /images/hero.webp 1800w" : undefined}
            sizes={i === 0 ? "(max-width: 768px) 100vw, 1800px" : undefined}
            alt=""
            aria-hidden="true"
            {...(i === 0 ? { fetchpriority: "high" } : { loading: "lazy" as const })}
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-[1800ms] ease-in-out"
            style={{
              opacity: i === slide ? 1 : 0,
              animation: i === slide ? "hero-kenburns 8s ease-out forwards" : undefined,
            }}
          />
        ) : null
      )}
      <div
        className="absolute inset-0"
        style={{ background: "var(--hero-overlay)" }}
      />
      {/* Extra bottom vignette to ensure legibility on tall screens */}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />

      <div className="relative z-10 h-full flex items-center px-6 pt-28 pb-32">
        <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-2xl text-center lg:text-left"
          >
            <HolidayGreeting className="mb-5" />
            <div className="w-20 h-[2px] bg-primary mb-6 mx-auto lg:mx-0" />

            <p className="text-xs md:text-sm tracking-[0.3em] uppercase text-primary font-body font-semibold mb-4">
              El apart inteligente de Marcos Juárez
            </p>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-semibold text-white leading-tight mb-5 [text-shadow:0_2px_18px_rgba(0,0,0,0.55)]">
              Llegá <span className="italic font-light">cuando</span> quieras.
              <span className="block mt-3 text-lg md:text-2xl lg:text-3xl font-body font-light text-white/90 tracking-wide">
                Apart en Marcos Juárez · Departamentos temporarios por día
              </span>

            </h1>

            <p className="text-base md:text-xl font-body font-light text-white/95 leading-relaxed mb-7 max-w-xl mx-auto lg:mx-0 [text-shadow:0_1px_10px_rgba(0,0,0,0.5)]">
              Alojamiento en Marcos Juárez con check-in electrónico 24 h, cochera y factura A/B. Sin recepción: reservá directo y pagá menos que en Booking o Airbnb.
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start mb-8">
              <Badge icon={Clock} text="24 horas" />
              <Badge icon={KeyRound} text="Acceso electrónico" />
              <Badge icon={MapPin} text="A min. de Au Ruta9" />
            </div>

            {/* CTA hint pointing to the floating booking bar */}
            <div className="flex justify-center lg:justify-start">
              <button
                onClick={scrollToBooking}
                className="group inline-flex items-center gap-2 text-white/95 hover:text-white font-body text-sm tracking-wide [text-shadow:0_1px_10px_rgba(0,0,0,0.5)] transition-all"
              >
                <span className="animate-bounce">↓</span>
                Consultá disponibilidad en la barra inferior
              </button>
            </div>
          </motion.div>

          {/* Right - Rating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="shrink-0 hidden md:block"
          >
            <img
              src="/images/cuadro.webp"
              alt="Mejor Puntuado - Booking, Airbnb, Agoda, Google"
              className="w-48 lg:w-60 drop-shadow-2xl"
            />
          </motion.div>
        </div>

        <motion.a
          href="#reservar-directo"
          aria-label="Bajar a la siguiente sección"
          className="absolute bottom-28 left-1/2 -translate-x-1/2 text-section-dark-foreground/60 hover:text-section-dark-foreground transition-colors hidden md:block"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown size={32} />
        </motion.a>
      </div>
    </section>
  );
};

const Badge = ({ icon: Icon, text }: { icon: typeof Clock; text: string }) => (
  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-section-dark-foreground/10 backdrop-blur-md border border-section-dark-foreground/20 text-xs font-body font-medium text-section-dark-foreground">
    <Icon size={13} className="text-primary" />
    {text}
  </span>
);

export default HeroSection;
