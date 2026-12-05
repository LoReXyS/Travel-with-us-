import styles from './Items.module.css';

import img1 from './Imgs/Hotel.png';
import img2 from './Imgs/Apartments.png';
import img3 from './Imgs/Resorts.png';
import img4 from './Imgs/Villas.png';

const items = [
  { title: 'Hotels', image: img1 },
  { title: 'Apartments', image: img2 },
  { title: 'Resorts', image: img3 },
  { title: 'Villas', image: img4 },
];

export default function Items() {
  return (
    <section className={styles.container}>
      <ul className={styles.list}>
        {items.map(({ title, image }) => (
          <li
            key={title}
            className={styles.item}
            style={{ backgroundImage: `url(${image})` }}
          >
            <p className={styles.title}>{title}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
