/* eslint-disable @next/next/no-img-element */
import React from "react";
import { Col, Row } from "reactstrap";
import { Speaker } from "models/speaker";
import styles from "./schedule.module.css";

interface ScheduleCardProps extends Speaker {
  lgValue: number;
  allSpeakers: Array<Speaker>;
  room?: string;
  track?: string;
  presenters?: string[];
  speakers?: {
    topic?: string;
    speaker_id?: number | string;
    start: string;
    end: string;
  }[];
}

const pathHtml = (name: string, path: string, pathStyle: string) => {
  return (
    <div className={`${styles.path_div} ${pathStyle}`}>
      {/*<Image
            unoptimized
            className={styles.card_path_icon}
            src={path}
            height="15px"
            width="15px"
        />*/}
      <span>{name}</span>
    </div>
  );
};

const renderPath = (path?: string, track?: string) => {
  if (track) {
    const colorByPath: Record<string, string> = {
      "1": styles.path_1_color,
      "2": styles.path_2_color,
      "3": styles.path_3_color,
      "4": styles.path_4_color,
      "5": styles.path_5_color,
      "6": styles.path_5_color,
    };
    return pathHtml(
      `Trilha: ${track}`,
      `/${path}.png`,
      colorByPath[path ?? ""] ?? styles.path_default_color
    );
  }

  switch (path) {
    case "1":
      return pathHtml(
        "Trilha: IA Generativa e Agentes",
        `/${path}.png`,
        styles.path_1_color
      );
    case "2":
      return pathHtml(
        "Trilha: Cloud, Dados e IA Aplicada",
        `/${path}.png`,
        styles.path_2_color
      );
    case "3":
      return pathHtml(
        "Trilha: Segurança e DevOps",
        `/${path}.png`,
        styles.path_3_color
      );
    case "4":
      return pathHtml(
        "Trilha: Engenharia de Software, Produto e Agtech",
        `/${path}.png`,
        styles.path_4_color
      );
    case "5":
      return pathHtml(
        "Trilha: UX/UI e Carreira",
        `/${path}.png`,
        styles.path_5_color
      );
    case "6":
      return pathHtml(
        "Workshops",
        `/${path}.png`,
        styles.path_5_color
      );
    default:
      return pathHtml(
        "",
        `/${path}.png`,
        styles.path_default_color
      );
  }
};

const ScheduleCard: React.FC<ScheduleCardProps> = (props) => {
  const allSpeakers = props.allSpeakers;
  const getPillColor = (tech: string) => {
    switch (tech) {
      case "Carreira":
        return "primary";
      case "Machine Learning":
        return "secondary";
      case "Web":
        return "danger";
      case "UI/UX":
        return "info";
      case "Infra/Devops":
        return "warning";
      default:
        return "success";
    }
  };

  const getBoderColor = (tech: string) => {
    switch (tech) {
      case "1":
        return "var(--green)";
      case "2":
        return "var(--blue)";
      case "3":
        return "var(--yellow)";
      case "4":
        return "var(--red)";
      case "5":
        return "var(--gray)";
      default:
        return "var(--white)";
    }
  };
  const renderPresenters = () =>
    props.presenters?.length ? (
      <p>Participantes (sem perfil no site): {props.presenters.join(", ")}</p>
    ) : null;

  return (
    <>
      {props.speakers && (
        <Col xxl={props.lgValue} sm={12} className={styles.card_text}>
          <Row className={styles.card_content}>
            <div className={styles.path_wrapper}>
              {props.room && renderPath(props.room, props.track)}
            </div>

            {props.speakers.map((spk, index) => {
              const speak = allSpeakers.find(
                (obj) => obj.id === spk.speaker_id
              );
              if (!speak) {
                return (
                  <div key={`${spk.speaker_id}-${index}`}>
                    <span>{props.topic}</span>
                  </div>
                );
              }
              return (
                <div key={index}>
                  <Row className={styles.card_title}>
                    <div>
                      {speak ? (
                        <span className={styles.margin_right_15}>
                          {speak.title}
                        </span>
                      ) : (
                        <span className={styles.margin_right_15}></span>
                      )}
                    </div>
                  </Row>
                  <Row className={styles.card_time}>
                    <div className={styles.duration}>
                      <span>{spk.start}</span>
                      <span className={`${styles.timeSeparator}`}>-</span>
                      <span className={styles.opacity60}>{spk.end}</span>
                    </div>
                  </Row>

                  {speak ? (
                    <p style={{ marginTop: "5px", fontSize: "16px" }}>
                      {speak.topic}
                    </p>
                  ) : (
                    <></>
                  )}
                  {speak && speak.photo && (
                    <Row className={styles.display_inline_block}>
                      <div className={styles.div_wrapper}>
                        <img
                          className={styles.card_image}
                          src={`${speak.photo}`}
                          alt={`Foto ${speak.name}`}
                          height="40px"
                          width="40px"
                        />
                        <div className={styles.card_speaker_info_content}>
                          <p>{speak.name}</p>

                          {speak.community && (
                            <p className={styles.gde}>{speak.community}</p>
                          )}
                          <p
                            className={styles.card_speaker_tech}
                          >{`${speak.tech}`}</p>
                        </div>
                      </div>
                    </Row>
                  )}
                  {props.speakers && props.speakers.length > 1 && index == 0 ? (
                    <hr style={{ width: "100%", margin: "10px 0px" }}></hr>
                  ) : (
                    <></>
                  )}
                </div>
              );
            })}
            {renderPresenters()}
          </Row>
        </Col>
      )}
      {!props.speakers && (
        <Col xxl={props.lgValue} sm={12} className={styles.card_text}>
          <Row className={styles.card_content}>
            <div className={styles.path_wrapper}>
              {(props.path || props.room) &&
                renderPath(props.path ?? props.room, props.track)}
            </div>
            <Row className={styles.card_title}>
              <div>
                <span className={styles.margin_right_15}>{props.topic}</span>
              </div>
            </Row>
            {renderPresenters()}
            {props.photo && (
              <Row className={styles.display_inline_block}>
                <div className={styles.div_wrapper}>
                  <img
                    className={styles.card_image}
                    src={`/speakers/${props.photo}`}
                    alt={`Foto ${props.name}`}
                    height="40px"
                    width="40px"
                  />
                  <div className={styles.card_speaker_info_content}>
                    <h5>{props.name}</h5>

                    {props.community && (
                      <p className={styles.gde}>{props.community}</p>
                    )}
                    <p
                      className={styles.font_size_14}
                    >{`${props.companyTitle}`}</p>
                  </div>
                </div>
              </Row>
            )}
          </Row>
        </Col>
      )}
    </>
  );
};

export default ScheduleCard;
