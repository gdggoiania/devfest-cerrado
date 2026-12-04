import React, { useState, useEffect } from "react";
import Image from "next/image";
import configValues from "helpers/config";
import { changeTimeZone, calcDateDistance } from "helpers/date";
import styles from "./home-header.module.css";

const DATE_DISTANCE_LABELS: Record<string, string> = {
  days: "Dias",
  hours: "Horas",
  minutes: "Minutos",
  seconds: "Segundos",
};

const HomeHeader: React.FC = ({}) => {
  const [_dateDistance, _setDateDistance] = useState({
    distance: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  } as Record<string, number>);

  useEffect(() => {
    const _interval = setInterval(function () {
      const _result = calcDateDistance(
        changeTimeZone(configValues.eventDate, "America/Sao_Paulo")
      );

      if (_result.distance < 0) {
        clearInterval(_interval);
        return;
      }

      _setDateDistance(_result);
    }, 1000);

    return () => {
      clearInterval(_interval);
    };
  }, []);

  return (
    <header>
      <section className={styles.HeaderContainer}>
        <Image
          src="/devfestCerradoHorizontal.webp"
          alt="DevFest Cerrado"
          width={741}
          height={127}
          unoptimized
          priority
          fetchPriority="high"
        />

        <div className={styles.RegisterContainer}>
          <a
            className={styles.RegisterButton}
            href={configValues.eventLinkRegistrationUrl}
            target="_blank"
            rel="noreferrer"
          >
            <span>&lt; INSCREVA-SE &gt;</span>
          </a>
        </div>
      </section>

      <section className={styles.Counter}>
        <ul className={styles.CounterList}>
          {Object.keys(DATE_DISTANCE_LABELS).map((key) => (
            <li className={styles.CounterListItem} key={key}>
              <span className={styles.CounterListItem__time}>
                {_dateDistance[key]}
              </span>
              {DATE_DISTANCE_LABELS[key]}
            </li>
          ))}
        </ul>
      </section>
    </header>
  );
};

export default HomeHeader;
