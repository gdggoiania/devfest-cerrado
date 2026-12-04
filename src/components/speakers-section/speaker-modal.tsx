import React, { useEffect, useId, useRef } from "react";
import Image from "next/image";
import {
  faTwitter,
  faInstagram,
  faGithub,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import { faArrowPointer } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Speaker } from "models/speaker";
import styles from "./speakers.module.css";

interface ModalProps {
  modalOpen: boolean;
  modalToggle: () => void;
  speaker: Speaker;
}

const SpeakerModal: React.FC<ModalProps> = ({
  speaker,
  modalOpen,
  modalToggle,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (modalOpen && !dialog.open) {
      dialog.showModal();
    } else if (!modalOpen && dialog.open) {
      dialog.close();
    }
  }, [modalOpen]);

  const handleCancel = (event: React.SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    modalToggle();
  };

  const handleBackdropClick = (
    event: React.MouseEvent<HTMLDialogElement>
  ) => {
    if (event.target !== event.currentTarget) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const clickedOutside =
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom;

    if (clickedOutside) modalToggle();
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.speaker_modal}
      aria-modal="true"
      aria-labelledby={titleId}
      onCancel={handleCancel}
      onClick={handleBackdropClick}
    >
      <div className={styles.modal_content}>
        <header className={styles.modal_header}>
          <button
            type="button"
            className={styles.modal_close}
            aria-label="Fechar detalhes"
            onClick={modalToggle}
          >
            &times;
          </button>
          <div className={styles.modal_speaker_info_container}>
            <Image
              unoptimized
              className={styles.card_image}
              src={speaker.photo || "/speakers/aDefinir.webp"}
              alt={`Foto ${speaker.name}`}
              width={100}
              height={100}
              loading="lazy"
            />
            <div className={styles.modal_speaker_info_content}>
              <h1 id={titleId}>{speaker.name}</h1>
              {speaker.tech && <p>{speaker.tech}</p>}
            </div>
          </div>
        </header>
        <div className={styles.modal_body}>
          {speaker.title && <h2>{speaker.title}</h2>}
          {speaker.topic && <p>{speaker.topic}</p>}

          {speaker.mini_bio && (
            <>
              <h2>Mini bio</h2>
              <p>{speaker.mini_bio}</p>
            </>
          )}
        </div>
        <footer className={styles.modal_footer}>
          {speaker.social_media && (
            <>
              {speaker.social_media.twitter && (
                <a
                  target="_blank"
                  href={speaker.social_media.twitter}
                  rel="noreferrer"
                  aria-label={`Twitter de ${speaker.name}`}
                >
                  <FontAwesomeIcon
                    icon={faTwitter}
                    size="2x"
                    aria-hidden="true"
                  />
                </a>
              )}
              {speaker.social_media.instagram && (
                <a
                  target="_blank"
                  href={speaker.social_media.instagram}
                  rel="noreferrer"
                  aria-label={`Instagram de ${speaker.name}`}
                >
                  <FontAwesomeIcon
                    icon={faInstagram}
                    size="2x"
                    aria-hidden="true"
                  />
                </a>
              )}
              {speaker.social_media.github && (
                <a
                  target="_blank"
                  href={speaker.social_media.github}
                  rel="noreferrer"
                  aria-label={`GitHub de ${speaker.name}`}
                >
                  <FontAwesomeIcon
                    icon={faGithub}
                    size="2x"
                    aria-hidden="true"
                  />
                </a>
              )}
              {speaker.social_media.linkedIn && (
                <a
                  target="_blank"
                  href={speaker.social_media.linkedIn}
                  rel="noreferrer"
                  aria-label={`LinkedIn de ${speaker.name}`}
                >
                  <FontAwesomeIcon
                    icon={faLinkedin}
                    size="2x"
                    aria-hidden="true"
                  />
                </a>
              )}
              {speaker.social_media.website && (
                <a
                  target="_blank"
                  href={speaker.social_media.website}
                  rel="noreferrer"
                  aria-label={`Site de ${speaker.name}`}
                >
                  <FontAwesomeIcon
                    icon={faArrowPointer}
                    size="2x"
                    aria-hidden="true"
                  />
                </a>
              )}
            </>
          )}
        </footer>
      </div>
    </dialog>
  );
};

export default SpeakerModal;
