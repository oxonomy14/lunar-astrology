import Link from 'next/link';

import { LuPhone, LuMail, LuMapPin } from 'react-icons/lu';

import { SiWhatsapp, SiViber, SiTelegram } from 'react-icons/si';

import styles from './Footer.module.css';

// Заполни актуальными контактами астролога
const contacts = {
  phone: '+380XXXXXXXXX',
  email: 'your-email@example.com',
  telegram: 'https://t.me/your_username',
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer} id="footer">
      <div className={styles.container}>
        <div className={styles.main}>
          {/* BRAND */}

          <div className={styles.brand}>
            <Link href="/" className={styles.logo}>
              <span className={styles.symbol}>☾</span>
              <span>LUNARI</span>
            </Link>

            <p className={styles.tagline}>
              Астрологія як шлях до глибшого розуміння себе та свого життя.
            </p>
          </div>

          {/* CONTACTS */}

          <div className={styles.contacts}>
            <h3 className={styles.heading}>Контакти астролога</h3>

            <ul className={styles.contactList}>
              <li>
                <a href={`tel:${contacts.phone}`}>
                  <LuPhone />
                  <span>{contacts.phone}</span>
                </a>
              </li>

              <li>
                <a
                  href={`https://wa.me/${contacts.phone.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <SiWhatsapp />
                  <span>WhatsApp</span>
                </a>
              </li>

              <li>
                <a href={`viber://chat?number=${contacts.phone}`}>
                  <SiViber />
                  <span>Viber</span>
                </a>
              </li>

              <li>
                <a
                  href={contacts.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <SiTelegram />
                  <span>Telegram</span>
                </a>
              </li>

              <li>
                <a href={`mailto:${contacts.email}`}>
                  <LuMail />
                  <span>{contacts.email}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* ADDRESS */}

          <div className={styles.address}>
            <h3 className={styles.heading}>Адреса</h3>

            <p>
              <LuMapPin />
              <span>
                м. Київ, Україна,
                <br />
                вул. Хрещатик, 8
              </span>
            </p>
          </div>
        </div>

        {/* LEGAL LINKS */}

        <div className={styles.legal}>
          <Link href="/privacy-policy">Політика конфіденційності</Link>

          <Link href="/public-offer">Публічна оферта</Link>

          <Link href="/terms">Умови використання</Link>

          <Link href="/refund-policy">Політика повернення коштів</Link>
        </div>

        {/* BOTTOM */}

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {currentYear} LUNARI. Усі права захищені.
          </p>

          <p className={styles.visuallyHidden}>
            Розробка сайту —{' '}
            <a
              href="https://andriiweb.dev"
              target="_blank"
              rel="noopener noreferrer"
            >
              Andrii Semenenko
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
