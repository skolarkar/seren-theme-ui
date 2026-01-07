import React from "react";
import styles from "../../css/About.module.css";

const About: React.FC = () => {
  return (
    <section id="about" className={styles.wrap}>
      <span className="kicker">About Us</span>
      <h2>Unparalleled escape along pristine coastline</h2>
      <p className="subtle">
        Since opening our doors, we’ve been dedicated to exceptional experiences
        that combine luxury, comfort, and natural beauty. Our team curates every
        detail so your stay feels effortless and extraordinary.
      </p>

      <div className={styles.benefits}>
        <div className={styles.benefit}>
          <h4>Complimentary WiFi</h4>
          <span className="subtle">
            High-speed internet throughout the resort
          </span>
        </div>
        <div className={styles.benefit}>
          <h4>Private Beach Access</h4>
          <span className="subtle">Exclusive beachfront for guests</span>
        </div>
        <div className={styles.benefit}>
          <h4>24/7 Concierge</h4>
          <span className="subtle">Always here to assist you</span>
        </div>
      </div>
    </section>
  );
};

export default About;
