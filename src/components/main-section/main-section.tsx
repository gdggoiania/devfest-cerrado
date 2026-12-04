import React from "react";
import styles from "./main.module.css";

const MainSection: React.FC = () => {
  return (
    <section id="about" className={styles.Container}>
      <div className={styles.TextContainer}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.BackgroundImage}
          src="/fotoEncontroDevfest2023.webp"
          alt=""
          width={1200}
          height={738}
          fetchPriority="high"
        />
        <span className={styles.eyebrow}>Tecnologia, comunidade e inovação</span>
        <h1 className={styles.Title}>O que é o DevFest Cerrado?</h1>
        <p className={styles.Description}>
          O DevFest é um evento de tecnologia, sem fins lucrativos, organizado
          pelas comunidades do Google Developers Groups (GDG) em todo o mundo,
          visando a troca de conhecimentos e o fomento tecnológico regional. O
          DevFest Cerrado é uma das edições brasileiras, organizado por
          pessoas voluntárias da comunidade do Google Developers Groups
          Goiânia (GDG Goiânia). Realizado desde 2014, é considerado uma das
          melhores conferências sobre tecnologias Google da América Latina. O
          evento também inclui palestras e atividades sobre uma ampla
          variedade de tópicos tecnológicos, abrangendo todos os níveis de
          conhecimento.
        </p>
      </div>
    </section>
  );
};

export default MainSection;
