import React from "react";
import { Col, Row, Container } from "reactstrap";
import BaseLayout from "../layouts/base-layout";
import SpeakerCard from "components/speakers-section/speaker-card";
import { Speaker } from "models/speaker";
import { getEventContentForBuild } from "helpers/event-content";
import styles from "../components/speakers-section/speakers.module.css";

interface SpeakersPageProps {
  speakers: Array<Speaker>;
}

// const SpeakersPage = ({ speakers }: SpeakersPageProps) => {
const SpeakersPage = ({ speakers }: SpeakersPageProps) => {
  const constructSpeakerCol = (_speaker: Speaker) => {
    return (
      _speaker.showOnSite && (
        <Col
          lg="4"
          key={_speaker.id}
          className={`${styles.card_container} ${styles.pageCol}`}
        >
          <SpeakerCard {..._speaker} />
        </Col>
      )
    );
  };

  return (
    <div className={styles.pageDiv}>
      <Container fluid>
        <h1 className={styles.pageTitle}>Palestrantes</h1>
        <p className={styles.pageDescription}>
          As pessoas palestrantes do DevFest Cerrado 2026 possuem uma variedade
          de experiências, que vão desde pessoas desenvolvedoras experientes à
          lideres de comunidades. As pessoas que palestram com frenquência se
          engajam em conversas técnicas em suas empresas, cidades e países. No
          DevFest você pode esperar palestras de Google Developer Experts, Tech
          Leads, pessoas desenvolvedoras e resolvedores de problemas.
        </p>
        <section>
          <Row className={styles.pageRow}>
            {speakers.map((speaker) => constructSpeakerCol(speaker))}
          </Row>
        </section>
        {/* <div className={styles.call4Papers}>
          <button className={styles.call4PapersButton}>
            <a
              className={styles.call4PapersLink}
              href="https://forms.gle/GRJLGNVVAX2cCocXA"
              target="_blank"
              rel="noreferrer"
            >
              <span className={styles.call4PapersSpan}>
                Quero palestrar no DevFest Cerrado 2026
              </span>
            </a>
          </button>
        </div> */}
      </Container>
    </div>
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
