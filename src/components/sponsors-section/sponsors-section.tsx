import _sponsors from "../../hooks/useSponsors";
import _supports from "../../hooks/userSupports";
import { Sponsor } from "models/sponsor";
import { SponsorLevel } from "models/sponsor-level";
import SponsorCard from "./sponsor-card";
import styles from "./sponsors.module.css";
import site from "../../styles/site.module.css";

const SPONSORS_LIST: string[] = [
  "superior",
  "diamond",
  "golden",
  "silver",
  "bronze",
  "ruby",
  "ametista",
  "support",
  "staff",
  "companies",
  "partners",
];

interface SponsorsSectionProps {
  sponsors: { [key: string]: SponsorLevel };
}

const SponsorsSection: React.FC<Partial<SponsorsSectionProps>> = ({
  sponsors: sponsorData,
}) => {
  const sponsors = (sponsorData ?? _sponsors) as Record<
    string,
    Partial<SponsorLevel>
  >;

  const mapSponsorCard = (sponsor: Sponsor) => {
    if (sponsor.logo) {
      return (
        <div key={sponsor.id ?? sponsor.name}>
          <SponsorCard {...sponsor} />
        </div>
      );
    }

    return null;
  };

  const mapSponsorLevel = (
    sponsorLevel: Partial<SponsorLevel> | undefined,
    isStaff: boolean
  ) => {
    const items = sponsorLevel?.items;
    const name = sponsorLevel?.name;
    if (!items?.length || !name) return null;

    return (
      <div className={styles.SponsorContainer} key={name}>
        <h3 className={styles.level_title}>{name}</h3>
        <div className={isStaff ? styles.StaffWrapper : styles.SponsorWrapper}>
          {items.map(mapSponsorCard)}
        </div>
      </div>
    );
  };

  return (
    <div className={styles.Container}>
      <div id="sponsors">
        <header className={site.section_header}>
          <span className={site.eyebrow}>Parcerias que fazem acontecer</span>
          <h2 className={site.section_title}>Patrocinadores</h2>
          <p className={site.section_intro}>
            Estas são as empresas que nos ajudaram a fazer este evento acontecer!
          </p>
        </header>

        {SPONSORS_LIST.map((el) =>
          mapSponsorLevel(sponsors[el], el === "staff")
        )}

        <h2 className={styles.organization_title}>Organização</h2>

        <div
          className={`${styles.SponsorWrapper} ${styles.OrganizationWrapper}`}
        >
          {_supports.items.map(mapSponsorCard)}
        </div>
      </div>
    </div>
  );
};

export default SponsorsSection;
