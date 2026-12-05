import styles from './Photo.module.css';
import dataPhoto from '../../../data/dataPhoto.js';

export default function Photo() {
  return (
    <section className={styles.photo}>
      <div className={styles.container}>
        <ul className={styles.list}>
          {dataPhoto.map((item) => (
            <li className={styles.item} key={item.id}>
              <img src={item.image} alt={item.title} className={styles.image} />
              <p>{item.title}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
