'use client';

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, LayoutGrid } from "lucide-react";
import mobileMockup from "../../public/images/Mockup-catalogo/mockup-androids-4.png";
import notebookMockup from "../../public/images/Mockup-catalogo/mockup-mac-1.png";
import CatalogFlipBook from "./CatalogFlipBook";
import FillButton from "./FillButton";
import { useScrollTextReveal } from "./useScrollTextReveal";
import { useTranslation, useContentTranslation } from "./LanguageProvider";
import styles from "./Book.module.css";

const Book = () => {
  const translateText = useContentTranslation();
  const { t, locale } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  useScrollTextReveal(sectionRef, ".BOOK-LABEL, .BOOK-TITLE > span, .BOOK-TEXT > p, [data-catalog-description]");

  return (
    <section
      ref={sectionRef}
      id="catalogo"
      className="home-wide-section relative max-w-7xl mx-auto p-4 sm:p-8 !pb-0 mt-20 mb-0"
    >
      <div className={styles.header}>
        <h3 className={`BOOK-LABEL poppins font-semibold text-2xl text-[#002d4d] dark:text-white ${styles.label}`}>
          {t("book.label")}
        </h3>
        <h2 className={`BOOK-TITLE heading-2 impact text-5xl ${styles.title}`}>
          <span>{t("book.tituloLinha1")}</span>
          <span>{t("book.tituloLinha2")}</span>
        </h2>
        <div className={`BOOK-TEXT text-[#002d4d] dark:text-white ${styles.description}`}>
          <p className="poppins">{t("book.texto")}</p>
        </div>
        <div className={styles.notebook}>
          <Image
            src={notebookMockup}
            alt={translateText("Catálogo digital de produtos Insul no notebook")}
            fill
            sizes="(min-width: 1920px) 1200px, (min-width: 1024px) 850px, 100vw"
            className="object-contain"
          />
        </div>
        <div className={styles.cards} aria-label={translateText("Conheça nosso catálogo")}>
          <div className={`${styles.statCard} ${styles.statCardLight} poppins`}>
            <div className={styles.statTop}>
              <span className={styles.statBadge}><span />{translateText("Produtos")}</span>
              <span>01</span>
            </div>
            <p className={styles.statValue}>25+</p>
            <p className={styles.statTitle}>{translateText("Modelos de cercamento")}</p>
            <p className={styles.statDescription}>{translateText("Telas, gradis, cercas e acessórios para o seu projeto.")}</p>
          </div>
          <div className={`${styles.statCard} ${styles.statCardAccent} poppins`}>
            <div className={styles.statTop}>
              <span className={styles.statBadge}><span />{translateText("Catálogo")}</span>
              <span>02</span>
            </div>
            <p className={styles.statValue}>{translateText("Digital")}</p>
            <p className={styles.statTitle}>{translateText("Tudo em um só lugar")}</p>
            <p className={styles.statDescription}>{translateText("Explore os produtos e consulte medidas e aplicações.")}</p>
          </div>
        </div>
      </div>
      <div className={`${styles.responsiveCatalog} text-[#002d4d] dark:text-white`}>
        <div className={styles.abstractBackground} aria-hidden="true">
        </div>
        <p className={`poppins ${styles.responsiveBadge}`}>{t("book.responsiveBadge")}</p>
        <h3 data-catalog-description className={`poppins ${styles.responsiveTitle}`}>{t("book.responsiveTitle")}</h3>
        <p data-catalog-description className={`poppins ${styles.responsiveSubtitle}`}>{t("book.responsiveSubtitle")}</p>
        <div data-home-entrance className={styles.responsiveImage}>
          <Image src={mobileMockup} alt={translateText("Catálogo Insul responsivo em celulares")} sizes="(min-width: 1920px) 2100px, 180vw" className={styles.responsiveMockup} />
        </div>
      </div>
      <div className={styles.features}>
        <div className={`${styles.feature} ${styles.catalogFeature}`}>
          <div className={`${styles.mobileCopy} ${styles.catalogCopy} text-[#002d4d] dark:text-white`}>
            <div className={styles.mobileEyebrow}>
              <LayoutGrid size={19} className="shrink-0 text-[#ff5500]" aria-hidden="true" />
              <p data-catalog-description className="poppins">{t("book.mobileIntro")}</p>
            </div>
            <p data-catalog-description className={`poppins whitespace-pre-line ${styles.featureText}`}>
              {t("book.mobileDetails")}
            </p>
            <FillButton href="https://heyzine.com/flip-book/49699c1aec.html#page/1" target="_blank" rel="noopener noreferrer" className={styles.catalogLink} overlayClassName="bg-white dark:bg-background text-[#ff5500]">
              {locale === "en" ? "View catalog" : locale === "es" ? "Ver catálogo" : "Ver catálogo"}<ArrowUpRight size={16} />
            </FillButton>
          </div>
          <CatalogFlipBook />
        </div>
      </div>
    </section>
  );
};

export default Book;
