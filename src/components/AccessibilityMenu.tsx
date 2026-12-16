import { useEffect, useState } from "react";
import { Accessibility, ALargeSmall, AudioLines, BookOpenText, Contrast, Eye, Heading, ImageOff, Link2, Pause, RotateCcw, X, type LucideIcon } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { DEFAULT_A11Y_PREFS, applyA11yPrefs, collectReadableText, hasActiveA11yPrefs, loadA11yPrefs, saveA11yPrefs, type A11yPrefs } from "@/lib/accessibility";
import { OPEN_COOKIE_SETTINGS_EVENT } from "@/components/CookieConsent";

function Option({ label, icon: Icon, active, onClick, hint }: { label: string; icon: LucideIcon; active: boolean; onClick: () => void; hint?: string }) {
  return <Button variant={active ? "default" : "outline"} aria-pressed={active} onClick={onClick} className="h-auto min-h-24 flex-col whitespace-normal px-2 py-3 text-center leading-tight [&_svg]:size-6">
    <Icon aria-hidden="true" /><span>{label}</span>{hint && <span className="text-xs">{hint}</span>}
  </Button>;
}

export default function AccessibilityMenu() {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<A11yPrefs>(loadA11yPrefs);
  const [speaking, setSpeaking] = useState(false);
  const [canSpeak, setCanSpeak] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setCanSpeak("speechSynthesis" in window && "SpeechSynthesisUtterance" in window);
    return () => { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); };
  }, [pathname]);

  useEffect(() => {
    setSpeaking(false);
    setOpen(false);
  }, [pathname]);

  useEffect(() => { applyA11yPrefs(prefs); saveA11yPrefs(prefs); }, [prefs]);

  // Measure the vendor bar without changing its markup or shadow DOM.
  useEffect(() => {
    let resize: ResizeObserver | undefined;
    let bar: HTMLElement | null = null;
    const update = () => {
      document.documentElement.style.setProperty("--a11y-booking-height", `${bar?.getBoundingClientRect().height ?? 0}px`);
    };
    const locate = () => {
      const next = document.querySelector("hotel-booking")?.closest<HTMLElement>(".fixed");
      if (next === bar) return;
      resize?.disconnect();
      bar = next ?? null;
      resize = new ResizeObserver(update);
      if (bar) resize.observe(bar);
      update();
    };
    locate();
    const mutation = new MutationObserver(locate);
    mutation.observe(document.getElementById("root") ?? document.body, { childList: true, subtree: true });
    return () => { mutation.disconnect(); resize?.disconnect(); };
  }, []);

  const toggle = (key: "dyslexia" | "colorBlind" | "links" | "headings" | "hideImages" | "noMotion") => setPrefs(p => ({ ...p, [key]: !p[key] }));
  const stopReading = () => { if (canSpeak) window.speechSynthesis.cancel(); setSpeaking(false); };
  const readPage = () => {
    if (speaking) { stopReading(); return; }
    const chunks = collectReadableText(document.querySelector<HTMLElement>("main") ?? document.body);
    if (!chunks.length) return;
    const synth = window.speechSynthesis;
    synth.cancel();
    const voice = synth.getVoices().find(v => v.lang.toLowerCase().startsWith("es"));
    chunks.forEach((chunk, index) => {
      const utterance = new SpeechSynthesisUtterance(chunk);
      utterance.lang = voice?.lang ?? "es-AR";
      if (voice) utterance.voice = voice;
      if (index === chunks.length - 1) utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);
      synth.speak(utterance);
    });
    setSpeaking(true);
  };

  return <div data-a11y-ui>
    <div className="a11y-color-overlay" aria-hidden="true" />
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button size="icon" title="Accesibilidad" aria-label="Abrir menú de accesibilidad" className="a11y-launcher fixed left-4 z-[70] size-12 rounded-full border-2 border-gold bg-section-dark text-section-dark-foreground shadow-lg hover:bg-primary [&_svg]:size-6">
          <Accessibility aria-hidden="true" />
          {hasActiveA11yPrefs(prefs) && <span aria-hidden="true" className="absolute -right-1 -top-1 size-3 rounded-full border-2 border-background bg-gold" />}
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-section-dark/70" />
        <Dialog.Content data-a11y-ui className="fixed inset-y-0 left-0 z-[90] flex w-[min(24rem,94vw)] flex-col border-r border-border bg-background text-foreground shadow-2xl">
          <div className="flex items-center justify-between gap-3 bg-section-dark px-4 py-4 text-section-dark-foreground">
            <Dialog.Title className="font-display text-xl">Accesibilidad</Dialog.Title>
            <Dialog.Close asChild><Button variant="ghost" size="icon" aria-label="Cerrar menú de accesibilidad" className="size-11 shrink-0"><X aria-hidden="true" /></Button></Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">Preferencias de lectura y navegación</Dialog.Description>
          <div className="min-h-0 flex-1 overflow-y-auto p-4">
            <h3 className="mb-3 font-body text-sm font-semibold">Perfiles de accesibilidad</h3>
            <div className="grid grid-cols-2 gap-3">
              <Option label="Daltonismo" icon={Eye} active={prefs.colorBlind} onClick={() => toggle("colorBlind")} />
              <Option label="Dislexia" icon={BookOpenText} active={prefs.dyslexia} onClick={() => toggle("dyslexia")} />
            </div>
            <h3 className="mb-3 mt-6 font-body text-sm font-semibold">Herramientas</h3>
            <div className="grid grid-cols-2 gap-3">
              {canSpeak && <Option label={speaking ? "Detener lectura" : "Leer página"} icon={AudioLines} active={speaking} onClick={readPage} />}
              <Option label="Contraste +" icon={Contrast} active={prefs.contrast > 0} hint={prefs.contrast === 1 ? "Alto" : prefs.contrast === 2 ? "Blanco y negro" : undefined} onClick={() => setPrefs(p => ({ ...p, contrast: ((p.contrast + 1) % 3) as A11yPrefs["contrast"] }))} />
              <Option label="Agrandar texto" icon={ALargeSmall} active={prefs.textSize > 0} hint={prefs.textSize ? `+${prefs.textSize * 10}%` : undefined} onClick={() => setPrefs(p => ({ ...p, textSize: ((p.textSize + 1) % 4) as A11yPrefs["textSize"] }))} />
              <Option label="Resaltar enlaces" icon={Link2} active={prefs.links} onClick={() => toggle("links")} />
              <Option label="Resaltar encabezados" icon={Heading} active={prefs.headings} onClick={() => toggle("headings")} />
              <Option label="Ocultar imágenes" icon={ImageOff} active={prefs.hideImages} onClick={() => toggle("hideImages")} />
              <Option label="Detener animaciones" icon={Pause} active={prefs.noMotion} onClick={() => toggle("noMotion")} />
            </div>
          </div>
          <div className="border-t border-border p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <Button className="min-h-11 w-full" onClick={() => { stopReading(); setPrefs({ ...DEFAULT_A11Y_PREFS }); }}><RotateCcw aria-hidden="true" />Restablecer</Button>
            <Button variant="ghost" className="min-h-11 w-full" onClick={() => { setOpen(false); window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT)); }}>Configuración de cookies</Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  </div>;
}