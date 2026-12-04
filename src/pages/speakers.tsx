import React from "react";
import BaseLayout from "../layouts/base-layout";
import SpeakerCard from "components/speakers-section/speaker-card";
import { Speaker } from "models/speaker";
import { getEventContentForBuild } from "helpers/event-content";
import styles from "../components/speakers-section/speakers.module.css";
import site from "../styles/site.module.css";

interface SpeakersPageProps {
  speakers: Array<Speaker>;
}

const SpeakersPage = ({ speakers }: SpeakersPageProps) => {
  return (
    <article className={site.page_shell}>
      <header className={site.page_header}>
        <span className={site.eyebrow}>Quem compartilha conhecimento</span>
        <h1 className={site.page_title}>Palestrantes</h1>
        <p className={site.page_intro}>
          As pessoas palestrantes do DevFest Cerrado 2026 possuem uma variedade
          de experiências, que vão desde pessoas desenvolvedoras experientes à
          lideres de comunidades. As pessoas que palestram com frenquência se
          engajam em conversas técnicas em suas empresas, cidades e países. No
          DevFest você pode esperar palestras de Google Developer Experts, Tech
          Leads, pessoas desenvolvedoras e resolvedores de problemas.
        </p>
      </header>
      <section className={styles.page_grid}>
        {speakers
          .filter((speaker) => speaker.showOnSite)
          .map((speaker) => (
            <SpeakerCard {...speaker} key={speaker.id} />
          ))}
      </section>
    </article>
  );
};

export async function getStaticProps() {
  const content = await getEventContentForBuild();
  return {
    props: {
      speakers: content.speakers,
    },
  };
}

SpeakersPage.layout = BaseLayout;

export default SpeakersPage;
