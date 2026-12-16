import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import * as Dialog from "@radix-ui/react-dialog";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { needsAnswer, onConsentChange, readChoice, saveChoices, type Purpose } from "@/lib/consent";

export const OPEN_COOKIE_SETTINGS_EVENT = "esmeralda:open-cookie-settings";
const PURPOSES: Purpose[] = ["analytics", "advertising"];

function browserPrivacySignal(): boolean {
  return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

export default function CookieConsent() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const manualOpen = useRef(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const policyOpen = pathname === "/privacidad";
  const privacySignal = browserPrivacySignal();

  const syncChoices = () => {
    setAnalytics(readChoice("analytics") === "granted");
    setAdvertising(readChoice("advertising") === "granted");
  };

  useEffect(() => {
    let active = true;
    const update = async () => {
      const needed = await needsAnswer(PURPOSES);
      if (!active) return;
      syncChoices();
      if (needed) {
        setSettings(false);
        setOpen(true);
      } else if (!manualOpen.current) {
        setOpen(false);
      }
    };
    void update();
    const unsubscribe = onConsentChange(() => {
      manualOpen.current = false;
      void update();
    });
    return () => {
      active = false;
      unsubscribe();
    };
  }, [pathname]);

  useEffect(() => {
    const openSettings = () => {
      manualOpen.current = true;
      syncChoices();
      setSettings(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, openSettings);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, openSettings);
  }, []);

  useEffect(() => {
    const root = document.getElementById("root");
    const previousOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingBottom;
    const wasInert = root?.hasAttribute("inert") ?? false;
    if (open && !policyOpen) {
      root?.setAttribute("inert", "");
      document.body.style.overflow = "hidden";
    }
    if (open && policyOpen && panelRef.current) {
      const panel = panelRef.current;
      const pad = () => { document.body.style.paddingBottom = `${panel.getBoundingClientRect().height}px`; };
      pad();
      const observer = new ResizeObserver(pad);
      observer.observe(panel);
      return () => {
        observer.disconnect();
        document.body.style.overflow = previousOverflow;
        document.body.style.paddingBottom = previousPadding;
        if (!wasInert) root?.removeAttribute("inert");
      };
    }
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingBottom = previousPadding;
      if (!wasInert) root?.removeAttribute("inert");
    };
  }, [open, policyOpen, settings]);

  const save = (analyticsChoice: boolean, advertisingChoice: boolean) => {
    saveChoices({
      analytics: analyticsChoice ? "granted" : "denied",
      advertising: advertisingChoice ? "granted" : "denied",
    });
    manualOpen.current = false;
    setSettings(false);
    setOpen(false);
  };

  return (
    <Dialog.Root open={open} modal={!policyOpen} onOpenChange={(next) => { if (next) setOpen(true); }}>
      <Dialog.Portal>
        {open && !policyOpen && <Dialog.Overlay className="fixed inset-0 z-[110] bg-section-dark/80" />}
        {open && (
          <Dialog.Content
            ref={panelRef}
            onEscapeKeyDown={(event) => event.preventDefault()}
            onPointerDownOutside={(event) => event.preventDefault()}
            className={policyOpen
              ? "fixed inset-x-0 bottom-0 z-[120] max-h-[75vh] overflow-y-auto border-t border-border bg-background p-5 text-foreground shadow-2xl"
              : "fixed left-1/2 top-1/2 z-[120] w-[min(34rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-lg border border-border bg-background p-6 text-foreground shadow-2xl"}
          >
            {!settings ? (
              <div className="space-y-5">
                <Dialog.Title className="font-display text-2xl">Tu privacidad</Dialog.Title>
                <Dialog.Description className="font-body text-sm leading-relaxed text-muted-foreground">
                  Contamos visitas sin identificarte. Si aceptás, también medimos clics y otras acciones, y usamos cookies publicitarias para medir y optimizar nuestras campañas. Esto nos ayuda a mejorar el sitio y medir nuestra publicidad.
                </Dialog.Description>
                <Link to="/privacidad" className="inline-block font-body text-sm text-primary underline underline-offset-4">
                  Leer la política de privacidad
                </Link>
                <div className="flex flex-col-reverse gap-3 sm:flex-row">
                  <Button variant="outline" className="min-h-11 flex-1" onClick={() => save(false, false)}>Rechazar todo</Button>
                  <Button variant="outline" className="min-h-11 flex-1" onClick={() => save(true, true)}>Aceptar todo</Button>
                </div>
                <Button variant="ghost" className="min-h-11 w-full" onClick={() => setSettings(true)}>Configuración de cookies</Button>
              </div>
            ) : (
              <div className="space-y-5">
                <Dialog.Title className="font-display text-2xl">Configuración de cookies</Dialog.Title>
                <Dialog.Description className="font-body text-sm text-muted-foreground">
                  Elegí qué mediciones permitís. Rechazar la publicidad no impide reservar ni contactarnos.
                </Dialog.Description>
                {privacySignal && (
                  <p className="rounded-md bg-muted p-3 font-body text-sm text-muted-foreground">
                    Tu navegador envía una señal de privacidad global, por lo que las opciones de medición están desactivadas.
                  </p>
                )}
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
                    <div><p className="font-body text-sm font-semibold">Necesarias</p><p className="font-body text-xs text-muted-foreground">Siempre activas para que el sitio funcione.</p></div>
                    <span className="font-body text-xs text-muted-foreground">Activas</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <div><p id="analytics-label" className="font-body text-sm font-semibold">Analítica, proporcionada por Lovable</p><p className="font-body text-xs text-muted-foreground">Mide visitas, clics y acciones para mejorar el sitio.</p></div>
                    <Switch aria-labelledby="analytics-label" checked={analytics && !privacySignal} disabled={privacySignal} onCheckedChange={setAnalytics} />
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <div><p id="advertising-label" className="font-body text-sm font-semibold">Publicidad, proporcionada por Google y Meta</p><p className="font-body text-xs text-muted-foreground">Mide conversiones y ayuda a optimizar las campañas.</p></div>
                    <Switch aria-labelledby="advertising-label" checked={advertising && !privacySignal} disabled={privacySignal} onCheckedChange={setAdvertising} />
                  </div>
                </div>
                <Button className="min-h-11 w-full" disabled={privacySignal} onClick={() => save(analytics, advertising)}>Guardar preferencias</Button>
                <Link to="/privacidad" className="inline-block font-body text-sm text-primary underline underline-offset-4">Política de privacidad</Link>
              </div>
            )}
          </Dialog.Content>
        )}
      </Dialog.Portal>
    </Dialog.Root>
  );
}
