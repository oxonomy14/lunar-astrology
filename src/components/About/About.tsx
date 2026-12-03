import Image from 'next/image';
import Link from 'next/link';

import styles from './About.module.css';

export default function About() {
  return (
    <section className={styles.about} id="about">
      <div className={styles.container}>
        <p className={styles.eyebrow}>Про мене - Яніна Чонгар</p>
        <div className={styles.aboutWrapper}>
          <div className={styles.imageWrapper}>
            <Image
              src="/images/astrologer.webp"
              alt="астролог Яніна Чонгар"
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              className={styles.image}
            />

            <span className={styles.imageLabel}>LUNARI · ASTROLOGY</span>
          </div>

          <div className={styles.content}>
            <h2 className={styles.title}>
              Астрологія починається з пізнання себе
            </h2>

            <p className={styles.description}>
              Астрологія для мене — це можливість глибше зрозуміти себе, свої
              особливості та життєві закономірності.
            </p>

            <p className={styles.description}>
              У своїй роботі я прагну зробити складні астрологічні концепції
              зрозумілими та допомогти кожній людині побачити нові перспективи.
            </p>

            <p className={styles.quote}>
              Мій підхід — це уважність до індивідуальності, глибина аналізу та
              повага до особистого вибору людини.
            </p>

            <Link href="#contacts" className={styles.button}>
              Записатися на консультацію
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
