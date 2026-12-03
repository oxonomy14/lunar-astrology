import Link from 'next/link';
import styles from './Pricing.module.css';

const services = [
  {
    number: '01',
    title: 'Натальна карта',
    question: 'Як я влаштований і що робить мене собою?',
    description:
      'Глибоке дослідження особистості, природних здібностей, внутрішніх потреб, сильних сторін та життєвого потенціалу.',
    duration: '90 хв',
    price: '4 000',
  },
  {
    number: '02',
    title: 'Прогностична астрологія',
    question: 'Які головні часові тренди мого життя?',
    description:
      'Аналіз актуальних і майбутніх життєвих періодів, важливих змін, можливостей та тенденцій розвитку.',
    duration: '60 хв',
    price: '3 000',
  },
  {
    number: '03',
    title: 'Особисті відносини',
    question: 'Як я будую стосунки з іншими?',
    description:
      'Дослідження особливостей партнерства, емоційних потреб, сценаріїв у стосунках та сумісності.',
    duration: '60 хв',
    price: '3 000',
  },
  {
    number: '04',
    title: 'Професійна реалізація',
    question: 'У чому мій професійний потенціал?',
    description:
      "Аналіз природних здібностей, професійних схильностей, сильних сторін та можливостей для кар'єрного розвитку.",
    duration: '60 хв',
    price: '3 000',
  },
  {
    number: '05',
    title: 'Дитяча астрологія',
    question: 'Як краще зрозуміти свою дитину?',
    description:
      'Дослідження природних особливостей дитини, її темпераменту, здібностей, емоційних потреб та індивідуальних особливостей розвитку.',
    duration: '60 хв',
    price: '3 000',
  },
  {
    number: '06',
    title: 'Фінанси',
    question: 'У чому мій фінансовий потенціал?',
    description:
      'Аналіз фінансових схильностей, ставлення до ресурсів, можливостей заробітку та індивідуальних особливостей матеріальної реалізації.',
    duration: '60 хв',
    price: '3 000',
  },
];

export default function Pricing() {
  return (
    <section className={styles.pricing} id="pricing">
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>ФОРМАТИ КОНСУЛЬТАЦІЙ</p>

          <h2 className={styles.title}>Оберіть свій формат зустрічі</h2>

          <p className={styles.description}>
            Кожна консультація — це індивідуальна робота з вашими запитами та
            особистою історією.
          </p>
        </div>

        <ul className={styles.list}>
          {services.map(service => (
            <li className={styles.card} key={service.number}>
              <div className={styles.cardHeader}>
                <span className={styles.number}>{service.number}</span>

                <span className={styles.duration}>{service.duration}</span>
              </div>

              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{service.title}</h3>

                <h4 className={styles.question}>{service.question}</h4>

                <p className={styles.cardDescription}>{service.description}</p>
              </div>

              <div className={styles.cardFooter}>
                <p className={styles.price}>
                  {service.price}
                  <span> грн</span>
                </p>

                <Link href="#contacts" className={styles.button}>
                  Записатися
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
