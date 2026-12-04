import React from "react";
import BaseLayout from "../layouts/base-layout";
import styles from "../styles/about.module.css";
import site from "../styles/site.module.css";

const About = () => {
  return (
    <article className={site.page_shell}>
      <header className={site.page_header}>
        <span className={site.eyebrow}>Quem somos</span>
        <h1 className={site.page_title}>O que é o DevFest Cerrado?</h1>
        <p className={site.page_intro}>
          O DevFest é um evento de tecnologia, sem fins lucrativos, organizado
          pelas comunidades do Google Developers Groups (GDG) em todo o mundo,
          visando a troca de conhecimentos e o fomento tecnológico regional. O
          DevFest Cerrado é uma das edições brasileiras, organizado por pessoas
          voluntárias da comunidade do Google Developers Groups Goiânia (GDG
          Goiânia). Realizado desde 2014, é considerado uma das melhores
          conferências sobre tecnologias Google da América Latina. O evento
          também inclui palestras e atividades sobre uma ampla variedade de
          tópicos tecnológicos, abrangendo todos os níveis de conhecimento.
        </p>
      </header>

      <section className={styles.content_section}>
        <h2 className={styles.section_title}>
          O DevFest Cerrado é uma combinação do que há de melhor nos eventos dos
          GDGs
        </h2>
        <p className={styles.pageDescription}>
          Realizado anualmente desde 2014, o DevFest Cerrado é uma combinação do
          que há de melhor nos eventos dos GDGs. O objetivo é criar um ambiente
          dinâmico e estimulante, onde as pessoas participantes possam não
          apenas absorver conhecimento, mas também interagir com palestrantes,
          colegas de área e experts do setor.
        </p>
      </section>

      <section className={styles.content_section}>
        <h2 className={styles.section_title}>
          O DevFest Cerrado é feito pela comunidade para a comunidade!{" "}
        </h2>
        <p className={styles.pageDescription}>
          Todo o trabalho realizado pelas pessoas integrantes da comunidade é
          realizado de forma voluntária, o que também se reflete na organização
          do DevFest. Isso significa que todo o valor arrecadado por meio de
          ingressos, patrocínios e parcerias é totalmente revertido para a
          realização do evento e todas as suas necessidades.{" "}
        </p>
      </section>

      <section className={styles.content_section}>
        <h2 className={styles.section_title}>O que esperar da edição?</h2>
        <ul className={styles.feature_list}>
          <li>Keynotes com palestrantes renomados no Brasil e exterior;</li>
          <li>Diversas palestras, divididas em trilhas simultâneas;</li>
          <li>Palestras com Google Experts e Googlers;</li>
          <li>Palestras com profissionais de comunidades de Goiás;</li>
          <li>
            Palestras com profissionais influenciadores de diversos outros
            estados;
          </li>
          <li>Conteúdos sobre diversos temas e tecnologias;</li>
          <li>Sorteio de brindes;</li>
          <li>
            Espaço Kids com oficinas de programação e brincadeiras para
            crianças;
          </li>
          <li>
            Café da manhã e coffee Break, respeitando as restrições alimentares
            de cada pessoa;
          </li>
          <li>Estandes de patrocinadores e grupos estudantis;</li>
          <li>
            Teremos uma sala preparada para pessoas com sensibilidade sensorial.
          </li>
        </ul>
      </section>
    </article>
  );
};

About.layout = BaseLayout;

export default About;
