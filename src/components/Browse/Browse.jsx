import styles from './Browse.module.css';
import Items from './Items/Items';
import Plan from './Plan/Plan';
export default function Browse() {
  return (
    <>
      <section className={styles.browse}>
        <div className={styles.container}>
          <h2 className={styles.title}>Browse by property type</h2>
          <Items />
          <Plan />
        </div>
      </section>
    </>
  );
}
