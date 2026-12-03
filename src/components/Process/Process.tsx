import styles from './Process.module.css';

const steps = [
  {
    number: '01',
    title: 'Заявка',
    description:
      'Ви залишаєте заявку та коротко описуєте питання, яке вас цікавить.',
  },
  {
    number: '02',
    title: 'Підготовка',
    description:
      'Ми узгоджуємо формат консультації та уточнюємо дату, час і місце народження.',
  },
  {
    number: '03',
    title: 'Консультація',
    description:
      'Детально розглядаємо вашу натальну карту та питання, з якими ви звернулися.',
  },
  {
    number: '04',
    title: 'Нові орієнтири',
    description:
      'Ви отримуєте структуроване розуміння ситуації та можливих напрямків подальшого розвитку.',
  },
];

export default function Process() {
  return (
    <section className={styles.process} id="process">
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>ЕТАПИ РОБОТИ</p>

          <h2 className={styles.title}>Як проходить консультація</h2>

          <p className={styles.description}>
            Від першого звернення до глибшого розуміння себе — простий та
            зрозумілий процес.
          </p>
        </div>

        <ul className={styles.list}>
          {steps.map((step, index) => (
            <li className={styles.step} key={step.number}>
              <div className={styles.stepHeader}>
                <span className={styles.number}>{step.number}</span>

                {index !== steps.length - 1 && (
                  <span className={styles.line} aria-hidden="true" />
                )}
              </div>

              <div className={styles.stepContent}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
