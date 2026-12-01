import styles from './Services.module.css';

export default function Services() {
  return (
    <section className={styles.services} id="services" aria-label="Послуги">
      <div className={styles.container}>
        <h2 className="sr-only">Особливості моїх послуг</h2>
        <ul className={styles.list}>
          <li className={styles.cardItem}>
            <div className={styles.iconWrapper}>
              <span className={styles.icon} aria-hidden="true">
                ☾
              </span>
            </div>
            <h3>Реалізація</h3>
            <p>
              Вибір професійного спрямування, зміна діяльності, пошук сильних
              сторін, розвиток кар'єри та розуміння найбільш відповідного
              формату реалізації.
            </p>
          </li>
          <li className={styles.cardItem}>
            <div className={styles.iconWrapper}>
              <span className={styles.icon} aria-hidden="true">
                ✧
              </span>
            </div>
            <h3>Відносини</h3>
            <p>
              Повторювані сценарії у відносинах, особливості партнерства,
              емоційні потреби, сумісність та труднощі у взаємодії.
            </p>
          </li>
          <li className={styles.cardItem}>
            <div className={styles.iconWrapper}>
              <span className={styles.icon} aria-hidden="true">
                ✳
              </span>
            </div>
            <h3>Фінанси</h3>
            <p>
              Фінансові сценарії, ставлення до ресурсів, способи заробітку,
              обмеження та сильні сторони у питаннях грошей та матеріальної
              стійкості.
            </p>
          </li>
          <li className={styles.cardItem}>
            <div className={styles.iconWrapper}>
              <span className={styles.icon} aria-hidden="true">
                ✳
              </span>
            </div>
            <h3>Життєві зміни</h3>
            <p>
              Періоди невизначеності, зміна роботи, переїзд, завершення
              відносин, початок нового етапу та інші ситуації, коли важливо
              побачити загальну картину.
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
