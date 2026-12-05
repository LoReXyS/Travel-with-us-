import { useState } from 'react';
import styles from './Link.module.css';
import google from './Img/google.png';
import apple from './Img/apple.png';

export default function Link() {
  const [activeMode, setActiveMode] = useState('mobile');
  const isMobile = activeMode === 'mobile';

  return (
    <div className={styles.download}>
      <div className={styles.form}>
        <div className={styles.tabs}>
          <button
            type="button"
            className={isMobile ? styles.active : styles.tab}
            aria-pressed={isMobile}
            onClick={() => setActiveMode('mobile')}
          >
            Mobile
          </button>
          <button
            type="button"
            className={isMobile ? styles.tab : `${styles.tab} ${styles.emailActive}`}
            aria-pressed={!isMobile}
            onClick={() => setActiveMode('email')}
          >
            Email
          </button>
        </div>

        <p className={styles.text}>
          {isMobile
            ? 'Enter your phone number to receive a text with a link to download the app.'
            : 'Enter your email address to receive a link to download the app.'}
        </p>

        <div className={styles.search}>
          <span className={isMobile ? styles.code : `${styles.code} ${styles.codeHidden}`}>
            +91
          </span>

          <input
            type={isMobile ? 'tel' : 'email'}
            placeholder={isMobile ? 'Mobile number' : 'Email address'}
            className={styles.input}
          />

          <button className={styles.button}>Search</button>
        </div>
      </div>

      <div className={styles.divider}>
        <span>or</span>
      </div>

      <div className={styles.stores}>
        <a href="#">
          <img src={google} alt="Google Play" />
        </a>

        <a href="#">
          <img src={apple} alt="App Store" />
        </a>
      </div>
    </div>
  );
}
