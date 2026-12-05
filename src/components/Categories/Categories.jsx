import styles from './Categories.module.css';
import categories from '../../data/data.js';

export default function Categories() {
  return (
    <section className={styles.categories}>
      <div className={styles.container}>
        <h2 className={styles.title}>Top categories</h2>

        <ul className={styles.list}>
          {categories.map((item) => (
            <li className={styles.item} key={item.id}>
              <img src={item.image} alt={item.title} />
              <p>{item.title}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
