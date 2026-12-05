import styles from './Connect.module.css';
import Items from './Items/Items';

export default function Connect() {
  return (
    <>
      <section className={styles.connect}>
        <div className={styles.container}>
          <h2 className={styles.title}>
            Connect with other travelers in our community
          </h2>
          <Items />
        </div>
      </section>
    </>
  );
}
