'use client';

import { useState } from 'react';
import styles from './Contacts.module.css';

const services = [
  'Натальна карта',
  'Прогностична астрологія',
  'Особисті відносини',
  'Професійна реалізація',
  'Дитяча астрологія',
  'Фінанси',
];

export default function Contacts() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className={styles.contacts} id="contacts">
      <div className={styles.container}>
        <div className={styles.wrapper}>
          {/* INTRO */}

          <div className={styles.content}>
            <p className={styles.eyebrow}>БУДЕМО НА ЗВ'ЯЗКУ</p>

            <h2 className={styles.title}>
              Почніть шлях до кращого розуміння себе
            </h2>

            <p className={styles.description}>
              Залиште заявку на консультацію, і ми обговоримо ваш запит, оберемо
              відповідний формат та узгодимо зручний час зустрічі.
            </p>

            <div className={styles.contactInfo}>
              <p className={styles.contactLabel}>Є запитання перед записом?</p>

              <p className={styles.contactText}>
                Напишіть мені, і я допоможу визначитися з форматом консультації.
              </p>
            </div>
          </div>

          {/* FORM */}

          <div className={styles.formWrapper}>
            <h3 className={styles.formTitle}>Запис на консультацію</h3>

            <p className={styles.formDescription}>
              Заповніть форму, щоб залишити заявку.
            </p>

            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.field}>
                <label htmlFor="name">Ваше ім'я</label>

                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Як до вас звертатися?"
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="contact">Телефон або месенджер</label>

                <input
                  type="text"
                  id="contact"
                  name="contact"
                  placeholder="+380 або @username"
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="service">Оберіть консультацію</label>

                <select id="service" name="service" defaultValue="" required>
                  <option value="" disabled>
                    Оберіть напрямок
                  </option>

                  {services.map(service => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.field}>
                <label htmlFor="message">Ваше запитання (необов'язково)</label>

                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Розкажіть, що вас цікавить..."
                />
              </div>

              <div className={styles.consent}>
                <label className={styles.consentLabel}>
                  <input type="checkbox" name="privacy" required />

                  <span>
                    Я погоджуюся на обробку моїх персональних даних відповідно
                    до{' '}
                    <a href="/privacy-policy" target="_blank">
                      Політики конфіденційності
                    </a>
                    .
                  </span>
                </label>
              </div>

              <button type="submit" className={styles.submit}>
                Залишити заявку
                <span aria-hidden="true">→</span>
              </button>

              {submitted && (
                <p className={styles.notice} role="status">
                  Форма поки працює в демонстраційному режимі. Для отримання
                  заявок потрібно підключити сервіс обробки даних.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
