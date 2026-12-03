'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { LuPlay } from 'react-icons/lu';

import VideoModal from '../VideoModal/VideoModal';
import styles from './About.module.css';

const videoUrl =
  'https://res.cloudinary.com/dfoiy9rn5/video/upload/v1796327266/lunari-wellcom_ijuk0i.mp4';

export default function About() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <section className={styles.about} id="about">
      <div className={styles.container}>
        <p className={styles.eyebrow}>Про мене - Яніна Чонгар</p>

        <div className={styles.aboutWrapper}>
          <button
            type="button"
            className={styles.imageWrapper}
            onClick={() => setIsVideoOpen(true)}
            aria-label="Переглянути привітальне відео"
          >
            <Image
              src="/images/astrologer.webp"
              alt="астролог Яніна Чонгар"
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              className={styles.image}
            />

            <span className={styles.playButton}>
              <LuPlay />
            </span>

            <span className={styles.imageLabel}>LUNARI · ASTROLOGY</span>
          </button>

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

      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        videoUrl={videoUrl}
      />
    </section>
  );
}
