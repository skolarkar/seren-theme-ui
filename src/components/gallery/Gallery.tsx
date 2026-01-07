import React from "react";
import styles from "../../css/Gallery.module.css";

interface GalleryItem {
  title: string;
  img: string;
}

const gallery: GalleryItem[] = [
  {
    title: "Infinity Pool",
    img: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100001281/pool_817d3bd9.png",
  },
  {
    title: "Beachfront Dining",
    img: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100001281/restaurant_00c8ad74.png",
  },
  {
    title: "Wellness Spa",
    img: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100001281/spa_f0cb33ba.png",
  },
];

const Gallery: React.FC = () => {
  return (
    <section id="gallery">
      <span className="kicker">Gallery</span>
      <h2>Explore the beauty of Serene Shores</h2>
      <div className={`${styles.grid} grid`}>
        {gallery.map((item) => (
          <figure key={item.title} className={`card ${styles.card}`}>
            <img className="img-cover" src={item.img} alt={item.title} />
            <figcaption className={styles.caption}>{item.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
