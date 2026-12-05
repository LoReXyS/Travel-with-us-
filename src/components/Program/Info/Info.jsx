import styles from './Info.module.css';

export default function Info() {
  return (
    <div className={styles.info}>
      <h2 className={styles.title}>Your all-in-one travel app.</h2>

      <p className={styles.subtitle}>
        Book flights, hotels, trains & rental cars anywhere in the world in just
        seconds. Get real-time flight updates, travel info, exclusive deals, and
        30% more Trip Coins only on the app!
      </p>
    </div>
  );
}
