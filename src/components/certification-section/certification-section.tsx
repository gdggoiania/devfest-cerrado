import React from "react";
import Script from "next/script";
import BaseLayout from "../../layouts/base-layout";
import styles from "./certification.module.css";

const CertificationSection = () => {
  return (
    <section id="certificate" className={styles.container}>
        <h1 className={styles.Title}>Certificado</h1>
        <Script
          src="https://doity.com.br/js/box_inscricao.js"
          strategy="lazyOnload"
        />
        <iframe
          scrolling="0"
          id="iframe-inscricao"
          style={{width: "100%", height: "500px", border: "none"}}
          src="https://doity.com.br/dfc25/certificados?box=1"
          loading="lazy"
        />
        <p style={{textAlign: "center", color: "#666672", fontSize: "14px", fontWeight: "bolder"}}>
          Caso n&atilde;o encontre seu certificado{" "}
          <a target="_blank" href="https://doity.com.br/dfc25">
            clique aqui
          </a>
        </p>
    </section>
  );
};

CertificationSection.layout = BaseLayout;

export default CertificationSection;
