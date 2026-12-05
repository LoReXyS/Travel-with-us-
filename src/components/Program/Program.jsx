import Info from './Info/Info';
import styles from './Program.module.css';
import img from './Img/iPhone.png';
import Link from './Link/Link';

export default function Program() {
  return (
    <section className={styles.program}>
      <div className={styles.container}>
        <div className={styles.content}>
          <img src={img} alt="Travel app" className={styles.image} />

          <div className={styles.text}>
            <Info />
            <Link />
          </div>
        </div>
      </div>
    </section>
  );
}
