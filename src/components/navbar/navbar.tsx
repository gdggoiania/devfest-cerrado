import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./navbar.module.css";

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className={styles.navbar} aria-label="Navegação principal">
      <div className={styles.logoContainer}>
        <Link href="/" aria-label="DevFest Cerrado — página inicial">
          <Image
            src="/devfestCerradoHorizontal.webp"
            width={200}
            height={34}
            alt="DevFest Cerrado"
            decoding="async"
            unoptimized
          />
        </Link>
      </div>
      <button
        type="button"
        className={`${styles.menuToggle} ${isMenuOpen ? styles.menuOpen : ""}`}
        aria-expanded={isMenuOpen}
        aria-controls="primary-navigation"
        aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
        onClick={() => setIsMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>
      <ul
        id="primary-navigation"
        className={`${styles.navItems} ${isMenuOpen ? styles.navItemsOpen : ""}`}
        onClick={() => setIsMenuOpen(false)}
      >
        <li>
          <Link className={styles.navItem} href="/">
            Home
          </Link>
        </li>
        <li>
          <Link className={styles.navItem} href="/about">
            Sobre
          </Link>
        </li>
        <li>
          <Link className={styles.navItem} href="/speakers">
            Palestrantes
          </Link>
        </li>
        <li>
          <Link className={styles.navItem} href="/#schedule">
            Agenda
          </Link>
        </li>
        <li>
          <Link className={styles.navItem} href="/sponsors">
            Patrocinadores
          </Link>
        </li>
        <li>
          <Link
            className={`${styles.navItem} ${styles.navItemRegister}`}
            href="/#tickets"
          >
            Inscreva-se
          </Link>
        </li>
      </ul>
    </nav>
  );
};
