import styles from './Items.module.css';
import img1 from './Imgs/img1.png';
import img2 from './Imgs/img2.png';
import img3 from './Imgs/img3.png';
import img4 from './Imgs/img4.png';

export default function Items() {
  return (
    <>
      <ul className={styles.list}>
        <li className={styles.item}>
          <img src={img1} alt="" className={styles.image} />
          <div>
            <h3 className={styles.title}>India</h3>
            <p className={styles.description}>Travel community</p>
            <p className={styles.description}>155,073 travelers</p>
          </div>
        </li>
        <li className={styles.item}>
          <img src={img2} alt="" className={styles.image} />
          <div>
            <h3 className={styles.title}>Travel Talk</h3>
            <p className={styles.description}>Travel community</p>
            <p className={styles.description}>155,073 travelers</p>
          </div>
        </li>
        <li className={styles.item}>
          <img src={img3} alt="" className={styles.image} />
          <div>
            <h3 className={styles.title}>Beach</h3>
            <p className={styles.description}>Travel community</p>
            <p className={styles.description}>155,073 travelers</p>
          </div>
        </li>
        <li className={styles.item}>
          <img src={img4} alt="" className={styles.image} />
          <div>
            <h3 className={styles.title}>Mountains</h3>
            <p className={styles.description}>Travel community</p>
            <p className={styles.description}>155,073 travelers</p>
          </div>
        </li>
      </ul>
    </>
  );
}
