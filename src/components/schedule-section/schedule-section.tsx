import React, { useState } from "react";
import { Speaker } from "models/speaker";
import { Schedule } from "models/schedule";
import ScheduleCard from "./schedule-card";
import ScheduleTime from "./schedule-time";
import styles from "./schedule.module.css";

interface ScheduleSectionProps {
  speakers: Speaker[];
  schedule: Schedule[];
}

const ScheduleSection: React.FC<ScheduleSectionProps> = ({
  speakers,
  schedule,
}) => {
  const [expandedSlot, setExpandedSlot] = useState<number | null>(0);

  if (schedule.length === 0) return null;

  return (
    <section aria-labelledby="schedule-title" className={styles.schedule} id="schedule">
      <header className={styles.section_header}>
        <span className={styles.section_eyebrow}>Planeje seu dia</span>
        <h2 className={styles.title} id="schedule-title">
          Agenda
        </h2>
        <p className={styles.section_description}>
          Ideias, pessoas e tecnologia em várias trilhas.
        </p>
      </header>

      <div className={styles.schedule_list}>
        {schedule.map((slot, slotIndex) => {
          const speeches = slot.speeches ?? [];
          const isExpanded = expandedSlot === slotIndex;
          const contentId = `schedule-slot-${slotIndex}`;

          return (
            <section
              aria-label={`Agenda das ${slot.start ?? ""} às ${slot.end ?? ""}`}
              className={styles.schedule_slot}
              data-expanded={isExpanded}
              key={`${slot.start}-${slot.end}-${slotIndex}`}
            >
              <ScheduleTime
                contentId={contentId}
                endTime={slot.end}
                expanded={isExpanded}
                initialTime={slot.start}
                onToggle={() =>
                  setExpandedSlot(isExpanded ? null : slotIndex)
                }
                sessionCount={speeches.length}
              />
              <div
                className={styles.slot_sessions}
                data-session-count={speeches.length}
                id={contentId}
              >
                {speeches.map((speech, speechIndex) => (
                  <ScheduleCard
                    allSpeakers={speakers}
                    key={`${slot.start}-${speech.room}-${speechIndex}`}
                    scheduleEnd={slot.end}
                    scheduleStart={slot.start}
                    speech={speech}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
};

export default ScheduleSection;
