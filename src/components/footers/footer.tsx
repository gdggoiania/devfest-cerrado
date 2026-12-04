import React from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import {
  faCalendarDays,
  faFileLines,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";
import configValues from "helpers/config";
import styles from "./footer.module.css";

const Footer: React.FC = () => {
  return (
    <footer className={styles.footerContainer}>
      <nav className={styles.footerLinks} aria-label="Navegação do rodapé">
        <Link href="/" className={styles.footerNavlink}>
          Home
        </Link>
        <Link href="/about" className={styles.footerNavlink}>
          Sobre
        </Link>
        <Link href="/speakers" className={styles.footerNavlink}>
          Palestrantes
        </Link>
        <Link href="/#schedule" className={styles.footerNavlink}>
          Agenda
        </Link>
        <Link href="/sponsors" className={styles.footerNavlink}>
          Patrocinadores
        </Link>
        <Link
          className={`${styles.footerNavlink} ${styles.registerButton}`}
          href="/#tickets"
        >
          Inscreva-se
        </Link>
      </nav>
      <div className={styles.footerEventInfo}>
        <div className={styles.footerEventDetails}>
          <div className={styles.footerEventItem}>
            <FontAwesomeIcon
              className={styles.footerEventIcon}
              icon={faLocationDot}
              aria-hidden="true"
            />
            <div className={styles.footerEventText}>
              <span className={styles.footerEventLabel}>Local</span>
              <span>{configValues.place}</span>
            </div>
          </div>
          <div className={styles.footerEventItem}>
            <FontAwesomeIcon
              className={styles.footerEventIcon}
              icon={faCalendarDays}
              aria-hidden="true"
            />
            <div className={styles.footerEventText}>
              <span className={styles.footerEventLabel}>Data</span>
              <span>{configValues.formattedDate}</span>
            </div>
          </div>
        </div>
        <a
          href="https://maps.app.goo.gl/rsnwhwQq3MNpTPUs5"
          target="_blank"
          rel="noreferrer"
          className={styles.footerMapAction}
        >
          <FontAwesomeIcon icon={faLocationDot} aria-hidden="true" />
          <span>Ver localização no mapa</span>
        </a>
      </div>
      <div className={styles.footerActions}>
        <a
          href="https://docs.google.com/document/d/1iDAl7wi3QvaqtjAuIOgjQgBm1wVirCzU7KorvkUNbic/edit?usp=sharing"
          target="_blank"
          rel="noreferrer"
          className={styles.footerAction}
        >
          <FontAwesomeIcon icon={faFileLines} aria-hidden="true" />
          <span>Código de conduta</span>
        </a>
      </div>
      <nav className={styles.footerSocial} aria-label="Redes sociais">
        <a
          href="https://www.instagram.com/gdg_goiania/"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram do GDG Goiânia"
          className={`${styles.footerNavlink} ${styles.instagram}`}
        >
          <FontAwesomeIcon icon={faInstagram} size="xl" aria-hidden="true" />
        </a>
        <a
          href="https://www.linkedin.com/company/gdggoiania/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn do GDG Goiânia"
          className={`${styles.footerNavlink} ${styles.linkedin}`}
        >
          <FontAwesomeIcon icon={faLinkedin} size="xl" aria-hidden="true" />
        </a>
      </nav>
    </footer>
  );
};

export default Footer;
