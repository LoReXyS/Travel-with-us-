import Categories from '../Categories/Categories';
import Photo from '../Categories/Photo/Photo';
import Input from '../Input/Input';
import styles from './Main.module.css';

export default function Main() {
  return (
    <section className={styles.main}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title}>The whole world awaits.</h1>
          <Input />
          <Categories />
          <Photo />
        </div>
      </div>
    </section>
  );
}
