import styles from './Header.module.css';
export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.logo}>trxvl.</h2>
          <nav className={styles.nav}>
            <ul className={styles.navList}>
              <li className={styles.navItem}>
                <a href="" className={styles.aItem}>
                  Home
                </a>
              </li>
              <li className={styles.navItem}>
                <a href="" className={styles.aItem}>
                  Stays
                </a>
              </li>
              <li className={styles.navItem}>
                <a href="" className={styles.aItem}>
                  Flights
                </a>
              </li>
              <li className={styles.navItem}>
                <a href="" className={styles.aItem}>
                  Packages
                </a>
              </li>
              <li className={styles.navItemSignUp}>
                <a href="" className={styles.aItem}>
                  Sign Up
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
