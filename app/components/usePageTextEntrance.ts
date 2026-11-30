"use client";

import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { useTranslation } from "./LanguageProvider";

/** Individual scroll entrances for internal pages; interactive widgets own their animations. */
export function usePageTextEntrance(ref: RefObject<HTMLDivElement | null>, ready: boolean) {
  const { locale } = useTranslation();
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root || !ready) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {}, root);
      const seen = new WeakSet<Element>();
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          context.add(() => gsap.to(element, {
            autoAlpha: 1, y: 0, duration: 0.95, ease: "power3.out",
            clearProps: "opacity,visibility,transform",
          }));
          observer.unobserve(element);
        }
      }, { threshold: 0.01, rootMargin: "0px 0px -8% 0px" });
      const collect = () => {
        root.querySelectorAll<HTMLElement>("h1,h2,h3,h4,h5,h6,p").forEach(element => {
          if (seen.has(element) || !element.textContent?.trim()) return;
          if (element.closest("header, form, button, [role='dialog'], [role='menu'], [aria-live], [data-home-reveal-preserved], [data-page-reveal-preserved], [aria-hidden='true'], [hidden], .GUILHERME-CHAT")) return;
          // Preserve text already controlled by GSAP, Framer Motion or SplitText.
          if (element.querySelector(".word, .scroll-reveal-word") || element.style.opacity || element.style.transform || element.style.visibility || element.style.filter) return;
          if (!element.getClientRects().length) return;
          seen.add(element);
          context.add(() => gsap.set(element, { autoAlpha: 0, y: 30 }));
          observer.observe(element);
        });
      };
      let frame = 0;
      const schedule = () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(collect);
      };
      collect();
      const mutations = new MutationObserver(schedule);
      mutations.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden", "open", "aria-hidden"] });
      window.addEventListener("resize", schedule, { passive: true });
      return () => {
        cancelAnimationFrame(frame);
        mutations.disconnect();
        observer.disconnect();
        window.removeEventListener("resize", schedule);
        context.revert();
      };
    });
    return () => media.revert();
  }, [ref, ready, locale]);
}
