"use client";

import { forwardRef, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import HTMLFlipBook from "react-pageflip";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTranslation, useContentTranslation } from "./LanguageProvider";
import styles from "./CatalogFlipBook.module.css";
import { accessoriesCards, cercasProntas, gradilModels, soldadasHexagonais } from "../assets/data";
import { accessorySlug } from "../utils/accessorySlug";

type ProductGroup = { title: string; items: { name: string; href: string }[] };
const meshes = (category: string) => soldadasHexagonais.filter(product => product.category === category).map(product => ({ name: product.name, href: `/soldadas-hexagonais/${product.slug}` }));
const fenceLinks = cercasProntas.map(product => ({ name: product.name, href: product.to }));
const pageGroups: Record<string, ProductGroup[]> = {
  "/Catalogo/Soldada_2.png": [{ title: "Telas soldadas", items: meshes("Soldada") }],
  "/Catalogo/Gradil_3.png": [{ title: "Gradil", items: gradilModels.map(product => ({ name: product.name, href: `/gradil/${product.slug}` })) }],
  "/Catalogo/Fenix_4.png": [{ title: "Cerca Fênix", items: cercasProntas.filter(product => product.slug === "fenix").map(product => ({ name: product.name, href: product.to })) }],
  "/Catalogo/Cerca_6.png": [{ title: "Cercas prontas", items: fenceLinks }],
  "/Catalogo/Hexagonal_7.png": [{ title: "Telas hexagonais", items: meshes("Hexagonal") }],
  "/Catalogo/Torção_8.png": [
    { title: "Simples torção", items: meshes("Torção Simples") },
    { title: "Acessórios", items: accessoriesCards.filter(product => ["Catraca T7", "Catraca Micro", "Poste T", "Batedor Manual"].includes(product.name)).map(product => ({ name: product.name, href: `/acessorios/${accessorySlug(product.name)}` })) },
  ],
};

const pages = [
  { src: "/Catalogo/Capa.png", title: "Capa" },
  { src: "/Catalogo/Soldada_2.png", title: "Telas soldadas" },
  { src: "/Catalogo/Gradil_3.png", title: "Gradil" },
  { src: "/Catalogo/Fenix_4.png", title: "Cerca Fênix" },
  { src: "/Catalogo/Info_5.png", title: "Informações" },
  { src: "/Catalogo/Cerca_6.png", title: "Cercas prontas" },
  { src: "/Catalogo/Hexagonal_7.png", title: "Telas hexagonais" },
  { src: "/Catalogo/Torção_8.png", title: "Torção simples e acessórios" },
];
type BookHandle = { pageFlip: () => { flipNext: () => void; flipPrev: () => void; turnToNextPage: () => void; turnToPrevPage: () => void } };
function CategoryToggle({ group, open, toggle, closeLabel }: { group: ProductGroup; open: boolean; toggle: () => void; closeLabel: string }) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const linksRef = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState(false);
  const reduced = useReducedMotion();
  const translate = useContentTranslation();
  const { t } = useTranslation();
  useLayoutEffect(() => {
    if (!open) return;
    const positionLinks = () => {
      const button = buttonRef.current;
      const links = linksRef.current;
      if (!button || !links) return;
      const rect = button.getBoundingClientRect();
      const halfWidth = links.offsetWidth / 2;
      links.style.left = `${Math.max(halfWidth + 8, Math.min(window.innerWidth - halfWidth - 8, rect.left + rect.width / 2))}px`;
      links.style.top = `${Math.max(8, rect.top - links.offsetHeight - 12)}px`;
    };
    positionLinks();
    window.addEventListener("scroll", positionLinks, true);
    window.addEventListener("resize", positionLinks);
    return () => { window.removeEventListener("scroll", positionLinks, true); window.removeEventListener("resize", positionLinks); };
  }, [open, group.items.length]);
  return <div className={styles.hotspotGroup}>
    <AnimatePresence>
      {hovered && !open && <motion.span className={styles.tooltip} initial={{ opacity: 0, x: 6 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 6 }} transition={{ duration: reduced ? 0 : .35, ease: [.22, 1, .36, 1] }}>{translate(group.title)}</motion.span>}
    </AnimatePresence>
    {typeof document !== "undefined" && createPortal(<AnimatePresence>
      {open && <motion.nav ref={linksRef} id={`catalog-links-${accessorySlug(group.title)}`} className={styles.productLinks} aria-label={translate(group.title)}
        initial="hidden" animate="visible" exit="exit"
        variants={{ hidden: {}, visible: { transition: { staggerChildren: reduced ? 0 : .045, delayChildren: reduced ? 0 : .03 } }, exit: { transition: { staggerChildren: reduced ? 0 : .035, when: "afterChildren" } } }}>
        {[...group.items].reverse().map(product => <motion.div key={product.href} style={{ transformOrigin: "bottom center" }}
          variants={{ hidden: { opacity: 0, scale: reduced ? 1 : .9, y: reduced ? 0 : 14 }, visible: { opacity: 1, scale: 1, y: 0, transition: { duration: reduced ? 0 : .45, ease: [.22, 1, .36, 1] } }, exit: { opacity: 0, scale: reduced ? 1 : .94, y: reduced ? 0 : 10, transition: { duration: reduced ? 0 : .3, ease: [.4, 0, .2, 1] } } }}>
          <Link href={product.href} onClick={toggle}>{translate(product.name)}</Link>
        </motion.div>)}
      </motion.nav>}
    </AnimatePresence>, document.body)}
    <button ref={buttonRef} type="button" className={styles.hotspot} aria-label={open ? closeLabel : `${t("book.ver")} ${translate(group.title)}`} aria-expanded={open} aria-controls={`catalog-links-${accessorySlug(group.title)}`} onClick={toggle} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ duration: reduced ? 0 : .4, ease: [.22, 1, .36, 1] }}><Plus size={20} /></motion.span>
    </button>
  </div>;
}
const Page = forwardRef<HTMLDivElement, { src: string; title: string; hard: boolean; openGroup: number | null; onToggle: (group: number | null) => void; closeLabel: string }>(({ src, title, hard, openGroup, onToggle, closeLabel }, ref) => (
  <div ref={ref} className={`${styles.page} ${hard ? styles.cover : ""}`} data-density={hard ? "hard" : "soft"}>
    {src && <Image src={src} alt={title} fill sizes="(min-width: 1920px) 400px, (min-width: 768px) 330px, 85vw" quality={90} draggable={false} className="object-contain" />}
    <span className={styles.pageLight} aria-hidden="true" />
    {pageGroups[src]?.length > 0 && <div className={styles.pageActions}
      onMouseDownCapture={event => event.stopPropagation()} onMouseUpCapture={event => event.stopPropagation()}
      onTouchStartCapture={event => event.stopPropagation()} onTouchMoveCapture={event => event.stopPropagation()} onTouchEndCapture={event => event.stopPropagation()}
      onPointerDownCapture={event => event.stopPropagation()} onClick={event => event.stopPropagation()}>
      <div className={styles.hotspots}>
        {pageGroups[src].map((group, index) => <CategoryToggle key={group.title} group={group} open={openGroup === index} toggle={() => onToggle(openGroup === index ? null : index)} closeLabel={closeLabel} />)}
      </div>
    </div>}
  </div>
));
Page.displayName = "CatalogPage";

export default function CatalogFlipBook() {
  const book = useRef<BookHandle>(null);
  const [active, setActive] = useState(0);
  const [busy, setBusy] = useState(false);
  const [landscape, setLandscape] = useState(true);
  const [openMenu, setOpenMenu] = useState<{ page: number; group: number } | null>(null);
  const reduced = useReducedMotion();
  const { locale } = useTranslation();
  const text = locale === "en" ? { title: "Insul interactive catalog", prev: "Previous page", next: "Next page", hint: "Click or drag a corner to turn the page", page: "Page" }
    : locale === "es" ? { title: "Catálogo interactivo Insul", prev: "Página anterior", next: "Página siguiente", hint: "Haz clic o arrastra una esquina para pasar la página", page: "Página" }
    : { title: "Catálogo interativo Insul", prev: "Página anterior", next: "Próxima página", hint: "Clique ou arraste o canto para virar a página", page: "Página" };
  const move = (direction: number) => {
    if (busy) return;
    const flip = book.current?.pageFlip();
    if (direction > 0) { if (reduced) flip?.turnToNextPage(); else flip?.flipNext(); }
    else { if (reduced) flip?.turnToPrevPage(); else flip?.flipPrev(); }
  };
  const coverPosition = landscape ? active === 0 ? "-25%" : active === pages.length - 1 ? "25%" : "0%" : "0%";
  return <div className={styles.root} data-home-reveal-preserved role="region" aria-label={text.title}>
    <div className={styles.stage} tabIndex={0} aria-label={text.title} onKeyDown={event => {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); move(event.key === "ArrowRight" ? 1 : -1); }
    }}>
      <div className={styles.bookPosition} style={{ transform: `translateX(${coverPosition})` }}>
        <HTMLFlipBook ref={book} width={300} height={424} minWidth={170} maxWidth={390} minHeight={240} maxHeight={552}
          size="stretch" startPage={0} showCover usePortrait autoSize drawShadow maxShadowOpacity={0.22}
          flippingTime={reduced ? 1 : 1100} startZIndex={0} mobileScrollSupport={false} clickEventForward={true}
          useMouseEvents swipeDistance={35} showPageCorners={!reduced} disableFlipByClick={false}
          className={styles.book} style={{ margin: "0 auto" }}
          onFlip={(event: { data: number }) => { setActive(event.data); setOpenMenu(null); }}
          onChangeState={(event: { data: string }) => setBusy(event.data !== "read")}
          onInit={(event: { data: { mode: string } }) => setLandscape(event.data.mode === "landscape")}
          onChangeOrientation={(event: { data: string }) => setLandscape(event.data === "landscape")}>
          {pages.map((page, index) => <Page key={page.title} {...page} hard={index === 0 || index === pages.length - 1}
            openGroup={openMenu?.page === index ? openMenu.group : null}
            onToggle={group => setOpenMenu(group === null ? null : { page: index, group })}
            closeLabel={locale === "en" ? "Close products" : locale === "es" ? "Cerrar productos" : "Fechar produtos"} />)}
        </HTMLFlipBook>
      </div>
    </div>
    <div className={styles.controls}>
      <button type="button" aria-label={text.prev} disabled={active === 0 || busy} onClick={() => move(-1)}><ChevronLeft size={18} /></button>
      <span aria-live="polite">{text.page} {active + 1} / {pages.length}</span>
      <button type="button" aria-label={text.next} disabled={active >= pages.length - 1 || busy} onClick={() => move(1)}><ChevronRight size={18} /></button>
    </div>
    <p className={styles.hint}>{text.hint}</p>
  </div>;
}
