import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import HolidayGarland, { HolidayBow, isHolidaySeason } from "@/components/holiday/HolidayGarland";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Inicio", href: "/#hero" },
    { label: "Departamentos", href: "/#departamentos" },
    { label: "Servicios", href: "/#servicios" },
    { label: "Guía MJ", href: "/guias" },
    { label: "Galería", href: "/#galeria" },
    { label: "Blog", href: "/blog" },
  ];

  return (
    <nav
      aria-label="Navegación principal"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-section-dark/95 backdrop-blur-md shadow-lg py-3"
          : isHolidaySeason() ? "bg-transparent pt-14 pb-4" : "bg-transparent py-5"
      }`}
    >
      <HolidayGarland className={`absolute top-0 left-0 transition-opacity duration-500 ${scrolled ? "opacity-0" : "opacity-90"}`} />
      <div className="container mx-auto flex items-center justify-between px-6">
        <a href="/#hero" className="relative flex items-center gap-3">
          <HolidayBow className="absolute -top-3 -left-3 w-6 h-5" />
          <img src="/images/esmeralda-logo-new.png" alt="Esmeralda Apart" className="h-10 w-auto" style={{ filter: 'brightness(0) invert(1)' }} />
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-body font-medium tracking-widest uppercase text-section-dark-foreground/80 hover:text-primary transition-colors duration-300"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-section-dark-foreground"
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-section-dark/95 backdrop-blur-md overflow-hidden"
          >
            <div className="flex flex-col items-center gap-6 py-8">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-body font-medium tracking-widest uppercase text-section-dark-foreground/80 hover:text-primary transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
