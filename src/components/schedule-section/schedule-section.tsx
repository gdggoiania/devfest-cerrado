import React from "react";
import { Col, Container, Row } from "reactstrap";
import ScheduleCard from "./schedule-card";
import ScheduleTime from "./schedule-time";
import { Speaker } from "models/speaker";
import { Schedule } from "models/schedule";
import styles from "./schedule.module.css";

interface SpeakersSectionProps {
  speakers: Array<Speaker>;
  schedule: Array<Schedule>;
}

const ScheduleSection: React.FC<SpeakersSectionProps> = ({
  speakers,
  schedule,
}) => {
  return (
    <>
      {schedule.length > 0 && (
        <Container id="schedule">
          <div>
            <h1 className={styles.Title}>Agenda</h1>
          </div>
          {schedule.map((schedule, index) => {
            return (
              <Row key={`schedule-${index}`} className={styles.row_content}>
                <ScheduleTime
                  initialTime={schedule.start}
                  endTime={schedule.end}
                />
                <Col xxl={11} sm={12}>
                  <Row className={styles.height100p}>
                    {schedule.speeches?.map((speech, index) => {
                      const speaker = speakers.find(
                        (speakerObj) => speakerObj.id === speech.speaker_id
                      );
                      return (
                        <ScheduleCard
                          key={`speech-${schedule.start}-${schedule.end}-${index}`}
                          lgValue={12 / schedule.speeches.length}
                          allSpeakers={speakers}
                          {...speaker}
                          topic={speech.topic}
                          presenters={speech.presenters}
                          speakers={speech.speakers}
                          room={speech.room}
                          track={speech.track}
                        />
                      );
                    })}
                  </Row>
                </Col>
              </Row>
            );
          })}
        </Container>
      )}
    </>
  );
};

export default ScheduleSection;
