import React from "react";
import styles from "../../css/Dining.module.css";

interface Venue {
  title: string;
  detail: string;
}

const diningImg: string =
  "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100001281/restaurant_00c8ad74.png";

const venues: Venue[] = [
  { title: "Oceanview Restaurant", detail: "Breakfast, Lunch & Dinner" },
  { title: "Beach Bar & Lounge", detail: "Cocktails & Light Bites" },
  { title: "Private Beach Dining", detail: "Romantic Sunset Experiences" },
];

const Dining: React.FC = () => {
  return (
    <section id="dining" className={styles.wrap}>
      <div className={styles.text}>
        <span className="kicker">Dining Experience</span>
        <h2>Exquisite culinary delights by the sea</h2>
        <p className="subtle">
          Masterful dishes using the freshest local ingredients, paired with
          stunning ocean views.
        </p>
        <div className={styles.venues}>
          {venues.map((v) => (
            <div key={v.title} className={styles.venue}>
              <h4>{v.title}</h4>
              <span className="subtle">{v.detail}</span>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.media}>
        <img className="img-cover" src={diningImg} alt="Dining" />
      </div>
    </section>
  );
};

export default Dining;
