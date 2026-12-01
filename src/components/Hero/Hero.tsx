
import Image from "next/image";
import Header from "../Header/Header";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <Image
        src="/images/lunar-hero-v2.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className={styles.background}
      />

      <div className={styles.overlay} />

      <Header />

      <div className={styles.container}>
        <p className={styles.eyebrow}>
          АСТРОЛОГІЯ · САМОПІЗНАННЯ
        </p>

        <h1 className={styles.title}>
          Ваш
          <br />
          астрологічний
          <br />
          компас
        </h1>

        <p className={styles.description}>
          Астрологічні консультації, натальні карти
          та прогнози для важливих етапів життя.
        </p>

        <a href="#contacts" className={styles.cta}>
          Записатися на консультацію
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
