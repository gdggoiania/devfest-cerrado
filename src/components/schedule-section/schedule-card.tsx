import React from "react";
import Image from "next/image";
import { Schedule } from "models/schedule";
import { Speaker } from "models/speaker";
import styles from "./schedule.module.css";

type ScheduleSpeech = Schedule["speeches"][number];

interface ScheduleCardProps {
  speech: ScheduleSpeech;
  allSpeakers: Speaker[];
  scheduleStart?: string;
  scheduleEnd?: string;
}

const trackColors: Record<string, string> = {
  "1": "#1a5fc9",
  "2": "#34a853",
  "3": "#8a5d00",
  "4": "#b3261e",
  "5": "#5f6368",
  "6": "#006b85",
};

const trackBadgeTextColors: Record<string, string> = {
  "1": "#ffffff",
  "2": "#202124",
  "3": "#ffffff",
  "4": "#ffffff",
  "5": "#ffffff",
  "6": "#ffffff",
};

const legacyTrackNames: Record<string, string> = {
  "1": "IA Generativa e Agentes",
  "2": "Cloud, Dados e IA Aplicada",
  "3": "Segurança e DevOps",
  "4": "Engenharia de Software, Produto e Agtech",
  "5": "UX/UI e Carreira",
  "6": "Workshops",
};

const compactTrackNames: Record<string, string> = {
  "ia generativa e agentes": "IA Generativa",
  "cloud, dados e ia aplicada": "Cloud · Dados · IA",
  "engenharia de software, produto e agtech": "Engenharia · Produto · Agtech",
  "ux/ui e carreira": "UX/UI · Carreira",
};

const formatDuration = (start: string, end: string) =>
  start && end ? `${start}–${end}` : "";

const ScheduleCard: React.FC<ScheduleCardProps> = ({
  speech,
  allSpeakers,
  scheduleStart = "",
  scheduleEnd = "",
}) => {
  const speakerSlots =
    speech.speakers ??
    (speech.speaker_id !== undefined
      ? [
          {
            speaker_id: speech.speaker_id,
            start: scheduleStart,
            end: scheduleEnd,
          },
        ]
      : []);
  const speakers = speakerSlots
    .map((slot) => ({
      slot,
      profile: allSpeakers.find((speaker) => speaker.id === slot.speaker_id),
    }))
    .filter(
      (
        entry
      ): entry is {
        slot: (typeof speakerSlots)[number];
        profile: Speaker;
      } => Boolean(entry.profile)
    );
  const legacySessionTitle = speech.topic?.trim();
  const isGenericLabel = ["dupla", "palestra", "workshop", "painel"].includes(
    legacySessionTitle?.toLocaleLowerCase("pt-BR") ?? ""
  );
  const isSequentialPresentations =
    speakers.length > 1 &&
    new Set(
      speakers.map(({ slot }) => formatDuration(slot.start, slot.end))
    ).size > 1;
  const title = isSequentialPresentations
    ? "Palestras em sequência"
    : speakers[0]?.profile.title?.trim() ||
      (!isGenericLabel && legacySessionTitle && legacySessionTitle.length <= 180
        ? legacySessionTitle
        : speakers[0]?.profile.tech) ||
      speakers[0]?.profile.name ||
      "Atividade";
  const fullTrackName = speech.track?.trim() || legacyTrackNames[speech.room];
  const trackLabel = fullTrackName
    ? compactTrackNames[fullTrackName.toLocaleLowerCase("pt-BR")] ??
      fullTrackName
    : "";
  const trackColor = trackColors[speech.room] ?? "#1a5fc9";
  const scheduleTime = formatDuration(scheduleStart, scheduleEnd);
  const speakerTime = formatDuration(
    speakers[0]?.slot.start ?? "",
    speakers[0]?.slot.end ?? ""
  );
  const sessionTime =
    !isSequentialPresentations && speakerTime !== scheduleTime
      ? speakerTime
      : "";
  const isGeneralSession =
    speakers.length === 0 &&
    (!speech.presenters || speech.presenters.length === 0);

  return (
    <article
      className={`${styles.session_card} ${
        isGeneralSession ? styles.general_session_card : ""
      }`}
      style={{ borderTopColor: trackColor }}
    >
      <div className={styles.session_meta}>
        {trackLabel && (
          <span
            className={styles.track_badge}
            style={{
              backgroundColor: trackColor,
              color: trackBadgeTextColors[speech.room] ?? "#ffffff",
            }}
            aria-label={`Trilha: ${fullTrackName}`}
            title={fullTrackName}
          >
            {trackLabel}
          </span>
        )}
        {sessionTime && (
          <span className={styles.session_duration}>{sessionTime}</span>
        )}
      </div>

      <h3 className={styles.session_title}>{title}</h3>

      {speakers.length > 0 && (
        <ul className={styles.speaker_list}>
          {speakers.map(({ slot, profile }, index) => {
            const person = (
              <>
                {profile.photo ? (
                  <Image
                    className={styles.speaker_avatar}
                    src={profile.photo}
                    alt=""
                    width={38}
                    height={38}
                    loading="lazy"
                    decoding="async"
                    unoptimized
                  />
                ) : (
                  <span className={styles.speaker_avatar_placeholder}>
                    {profile.name?.trim().charAt(0) || "?"}
                  </span>
                )}
                <span className={styles.speaker_details}>
                  <span className={styles.speaker_name}>{profile.name}</span>
                  {profile.companyTitle && (
                    <span className={styles.speaker_role}>
                      {profile.companyTitle}
                    </span>
                  )}
                  {!isSequentialPresentations && profile.tech && (
                    <span className={styles.speaker_topic}>
                      {profile.tech}
                    </span>
                  )}
                </span>
              </>
            );
            const time = formatDuration(slot.start, slot.end);

            if (isSequentialPresentations) {
              return (
                <li
                  className={styles.speaker_presentation}
                  key={`${profile.id ?? profile.name}-${slot.start}-${index}`}
                >
                  <div className={styles.presentation_heading}>
                    <h4 className={styles.presentation_title}>
                      {profile.title || profile.name}
                    </h4>
                    {time && (
                      <span className={styles.speaker_time}>{time}</span>
                    )}
                  </div>
                  {profile.tech && (
                    <p className={styles.presentation_topic}>{profile.tech}</p>
                  )}
                  <div className={styles.speaker}>{person}</div>
                </li>
              );
            }

            return (
              <li
                className={styles.speaker}
                key={`${profile.id ?? profile.name}-${slot.start}-${index}`}
              >
                {person}
                {time && time !== scheduleTime && time !== sessionTime ? (
                  <span className={styles.speaker_time}>{time}</span>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}

      {speech.presenters && speech.presenters.length > 0 && (
        <div className={styles.presenter_list}>
          <span className={styles.presenter_label}>Participação</span>
          <span>{speech.presenters.join(", ")}</span>
        </div>
      )}

      {isGeneralSession && (
        <span className={styles.general_session}>Atividade do evento</span>
      )}
    </article>
  );
};

export default ScheduleCard;
