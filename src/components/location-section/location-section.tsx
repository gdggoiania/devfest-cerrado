import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendar, faMapMarkerAlt } from "@fortawesome/free-solid-svg-icons";
import configValues from "helpers/config";
import styles from "./location.module.css";
import site from "../../styles/site.module.css";

const LocationSection: React.FC = () => {
  return (
    <section className={site.section_shell}>
      <header className={site.section_header}>
        <span className={site.eyebrow}>Venha viver essa experiência</span>
        <h2 className={site.section_title}>Local e data</h2>
      </header>
      <div className={styles.location_card}>
        <div className={styles.location_info}>
          <h3 className={styles.Subtitle}>
            <FontAwesomeIcon
              icon={faMapMarkerAlt}
              size="sm"
              color="var(--blue)"
            />
            {configValues.place}
          </h3>
          <p className={styles.Paragraph}>
            <FontAwesomeIcon icon={faCalendar} size="sm" color="var(--blue)" />
            {configValues.formattedDate}
          </p>
        </div>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3821.5098929372034!2d-49.280183124021256!3d-16.701391445943887!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x935ef135ffc04bdd%3A0xae4b03d3886b2287!2sEspa%C3%A7o%20Equatore!5e0!3m2!1spt-BR!2sbr!4v1789481169433!5m2!1spt-BR!2sbr"
          className={styles.map}
          title="Mapa do Espaço Equatore"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
};

export default LocationSection;
