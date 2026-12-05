import Items from './Items/Items';
import styles from './Offers.module.css';
export default function Offers() {
  return (
    <>
      <section className={styles.offers}>
        <div className={styles.container}>
          <h2 className={styles.title}>Offers</h2>
          <Items />
        </div>
      </section>
    </>
  );
}
