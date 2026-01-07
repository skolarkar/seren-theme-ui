import React from "react";
import styles from "../../css/Hero.module.css";

const heroImg: string =
  "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100001281/resort_hero_a1ec519f.png";

const Hero: React.FC = () => {
  return (
    <section id="book" className={styles.hero}>
      <div className={styles.content}>
        <span className="kicker">Serene Shores</span>
        <h1>Your Paradise Awaits</h1>
        <p className="subtle">
          Discover breathtaking views and unparalleled comfort along pristine
          coastline.
        </p>
        <div className={styles.actions}>
          <a className="button" href="#contact">
            Reserve Your Stay
          </a>
        </div>
      </div>
      <div className={styles.media}>
        <img className="img-cover" src={heroImg} alt="Serene Shores Resort" />
      </div>
    </section>
  );
};

export default Hero;
