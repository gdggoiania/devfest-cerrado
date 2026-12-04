import React from "react";
import Image from "next/image";
import { Modal, ModalBody, ModalFooter, ModalHeader } from "reactstrap";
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
  return (
    <Modal
      isOpen={modalOpen}
      toggle={modalToggle}
      centered
      size="lg"
      scrollable
    >
      <ModalHeader toggle={modalToggle} className={styles.modal_header}>
        <div className={styles.modal_speaker_info_container}>
          <Image
            unoptimized
            className={styles.card_image}
            src={speaker.photo || "/speakers/aDefinir.png"}
            alt={`Foto ${speaker.name}`}
            width={100}
            height={100}
            loading="lazy"
          />
          <div className={styles.modal_speaker_info_content}>
            <h1>{speaker.name}</h1>
            {speaker.tech && <p>{speaker.tech}</p>}
          </div>
        </div>
      </ModalHeader>
      <ModalBody className={styles.modal_body}>
        {speaker.title && <h2>{speaker.title}</h2>}
        {speaker.topic && <p>{speaker.topic}</p>}

        {speaker.mini_bio && (
          <>
            <h2>Mini bio</h2>
            <p>{speaker.mini_bio}</p>
          </>
        )}
      </ModalBody>
      <ModalFooter className={styles.modal_footer}>
        {speaker.social_media && (
          <>
            {speaker.social_media.twitter && (
              <a
                target="_blank"
                href={speaker.social_media.twitter}
                rel="noreferrer"
              >
                <FontAwesomeIcon icon={faTwitter} size="2x" />
              </a>
            )}
            {speaker.social_media.instagram && (
              <a
                target="_blank"
                href={speaker.social_media.instagram}
                rel="noreferrer"
              >
                <FontAwesomeIcon icon={faInstagram} size="2x" />
              </a>
            )}
            {speaker.social_media.github && (
              <a
                target="_blank"
                href={speaker.social_media.github}
                rel="noreferrer"
              >
                <FontAwesomeIcon icon={faGithub} size="2x" />
              </a>
            )}
            {speaker.social_media.linkedIn && (
              <a
                target="_blank"
                href={speaker.social_media.linkedIn}
                rel="noreferrer"
              >
                <FontAwesomeIcon icon={faLinkedin} size="2x" />
              </a>
            )}
            {speaker.social_media.website && (
              <a
                target="_blank"
                href={speaker.social_media.website}
                rel="noreferrer"
              >
                <FontAwesomeIcon icon={faArrowPointer} size="2x" />
              </a>
            )}
          </>
        )}
      </ModalFooter>
    </Modal>
  );
};

export default SpeakerModal;
