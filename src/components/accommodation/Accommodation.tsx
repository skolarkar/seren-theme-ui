import React from "react";
import styles from "../../css/Accommodation.module.css";

interface Room {
  title: string;
  desc: string;
  features: string[];
  img: string;
}

const rooms: Room[] = [
  {
    title: "Deluxe Ocean View",
    desc: "Spacious room with panoramic ocean views, king-size bed, and private balcony.",
    features: ["King Bed", "Ocean View", "Private Balcony", "45 m²"],
    img: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100001281/deluxe_room_3f54d5b8.png",
  },
  {
    title: "Premium Suite",
    desc: "Luxurious suite with separate living area, stunning sea views, and premium amenities.",
    features: ["Living Area", "Sea View", "Luxury Bath", "75 m²"],
    img: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100001281/ocean_suite_a87e930f.png",
  },
];

const Accommodation: React.FC = () => {
  return (
    <section id="accommodation">
      <span className="kicker">Accommodation</span>
      <h2>Elegantly designed rooms and suites</h2>
      <p className="subtle">
        Breathtaking views and comfort, curated for a restful stay.
      </p>
      <div className="grid" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
        {rooms.map((room) => (
          <article key={room.title} className={`card ${styles.card}`}>
            <img className="img-cover" src={room.img} alt={room.title} />
            <div className={styles.body}>
              <h3>{room.title}</h3>
              <p className="subtle">{room.desc}</p>
              <ul className={styles.features}>
                {room.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Accommodation;
