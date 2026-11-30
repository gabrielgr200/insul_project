'use client';

import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { scrollToSection } from "../utils/ScrollToSection";
import SocialLinks from "./SocialLinks";
import { useTranslation } from "./LanguageProvider";
import { useContentTranslation } from "./LanguageProvider";
import FooterDottedWordmark from "./FooterDottedWordmark";
import { useCookiePreferences } from "./CookieConsent";

interface FooterItem {
  label: string;
  href?: string;
  id?: string;
  onClick?: () => void;
}

const FooterLink = ({ item }: { item: FooterItem }) => {
  const translateText = useContentTranslation();
  if (item.href?.startsWith("/")) return <Link href={item.href} className="text-sm text-white/60 hover:text-[#ff5500] transition-colors">{translateText(item.label)}</Link>;
  if (item.href) {
    return (
      <a
        href={item.href}
        target={item.href.startsWith("http") ? "_blank" : undefined}
        rel="noreferrer"
        className="text-sm text-white/60 hover:text-[#ff5500] transition-colors"
      >
        {translateText(item.label)}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={item.onClick ?? (() => item.id && scrollToSection(item.id))}
      className="text-sm text-white/60 hover:text-[#ff5500] transition-colors text-left cursor-pointer"
    >
      {translateText(item.label)}
    </button>
  );
};

const Footer = () => {
  const openCookiePreferences = useCookiePreferences();
  const translateText = useContentTranslation();
  const { t, dict, locale } = useTranslation();
  const l = dict.footer.links;

  const footerColumns = [
    {
      title: dict.footer.cols.produtos,
      items: [
        { label: l.telasSoldadas, id: "produtos" },
        { label: l.telasHexagonais, id: "produtos" },
        { label: l.cercasProntas, id: "produtos" },
        { label: l.gradil, id: "produtos" },
        { label: l.arames, id: "produtos" },
      ],
    },
    {
      title: dict.footer.cols.empresa,
      items: [
        { label: l.inicio, id: "inicio" },
        { label: l.industria, id: "industria" },
        { label: l.distribuicao, id: "distribuicao" },
        { label: l.duvidas, id: "duvidas" },
        { label: locale === "en" ? "Privacy policy" : locale === "es" ? "Política de privacidad" : "Política de Privacidade", href: "/politica-de-privacidade" },
        { label: locale === "en" ? "Cookie preferences" : locale === "es" ? "Preferencias de cookies" : "Preferências de cookies", onClick: openCookiePreferences },
      ],
    },
    {
      title: dict.footer.cols.contato,
      items: [
        { label: "(51) 99732-4671", href: "tel:+5551997324671" },
        { label: "WhatsApp", href: "https://wa.me/5551997324671" },
        {
          label: "Email",
          href: "mailto:contato@casadascercas.com.br",
        },
      ],
    },
    {
      title: dict.footer.cols.loja,
      items: [
        { label: "Casa das Cercas", href: "https://www.casadascercas.com.br" },
        { label: l.catalogo, href: "https://heyzine.com/flip-book/49699c1aec.html#page/1" },
      ],
    },
  ];

  return (
    <footer className="footer-wide relative bg-[#001b30] text-white overflow-hidden">
      <div className="home-wide-section max-w-7xl mx-auto px-4 sm:px-8 pt-20 pb-6 relative z-10">
        <div className="flex flex-col lg:flex-row lg:justify-between gap-12">
          <div className="footer-brand max-w-xs">
            <p className="text-2xl font-bold uppercase tracking-tight">
              {translateText("Insul")}</p>
            <p className="text-sm text-white/50 leading-relaxed mt-4">
              {t("footer.descricao")}
            </p>

            <SocialLinks />
          </div>

          <div className="footer-columns grid grid-cols-2 sm:grid-cols-4 gap-8">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <p className="text-xs text-white/40 tracking-widest mb-4">
                  {translateText(col.title)}
                </p>
                <ul className="flex flex-col gap-3">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      <FooterLink item={item} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <FooterDottedWordmark />

        <div className="mt-6 pt-6 border-t border-white/10 flex flex-col-reverse sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} {translateText(" Insul. ")}{t("footer.direitos")}</p>
          <button
            onClick={() => scrollToSection("inicio")}
            className="flex items-center gap-1 hover:text-[#ff5500] transition-colors cursor-pointer"
          >
            <ArrowUp size={14} /> {t("footer.voltarTopo")}
          </button>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
