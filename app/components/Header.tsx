"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  Minus,
  ArrowLeft,
  ArrowUpRight,
  ChevronsRight,
  ShoppingBag,
  Phone,
  MessageCircle,
  Mail,
} from "lucide-react";
import NavBtn from "./NavBtn";
import NavDropdown from "./NavDropdown";
import { useBeginPageTransition } from "./RouteTransition";
import { scrollToSection } from "../utils/ScrollToSection";
import { markSiteLoaded } from "../utils/siteLoaded";
import { productCategories, soldadasHexagonais, gradilModels, cercasProntas } from "../assets/data";
import { getProductAvatar } from "../assets/productAvatars";
import { wireProducts } from "../assets/wireProducts";
import FillButton from "./FillButton";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeSwitcher from "./ThemeSwitcher";
import { useTranslation } from "./LanguageProvider";
import { useContentTranslation } from "./LanguageProvider";
import glassStyles from "./HeaderGlass.module.css";

const contatoItems = [
  {
    label: "(51) 99732-4671",
    href: "tel:+5551997324671",
    icon: Phone,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/5551997324671",
    icon: MessageCircle,
  },
  {
    label: "contato@casadascercas.com.br",
    href: "mailto:contato@casadascercas.com.br",
    icon: Mail,
  },
];

const sectionIds = ["inicio", "industria", "produtos", "catalogo"];

type MobileView = "main" | "produtos" | "contato";

const MobileMenuItem = ({
  label,
  onClick,
  href,
  drill,
}: {
  label: string;
  onClick?: () => void;
  href?: string;
  drill?: boolean;
}) => {
  const translateText = useContentTranslation();
  const Icon = drill ? ChevronsRight : ArrowUpRight;
  const content = (
    <>
      <span className="truncate">{translateText(label)}</span>
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-zinc-100 dark:bg-white/10">
        <Icon size={13} />
      </span>
    </>
  );
  const className =
    "flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-zinc-700 dark:text-zinc-200 transition-colors hover:bg-zinc-100 dark:hover:bg-white/10";

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        onClick={onClick}
        className={className}
      >
        {translateText(content)}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={className}>
      {translateText(content)}
    </button>
  );
};

const Header = () => {
  const translateText = useContentTranslation();
  const { t } = useTranslation();
  const [activeId, setActiveId] = useState("inicio");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileView, setMobileView] = useState<MobileView>("main");
  const [scrolledPastThreshold, setScrolledPastThreshold] = useState(false);
  const [compactSectionInView, setCompactSectionInView] = useState(false);
  const [gradilHeroCompact, setGradilHeroCompact] = useState(false);
  const pathname = usePathname();
  // Na página /gradil, o parallax da casa + zoom do card da indústria fica
  // pinado numa única seção enorme: o scrollY sobe rápido logo no começo,
  // então o gatilho normal de 60px deixaria o navbar compacto cedo demais.
  // Ali o estado compacto vem só do evento disparado após aquele zoom.
  const scrolled =
    pathname === "/gradil"
      ? gradilHeroCompact
      : scrolledPastThreshold || compactSectionInView;
  const router = useRouter();
  const beginPageTransition = useBeginPageTransition();
  const isHome = pathname === "/";

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileView("main");
  };

  const toggleMobile = () => {
    if (!mobileOpen) {
      setMobileOpen(true);
      setMobileView("main");
    } else if (mobileView !== "main") {
      setMobileView("main");
    } else {
      closeMobile();
    }
  };

  useEffect(() => {
    markSiteLoaded();
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolledPastThreshold(window.scrollY > 60);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const targets = document.querySelectorAll("[data-compact-navbar]");
    if (!targets.length) {
      setCompactSectionInView(false);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setCompactSectionInView(entry.isIntersecting));
      },
      { threshold: 0 },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    setGradilHeroCompact(false);
    const handleGradilHeroCompact = (e: Event) => {
      setGradilHeroCompact((e as CustomEvent<boolean>).detail);
    };
    window.addEventListener("gradil-hero-compact", handleGradilHeroCompact);
    return () =>
      window.removeEventListener("gradil-hero-compact", handleGradilHeroCompact);
  }, [pathname]);

  const goHome = () => {
    if (isHome) {
      scrollToSection("inicio");
    } else {
      beginPageTransition("/");
      router.push("/");
    }
  };

  const goToSection = (id: string) => {
    if (isHome) {
      scrollToSection(id);
    } else {
      beginPageTransition("/");
      router.push(`/#${id}`, { scroll: false });
    }
  };

  const handleNavigate = (id?: string) => {
    if (id) setActiveId(id);
  };

  const navigateToProduct = (href: string) => {
    beginPageTransition(href);
    router.push(href);
    closeMobile();
  };

  const productGroupTitles: Record<string, string> = {
    Soldada: "Tela Soldada",
    Hexagonal: "Tela Hexagonal",
    "Torção Simples": "Simples Torção",
  };

  const produtosColumns = productCategories.map((category) => {
    const title = productGroupTitles[category.title] ?? category.title;
    let products: { label: string; href: string; imageSrc?: string }[];

    if (["Soldada", "Hexagonal", "Torção Simples"].includes(category.title)) {
      products = soldadasHexagonais
        .filter((product) => product.category === category.title)
        .map((product) => ({ label: product.name, href: `/soldadas-hexagonais/${product.slug}`, imageSrc: getProductAvatar(product.slug) }));
    } else if (category.title === "Cercas Prontas") {
      products = cercasProntas
        .map((product) => ({ label: product.name, href: `/cercas-prontas/${product.slug}`, imageSrc: getProductAvatar(product.slug) }));
    } else if (category.title === "Gradil") {
      products = gradilModels.map((product) => ({ label: product.name, href: `/gradil/${product.slug}`, imageSrc: getProductAvatar(product.slug) }));
    } else if (category.title === "Acessórios") {
      const accessoryPages: Record<string, string> = {
        "Catraca Micro": "/acessorios/catraca-micro",
        "Catraca T7": "/acessorios/catraca-t7",
        "Catraca Caixa": "/acessorios/esticador-caixa",
        "Poste T": "/acessorios/poste-t",
        "Poste ClipFence": "/acessorios/poste-clipfence",
        "Batedor de poste T": "/acessorios/batedor-manual",
        "Tubo para Gradil": "/acessorios/tubos-pintados",
        "Fixador para Gradil": "/acessorios/fixador-de-gradil",
        "Chave balancim": "/acessorios/chave-balancim",
        "Alicate para emendar arame": "/acessorios/alicate-para-emendar-arame",
        "Parabolt para fixador": "/acessorios/parabolt-para-fixador",
      };
      products = category.items.map((name) => ({ label: name, href: accessoryPages[name] ?? "/acessorios", imageSrc: getProductAvatar(name) }));
    } else {
      products = category.items.map((name) => {
        const product = wireProducts.find(item => item.menuLabel === name);
        return { label: name, href: product ? `/arames/${product.slug}` : "/arames", imageSrc: product?.family === "eletrica" ? (product.heroImage ?? product.src) : getProductAvatar(name) };
      });
    }

    return {
      title,
      items: products.map((product) => ({
        ...product,
        onClick: () => navigateToProduct(product.href),
      })),
    };
  });

  useEffect(() => {
    if (!isHome) return;
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-100px 0px -70% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [isHome]);

  const megaMenuTop = scrolled ? 70 : 72;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[150] flex justify-center overflow-x-clip transition-[padding] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        scrolled ? "px-2 pt-2" : "px-0 pt-0"
      }`}
    >
      <div
        className={`relative isolate flex items-center justify-between px-4 transition-[width,padding] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          scrolled ? "w-[min(100%,1240px)] py-1 sm:px-6" : "w-full py-2.5 lg:py-3.5 sm:px-8"
        }`}
      >
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className={`${glassStyles.glass} ${glassStyles.navbar} ${scrolled ? glassStyles.compact : ""} pointer-events-none absolute inset-x-0 z-0 transition-[top,bottom] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            scrolled ? "inset-y-2" : "inset-y-0"
          }`}
        />
        <Link href="/" className="relative z-10 flex shrink-0 items-center justify-center">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.img
              key="full"
              src="/images/logos.png"
              alt={translateText("Insul")}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="h-20 w-auto max-[453px]:h-14"
            />
          </AnimatePresence>
        </Link>
        <nav
          className={`absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 items-center text-xs transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            scrolled
              ? "min-[1100px]:flex gap-0.5 2xl:gap-1"
              : "min-[1244px]:flex gap-4 2xl:gap-8"
          }`}
        >
          <NavBtn
            active={isHome && activeId === "inicio"}
            onClick={goHome}
            compact={scrolled}
          >
            {t("nav.inicio")}
          </NavBtn>
          <NavDropdown
            label={t("nav.produtos")}
            to="produtos"
            id="produtos"
            columns={produtosColumns}
            active={activeId === "produtos"}
            onNavigate={handleNavigate}
            onLabelClick={() => goToSection("produtos")}
            megaMenuTop={megaMenuTop}
            compact={scrolled}
          />
          <NavBtn
            to="catalogo"
            active={activeId === "catalogo"}
            onNavigate={handleNavigate}
            onClick={() => goToSection("catalogo")}
            compact={scrolled}
          >
            {t("nav.catalogo")}
          </NavBtn>
          <NavBtn
            to="industria"
            active={activeId === "industria"}
            onNavigate={handleNavigate}
            onClick={() => goToSection("industria")}
            compact={scrolled}
          >
            {t("nav.industria")}
          </NavBtn>
          <NavDropdown
            label={t("nav.contato")}
            id="contato"
            items={contatoItems}
            active={activeId === "contato"}
            onNavigate={handleNavigate}
            megaMenuTop={megaMenuTop}
            compact={scrolled}
          />
        </nav>
        <div
          className={`relative z-10 hidden items-center transition-all duration-300 ease-out ${
            scrolled ? "min-[1100px]:flex gap-2" : "min-[1244px]:flex gap-3"
          }`}
        >
          <FillButton
            href="https://www.casadascercas.com.br"
            target="_blank"
            rel="noreferrer"
            className={`cursor-pointer whitespace-nowrap rounded-full border border-[#FF6A1A] bg-[#ff5500] px-4 py-2.5 text-sm text-white transition-all duration-300 ease-out ${scrolled ? "" : "ml-2 2xl:ml-4 2xl:px-6"}`}
            overlayClassName="bg-white dark:bg-background text-[#ff5500]"
          >
            <ShoppingBag size={16} />
            <span>{t("nav.lojaVirtual")}</span>
          </FillButton>
          <LanguageSwitcher compact />
          <ThemeSwitcher />
        </div>
        <div className={`relative z-10 ${scrolled ? "min-[1100px]:hidden" : "min-[1244px]:hidden"} flex items-center gap-3`}>
          <LanguageSwitcher />
          <ThemeSwitcher />
          <div className="relative">
            <button
              type="button"
              onClick={toggleMobile}
              aria-label={
                translateText(!mobileOpen
                  ? t("aria.abrirMenu")
                  : mobileView !== "main"
                    ? t("aria.voltar")
                    : t("aria.fecharMenu"))
              }
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg bg-[#ff5500] text-[#002d4d] dark:text-white"
            >
              <AnimatePresence mode="wait" initial={false}>
                {translateText(!mobileOpen ? (
                  <motion.span
                    key="menu"
                    initial={{ opacity: 0, rotate: -45 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 45 }}
                    transition={{ duration: 0.15 }}
                    className="flex"
                  >
                    <Menu size={18} />
                  </motion.span>
                ) : mobileView !== "main" ? (
                  <motion.span
                    key="back"
                    initial={{ opacity: 0, rotate: -45 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 45 }}
                    transition={{ duration: 0.15 }}
                    className="flex"
                  >
                    <ArrowLeft size={18} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="minus"
                    initial={{ opacity: 0, rotate: -45 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 45 }}
                    transition={{ duration: 0.15 }}
                    className="flex"
                  >
                    <Minus size={18} />
                  </motion.span>
                ))}
              </AnimatePresence>
            </button>

            <AnimatePresence>
              {mobileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className={`${glassStyles.glass} ${glassStyles.compact} ${glassStyles.dropdown} absolute right-0 top-full mt-2 w-64 max-h-[calc(100svh-120px)] overflow-y-auto`}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {mobileView === "main" && (
                      <motion.div
                        key="main"
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 8 }}
                        transition={{ duration: 0.15 }}
                        className="flex flex-col p-1.5"
                      >
                        <MobileMenuItem
                          label={t("nav.inicio")}
                          onClick={() => {
                            goHome();
                            closeMobile();
                          }}
                        />
                        <MobileMenuItem
                          label={t("nav.produtos")}
                          drill
                          onClick={() => setMobileView("produtos")}
                        />
                        <MobileMenuItem
                          label={t("nav.catalogo")}
                          onClick={() => {
                            goToSection("catalogo");
                            closeMobile();
                          }}
                        />
                        <MobileMenuItem
                          label={t("nav.industria")}
                          onClick={() => {
                            goToSection("industria");
                            closeMobile();
                          }}
                        />
                        <MobileMenuItem
                          label={t("nav.contato")}
                          drill
                          onClick={() => setMobileView("contato")}
                        />
                        <MobileMenuItem
                          label={t("nav.lojaVirtual")}
                          href="https://www.casadascercas.com.br"
                          onClick={closeMobile}
                        />
                      </motion.div>
                    )}

                    {mobileView === "produtos" && (
                      <motion.div
                        key="produtos"
                        initial={{ opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -8 }}
                        transition={{ duration: 0.15 }}
                        className="flex flex-col p-1.5"
                      >
                        {produtosColumns.map((col) => (
                          <details key={col.title} className="group/product rounded-lg">
                            <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-white/10 [&::-webkit-details-marker]:hidden">
                              {translateText(col.title)}
                              <ChevronsRight size={14} className="transition-transform group-open/product:rotate-90" />
                            </summary>
                            <div className="ml-3 border-l border-zinc-200 pl-1 dark:border-white/10">
                              {col.items.map((item) => (
                                <MobileMenuItem key={item.label} label={translateText(item.label)} onClick={item.onClick} />
                              ))}
                            </div>
                          </details>
                        ))}
                      </motion.div>
                    )}

                    {mobileView === "contato" && (
                      <motion.div
                        key="contato"
                        initial={{ opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -8 }}
                        transition={{ duration: 0.15 }}
                        className="flex flex-col p-1.5"
                      >
                        {contatoItems.map((item) => (
                          <MobileMenuItem
                            key={item.label}
                            label={translateText(item.label)}
                            href={item.href}
                            onClick={closeMobile}
                          />
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
