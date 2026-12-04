import HomeHeader from "../components/headers/home-header";
import BaseLayout from "../layouts/base-layout";
import MainSection from "components/main-section/main-section";
import SpeakersSection from "../components/speakers-section/speakers-section";
import { Speaker } from "models/speaker";
import ScheduleSection from "components/schedule-section/schedule-section";
import { Schedule } from "models/schedule";
import SponsorsSection from "components/sponsors-section/sponsors-section";
import TicketsSection from "components/tickets-section/tickets-section";
import LocationSection from "components/location-section/location-section";
import styles from "../styles/site.module.css";
import { getEventContentForBuild } from "helpers/event-content";

interface HomePageProps {
  speakers: Speaker[];
  schedule: Schedule[];
}

const Home = ({ speakers, schedule }: HomePageProps) => {
  return (
    <div className={styles.home_page}>
      <HomeHeader />
      <MainSection />
      <section className={styles.home_section}>
        <SpeakersSection speakers={speakers} />
      </section>
      <section className={styles.home_section_alt}>
        <ScheduleSection speakers={speakers} schedule={schedule} />
      </section>
      <section className={styles.home_section}>
        <TicketsSection />
      </section>
      <section className={styles.home_section_alt}>
        <LocationSection />
      </section>
      <section className={styles.home_section}>
        <SponsorsSection />
      </section>
    </div>
  );
};

export async function getStaticProps() {
  const content = await getEventContentForBuild();
  return {
    props: {
      speakers: content.speakers,
      schedule: content.schedule,
    },
  };
}

Home.layout = BaseLayout;

export default Home;
