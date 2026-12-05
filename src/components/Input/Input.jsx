import styles from './Input.module.css';
import Group from './imgs/Group.png';
import fontisto from './imgs/fontisto_male.png';
export default function Input() {
  return (
    <>
      <form className={styles.form}>
        <input
          className={styles.input}
          type="text"
          placeholder="Search destinations, hotels"
        />
        <div className={styles.chekIn}>
          <img src={Group} alt="" />
          <p>Check in</p>
        </div>
        <div className={styles.checkOut}>
          <img src={Group} alt="" />
          <p>Check out</p>
        </div>
        <div className={styles.guests}>
          <img src={fontisto} alt="" />
          <p>Guests</p>
        </div>
        <button className={styles.searchButton}>Search</button>
      </form>
    </>
  );
}
