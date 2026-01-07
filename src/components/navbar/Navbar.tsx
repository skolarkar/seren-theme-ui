import React from "react";
import styles from "../../css/Navbar.module.css";

const NavBar: React.FC = () => {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brand}>SERENE SHORES</div>
        <nav className={styles.nav}>
          <a href="#accommodation">Accommodation</a>
          <a href="#dining">Dining</a>
          <a href="#gallery">Gallery</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
          <a href="#book" className={styles.cta}>
            Book Now
          </a>
        </nav>
      </div>
    </header>
  );
};

export default NavBar;
