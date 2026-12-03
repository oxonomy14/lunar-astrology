import styles from './Testimonials.module.css';

const testimonials = [
  {
    initials: 'ОМ',
    name: 'Олена М.',
    service: 'Натальна карта',
    text: 'Консультація допомогла мені по-новому подивитися на себе, свої сильні сторони та життєві пріоритети. Дуже глибокий і цікавий досвід.',
  },
  {
    initials: 'АК',
    name: 'Анна К.',
    service: 'Особисті відносини',
    text: 'Я отримала відповіді на питання, які давно мене турбували. Особливо цінним було те, наскільки детально та зрозуміло пояснювалися всі аспекти.',
  },
  {
    initials: 'ІС',
    name: 'Ірина С.',
    service: 'Професійна реалізація',
    text: 'Допомогло структурувати думки, краще зрозуміти свої можливості та побачити нові напрямки для розвитку. Дякую за уважний підхід!',
  },
  {
    initials: 'МВ',
    name: 'Марія В.',
    service: 'Прогностична астрологія',
    text: 'Дуже сподобався індивідуальний підхід. Консультація була змістовною, делікатною та залишила багато матеріалу для роздумів.',
  },
];

export default function Testimonials() {
  return (
    <section className={styles.testimonials} id="testimonials">
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>ВІДГУКИ КЛІЄНТІВ</p>

          <h2 className={styles.title}>
            Що говорять ті, хто вже пройшов цей шлях
          </h2>

          <p className={styles.description}>
            Досвід людей, які довірили мені можливість глибше пізнати себе.
          </p>
        </div>

        <div className={styles.list}>
          {testimonials.map((item, index) => (
            <article className={styles.card} key={index}>
              <span className={styles.quote} aria-hidden="true">
                “
              </span>

              <p className={styles.text}>{item.text}</p>

              <div className={styles.author}>
                <div className={styles.avatar}>{item.initials}</div>

                <div className={styles.authorInfo}>
                  <h3>{item.name}</h3>
                  <span>{item.service}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
