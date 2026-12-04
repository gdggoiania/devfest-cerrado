import React, { useState } from "react";
import Image from "next/image";
import { Speaker } from "models/speaker";
import SpeakerModal from "./speaker-modal";
import styles from "./speakers.module.css";

interface SpeakerCardProps extends Speaker {}

const SpeakerCard: React.FC<SpeakerCardProps> = (speaker) => {
  const [modalOpen, setModalOpen] = useState(false);
  const modalToggle = () => setModalOpen((open) => !open);
  const initials =
    speaker.name
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0))
      .join("")
      .toUpperCase() || "?";

  return (
    <article className={styles.speaker_card}>
      <button
        type="button"
        className={styles.speaker_image_button}
        aria-label={`Ver detalhes de ${speaker.name}`}
        onClick={modalToggle}
      >
        {speaker.photo ? (
          <Image
            className={styles.card_image}
            src={speaker.photo}
            alt=""
            width={250}
            height={250}
            unoptimized
            loading="lazy"
          />
        ) : (
          <span className={styles.card_avatar_placeholder} aria-hidden="true">
            {initials}
          </span>
        )}
      </button>
      <h2 className={styles.card_name}>{speaker.name}</h2>
      {speaker.tech && <p className={styles.card_topic}>{speaker.tech}</p>}
      <SpeakerModal
        speaker={speaker}
        modalOpen={modalOpen}
        modalToggle={modalToggle}
      />
    </article>
  );
};

export default SpeakerCard;
