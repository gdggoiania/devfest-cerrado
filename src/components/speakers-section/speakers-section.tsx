import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Speaker } from "models/speaker";
import SpeakerCard from "./speaker-card";
import styles from "./speakers.module.css";
import site from "../../styles/site.module.css";

interface SpeakersSectionProps {
  speakers: Array<Speaker>;
}

const SpeakersSection: React.FC<SpeakersSectionProps> = ({ speakers }) => {
  const visibleSpeakers = speakers.filter(
    (speaker) => speaker.showOnSite !== false
  );
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrevious, setCanScrollPrevious] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateScrollControls = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScrollLeft = track.scrollWidth - track.clientWidth;
    setCanScrollPrevious(track.scrollLeft > 1);
    setCanScrollNext(track.scrollLeft < maxScrollLeft - 1);
  }, []);

  useEffect(() => {
    updateScrollControls();
    window.addEventListener("resize", updateScrollControls);
    return () => window.removeEventListener("resize", updateScrollControls);
  }, [updateScrollControls, visibleSpeakers.length]);

  const scrollSpeakers = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;

    const firstCard = track.querySelector<HTMLElement>("[data-speaker-card]");
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    const isMobile = window.matchMedia("(max-width: 600px)").matches;
    const scrollDistance =
      isMobile && firstCard
        ? firstCard.getBoundingClientRect().width + gap
        : track.clientWidth;

    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
      ? "auto"
      : "smooth";
    track.scrollBy({ left: direction * scrollDistance, behavior });
  };

  return (
    <div id="speakers" className={styles.container}>
      <header className={site.section_header}>
        <span className={site.eyebrow}>Ideias que inspiram</span>
        <h2 className={site.section_title}>Palestrantes</h2>
        <p className={site.section_intro}>
          O time de palestrantes do DevFest Cerrado 2026 traz grandes nomes da
          área técnica e referências em liderança de comunidades. Reunimos em um
          só evento Google Developer Experts (GDEs), Tech Leads, pessoas
          desenvolvedoras e principalmente pessoas resolvedoras de problemas.
          Esse é um evento que visa fomentar a comunidade de tecnologia, indo
          além de conhecimento técnico, contando com muita interatividade,
          conexões e diversidade.
        </p>
      </header>
      <div className={styles.cards}>
        <nav className={styles.rail_controls} aria-label="Navegar palestrantes">
          <button
            type="button"
            className={styles.rail_button}
            aria-label="Palestrantes anteriores"
            onClick={() => scrollSpeakers(-1)}
            disabled={!canScrollPrevious}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            className={styles.rail_button}
            aria-label="Próximos palestrantes"
            onClick={() => scrollSpeakers(1)}
            disabled={!canScrollNext}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </nav>
        <div
          className={styles.speaker_rail}
          ref={trackRef}
          role="list"
          aria-label="Palestrantes em destaque"
          tabIndex={0}
          onScroll={updateScrollControls}
        >
          {visibleSpeakers.map((speaker) => (
            <div
              key={speaker.id}
              className={styles.card_container}
              data-speaker-card
              role="listitem"
            >
              <SpeakerCard {...speaker} />
            </div>
          ))}
        </div>
      </div>
      <div className={styles.button_container}>
        <Link className={styles.button} href="/speakers">
          Ver todos os palestrantes
        </Link>
      </div>
    </div>
  );
};

export default SpeakersSection;
