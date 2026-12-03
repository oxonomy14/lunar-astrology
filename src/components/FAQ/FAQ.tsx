'use client';

import { useState } from 'react';
import { LuPlus, LuMinus } from 'react-icons/lu';

import styles from './FAQ.module.css';

const questions = [
  {
    question: 'Що потрібно для астрологічної консультації?',
    answer:
      'Для побудови натальної карти необхідні дата, точний час та місце вашого народження. Також бажано заздалегідь сформулювати питання, які вас цікавлять.',
  },
  {
    question: 'Що робити, якщо я не знаю точного часу народження?',
    answer:
      'Якщо точний час народження невідомий, це варто обговорити перед консультацією. Залежно від ситуації можна розглянути можливість уточнення часу народження.',
  },
  {
    question: 'Як проходить консультація?',
    answer:
      'Консультація проходить онлайн у попередньо узгоджений час. Під час зустрічі ми розглядаємо вашу натальну карту та питання, з якими ви звернулися.',
  },
  {
    question: 'Чи можна поставити додаткові запитання під час консультації?',
    answer:
      'Так, консультація передбачає діалог. Ви можете уточнювати незрозумілі моменти та ставити запитання в межах обраної теми.',
  },
  {
    question: 'Чи потрібно готуватися до консультації?',
    answer:
      'Спеціальна підготовка не потрібна. Проте рекомендується заздалегідь подумати над питаннями та темами, які ви хотіли б обговорити.',
  },
  {
    question: 'Як записатися на консультацію та оплатити її?',
    answer:
      'Залиште заявку через форму на сайті. Ми зв’яжемося з вами, щоб узгодити формат, дату та час консультації, а також повідомити деталі оплати.',
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleQuestion = (index: number) => {
    setActiveIndex(prev => (prev === index ? null : index));
  };

  return (
    <section className={styles.faq} id="faq">
      <div className={styles.container}>
        <div className={styles.wrapper}>
          <div className={styles.header}>
            <p className={styles.eyebrow}>FAQ</p>

            <h2 className={styles.title}>Часті запитання</h2>

            <p className={styles.description}>
              Відповіді на питання, які можуть виникнути перед записом на
              астрологічну консультацію.
            </p>

            <p className={styles.note}>
              Не знайшли відповідь на своє запитання?
            </p>

            <a href="#contacts" className={styles.contactLink}>
              Зв’яжіться зі мною
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className={styles.list}>
            {questions.map((item, index) => {
              const isOpen = activeIndex === index;
              const answerId = `faq-answer-${index}`;

              return (
                <article className={styles.item} key={index}>
                  <button
                    type="button"
                    className={styles.question}
                    onClick={() => toggleQuestion(index)}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                  >
                    <span>{item.question}</span>

                    <span className={styles.icon}>
                      {isOpen ? <LuMinus /> : <LuPlus />}
                    </span>
                  </button>

                  <div
                    className={`${styles.answerWrapper} ${
                      isOpen ? styles.answerOpen : ''
                    }`}
                    id={answerId}
                    aria-hidden={!isOpen}
                  >
                    <div className={styles.answer}>
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
