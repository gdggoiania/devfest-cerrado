import React from "react";
import _sponsors from "../hooks/useSponsors";
import BaseLayout from "../layouts/base-layout";
import { SponsorLevel } from "models/sponsor-level";
import SponsorCard from "components/sponsors-section/sponsor-card";
import styles from "../components/sponsors-section/sponsors.module.css";
import site from "../styles/site.module.css";

const SponsorsPage = () => {
  const sponsors = (Object.values(_sponsors) as Partial<SponsorLevel>[]).filter(
    (sponsor): sponsor is SponsorLevel => Array.isArray(sponsor.items)
  );

  const constructSponsorCol = (_sponsor: SponsorLevel) => {
    const sponsorCards = _sponsor.items.map((item, index) => (
      <SponsorCard
        {...item}
        key={item.id ?? index}
      />
    ));

    return <React.Fragment key={_sponsor.name}>{sponsorCards}</React.Fragment>;
  };

  return (
    <article id="sponsors" className={site.page_shell}>
      <header className={site.page_header}>
        <span className={site.eyebrow}>Quem apoia o evento</span>
        <h1 className={site.page_title}>Patrocinadores e apoiadores</h1>
      </header>
      <section className={styles.SponsorsSection}>
        {sponsors.map((sponsor) => constructSponsorCol(sponsor))}
      </section>
      <div className={styles.pageRow}>
        <div className={styles.contact_card}>
          <h4>Que tal colocar sua marca neste evento?</h4>
          <p className={styles.pageParagraph}>
            Fale conosco pelo e-mail e solicite nosso mídia kit:{" "}
            <a
              href="mailto:gdggoiania@gmail.com"
              target="_blank"
              rel="noreferrer"
            >
              gdggoiania@gmail.com
            </a>
          </p>
        </div>
      </div>
    </article>
  );
};

SponsorsPage.layout = BaseLayout;

export default SponsorsPage;
