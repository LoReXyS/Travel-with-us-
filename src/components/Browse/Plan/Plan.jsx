import styles from './Plan.module.css';

export default function Plan() {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h2 className={styles.title}>Plan your trip with travel expert</h2>

        <p className={styles.description}>
          Our professional advisors can craft your perfect itinerary
        </p>
      </div>
    </section>
  );
}
