import React from "react";
import BaseLayout from "../layouts/base-layout";
import SpeakerCard from "components/speakers-section/speaker-card";
import { Speaker } from "models/speaker";
import { getEventContentForBuild } from "helpers/event-content";
import styles from "../components/speakers-section/speakers.module.css";
import site from "../styles/site.module.css";

interface MentoriasPageProps {
  speakers: Array<Speaker>;
}

const MentoriasPage = ({ speakers }: MentoriasPageProps) => {
  return (
    <article className={site.page_shell}>
      <header className={site.page_header}>
        <span className={site.eyebrow}>Aprendizado personalizado</span>
        <h1 className={site.page_title}>Mentorias</h1>
        <p className={site.page_intro}>
          As mentorias do DevFest Cerrado 2026 são uma oportunidade única de
          aprendizado e desenvolvimento profissional. Conecte-se com
          profissionais experientes que compartilharão conhecimentos valiosos
          sobre suas áreas de atuação, oferecendo orientação personalizada para
          ajudar você a avançar em sua carreira na tecnologia.
        </p>
        <p className={styles.mentorship_info}>
          <strong>Informações importantes:</strong>
          <br />
          • Serão disponibilizados 20 slots por tema e horário
          <br />
          • As informações de pré-inscrição serão enviadas por email antes do
          evento
        </p>
        <div className={styles.call4Papers}>
          <a
            className={site.primary_button}
            href="https://fazai.bb.com.br/tot1"
            target="_blank"
            rel="noreferrer"
          >
            Inscreva-se nas Mentorias
          </a>
        </div>
      </header>
      <section className={styles.page_grid}>
        {speakers.map((speaker) => (
          <SpeakerCard {...speaker} key={speaker.id} />
        ))}
      </section>
    </article>
  );
};

export async function getStaticProps() {
  const content = await getEventContentForBuild();
  const mentorIds = new Set([23, 34, 35, 36, 37]);
  const speakers = content.speakers.filter(
    (speaker) =>
      speaker.isMentor === true ||
      (speaker.isMentor === undefined &&
        typeof speaker.id === "number" &&
        mentorIds.has(speaker.id))
  );
  return { props: { speakers } };
}

MentoriasPage.layout = BaseLayout;

export default MentoriasPage;
