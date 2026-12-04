import TicketCard from "./ticket-card";
import Script from "next/script";
import { useState } from "react";
import { TicketBatch } from "models/ticket-batch";
import ticketList from "../../hooks/ticketBatches";
import styles from "./tickets.module.css";
import site from "../../styles/site.module.css";

const TicketsSection: React.FC = ({}) => {
  const [isDoityFormOpen, setDoityFormOpen] = useState(false);

  const mapTicketsBatch = (ticket: TicketBatch) => {
    const _classes = [styles.TicketItem];

    if (ticket.isOutOfSale()) _classes.push(styles.TicketItemOff);
    return (
      <li key={ticket.title} className={_classes.join(" ")}>
        <TicketCard ticket={ticket}></TicketCard>
      </li>
    );
  };

  return (
    <section id="tickets" className={site.section_shell}>
      <header className={site.section_header}>
        <span className={site.eyebrow}>Garanta seu lugar</span>
        <h2 className={site.section_title}>Ingressos</h2>
      </header>
      <div className={styles.ticket_content}>
        <details
          onToggle={(event) => setDoityFormOpen(event.currentTarget.open)}
        >
          <summary className={styles.summaryDoity}>
            🔗 Clique aqui para se inscrever diretamente pelo formulário do
            Doity ou utilize o botão &apos;Comprar&apos; abaixo!
          </summary>
          {isDoityFormOpen && (
            <>
              <Script
                src="https://doity.com.br/js/box_inscricao.js"
                strategy="lazyOnload"
              />
              <iframe
                scrolling="0"
                id="iframe-inscricao"
                className={styles.widget_frame}
                title="Formulário de inscrição do DevFest Cerrado"
                src="https://doity.com.br/devfest-cerrado-2026/passo1?box=1"
                loading="lazy"
              ></iframe>
              <p className={styles.ticket_fallback}>
                Caso não consiga fazer a inscrição
                <a
                  target="_blank"
                  rel="noreferrer"
                  href="https://doity.com.br/devfest-cerrado-2026"
                >
                  clique aqui
                </a>
              </p>
            </>
          )}
        </details>
        <div>
          <ul className={styles.TicketsList}>
            {ticketList.map(mapTicketsBatch)}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default TicketsSection;
