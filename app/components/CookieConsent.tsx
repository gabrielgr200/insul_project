"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ShieldCheck, SlidersHorizontal } from "lucide-react";
import { useTranslation } from "./LanguageProvider";
import styles from "./CookieConsent.module.css";
import { readConsent, persistConsent, applyAnalyticsChoice } from "../utils/cookieConsent";

const PreferencesContext = createContext<() => void>(() => {});
export const useCookiePreferences = () => useContext(PreferencesContext);

const copy = {
  pt: { title: "Sua privacidade importa", description: "Usamos cookies de análise para entender as visitas e melhorar sua experiência. Você escolhe o que permitir.", accept: "Aceitar todos", reject: "Somente essenciais", customize: "Personalizar", save: "Salvar preferências", necessary: "Essenciais", necessaryText: "Guardam sua escolha de privacidade e preferências de navegação.", always: "Sempre ativos", analytics: "Análise de visitas", analyticsText: "Permite ao Google Analytics medir o uso do site. Desativado até você autorizar.", details: "Como usamos seus dados", detailText: "A escolha fica salva neste navegador por 6 meses e pode ser alterada no rodapé. Recusar não impede navegar. O chat usa o Puter para processar mensagens e anexos quando você utiliza o assistente; essa opção controla somente a análise de visitas.", back: "Voltar" },
  en: { title: "Your privacy matters", description: "We use analytics cookies to understand visits and improve your experience. You choose what to allow.", accept: "Accept all", reject: "Essential only", customize: "Customize", save: "Save preferences", necessary: "Essential", necessaryText: "Remember your privacy choice and browsing preferences.", always: "Always active", analytics: "Visit analytics", analyticsText: "Allows Google Analytics to measure site usage. Off until you agree.", details: "How we use your data", detailText: "Your choice is saved in this browser for 6 months. Change it in the footer at any time. Rejecting does not prevent browsing. When you use the assistant, Puter processes messages and attachments; this setting only controls visit analytics.", back: "Back" },
  es: { title: "Tu privacidad importa", description: "Usamos cookies de análisis para entender las visitas y mejorar tu experiencia. Tú eliges qué permitir.", accept: "Aceptar todas", reject: "Solo esenciales", customize: "Personalizar", save: "Guardar preferencias", necessary: "Esenciales", necessaryText: "Recuerdan tu elección de privacidad y preferencias de navegación.", always: "Siempre activas", analytics: "Análisis de visitas", analyticsText: "Permite a Google Analytics medir el uso del sitio. Desactivado hasta que lo autorices.", details: "Cómo usamos tus datos", detailText: "Tu elección se guarda en este navegador durante 6 meses y se puede cambiar en el pie de página. Rechazar no impide navegar. Al usar el asistente, Puter procesa mensajes y archivos; esta opción solo controla el análisis de visitas.", back: "Volver" },
};

export default function CookieConsent({ children, measurementId }: { children: React.ReactNode; measurementId?: string }) {
  const { locale } = useTranslation();
  const text = copy[locale];
  const [analytics, setAnalytics] = useState(false);
  const [visible, setVisible] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [draft, setDraft] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const restore = () => {
      const consent = readConsent();
      applyAnalyticsChoice(measurementId, consent?.analytics === true);
      setAnalytics(consent?.analytics === true);
      setDraft(consent?.analytics === true);
      setVisible(!consent);
    };
    const frame = requestAnimationFrame(restore);
    window.addEventListener("storage", restore);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("storage", restore); };
  }, [measurementId]);

  const open = () => {
    returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setDraft(analytics);
    setCustomizing(true);
    setVisible(true);
    requestAnimationFrame(() => panel.current?.focus());
  };
  const choose = (allowed: boolean) => {
    applyAnalyticsChoice(measurementId, allowed);
    persistConsent(allowed);
    setAnalytics(allowed);
    setDraft(allowed);
    setVisible(false);
    returnFocus.current?.focus();
  };

  return <PreferencesContext.Provider value={open}>
    {children}
    {analytics && measurementId && <GoogleAnalytics gaId={measurementId} />}
    <AnimatePresence>
      {visible && <motion.aside ref={panel} tabIndex={-1} aria-labelledby="cookie-title" aria-describedby="cookie-description" className={styles.panel}
        initial={{ opacity: 0, y: reducedMotion ? 0 : 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reducedMotion ? 0 : 12 }} transition={{ duration: 0.3, ease: "easeOut" }}>
        <div className={styles.heading}><span className={styles.icon}><ShieldCheck size={19} /></span><h2 id="cookie-title">{text.title}</h2></div>
        <p id="cookie-description" className={styles.description}>{text.description}</p>
        {customizing && <div className={styles.preferences}>
          <div className={styles.option}><div><strong>{text.necessary}</strong><p>{text.necessaryText}</p></div><span className={styles.always}>{text.always}</span></div>
          <label className={styles.option}><div><strong>{text.analytics}</strong><p>{text.analyticsText}</p></div><input type="checkbox" checked={draft} onChange={event => setDraft(event.target.checked)} /><span className={styles.toggle} aria-hidden="true" /></label>
        </div>}
        <details className={styles.details}><summary>{text.details}</summary><p>{text.detailText}</p></details>
        <Link href="/politica-de-privacidade" className={styles.policyLink}>{locale === "en" ? "Privacy policy" : locale === "es" ? "Política de privacidad" : "Política de Privacidade"}</Link>
        <div className={styles.actions}>
          <button type="button" className={styles.secondary} onClick={() => choose(false)}>{text.reject}</button>
          <button type="button" className={styles.primary} onClick={() => choose(customizing ? draft : true)}>{customizing ? text.save : text.accept}</button>
        </div>
        <button type="button" className={styles.customize} onClick={() => { setDraft(analytics); setCustomizing(!customizing); }}><SlidersHorizontal size={13} />{customizing ? text.back : text.customize}</button>
      </motion.aside>}
    </AnimatePresence>
  </PreferencesContext.Provider>;
}
