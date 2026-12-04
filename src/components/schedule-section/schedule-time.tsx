import React from "react";
import styles from "./schedule.module.css";

interface ScheduleTimeProps {
  initialTime?: string;
  endTime?: string;
  sessionCount: number;
  expanded: boolean;
  contentId: string;
  onToggle: () => void;
}

const ScheduleTime: React.FC<ScheduleTimeProps> = ({
  initialTime,
  endTime,
  sessionCount,
  expanded,
  contentId,
  onToggle,
}) => {
  return (
    <>
      <div className={styles.desktop_time}>
        <span>{initialTime}</span>
        {endTime && <span className={styles.desktop_time_end}>{endTime}</span>}
      </div>
      <button
        aria-controls={contentId}
        aria-expanded={expanded}
        className={styles.mobile_time_toggle}
        onClick={onToggle}
        type="button"
      >
        <span className={styles.mobile_time_range}>
          <span>{initialTime}</span>
          {endTime && <span className={styles.mobile_time_end}>{endTime}</span>}
        </span>
        <span className={styles.mobile_time_summary}>
          {sessionCount} {sessionCount === 1 ? "sessão" : "sessões"}
        </span>
        <span aria-hidden="true" className={styles.accordion_icon} />
      </button>
    </>
  );
};

export default ScheduleTime;
