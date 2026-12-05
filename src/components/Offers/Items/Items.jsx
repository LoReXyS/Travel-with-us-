import styles from '../Items/Items.module.css';
import img1 from './Imgs/image1.png';
import img2 from './Imgs/image2.png';
export default function Items() {
  return (
    <>
      <ul className={styles.list}>
        <li className={styles.item}>
          <img src={img1} alt="Domestic Flights" className={styles.image} />
          <div className={styles.content}>
            <p className={styles.title}>Domestic Flights</p>
            <h3 className={styles.subtitle}>
              Huge savings on flight with trxvl.
            </h3>
            <p className={styles.description}>
              Book domestic flights starting @ just ₹1459
            </p>
            <button className={styles.button}>Book Now</button>
          </div>
        </li>
        <li className={styles.item}>
          <img src={img2} alt="International Hotels" className={styles.image} />
          <div className={styles.content}>
            <p className={styles.title}>International Hotels</p>
            <h3 className={styles.subtitle}>
              Enjoy upto 20% off on International Hotels
            </h3>
            <p className={styles.description}>
              Make the most of this deal on your first booking with trxvl.
            </p>
            <button className={styles.button}>Book Now</button>
          </div>
        </li>
      </ul>
    </>
  );
}
