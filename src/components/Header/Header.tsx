import Link from 'next/link';
import { LuMenu } from 'react-icons/lu';
import styles from './Header.module.css';

const navigation = [
  { label: 'Консультації', href: '#pricing' },
  { label: 'Про мене', href: '#about' },
  { label: 'Відгуки', href: '#testimonials' },
  { label: 'Блог', href: '#blog' },
];

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo} aria-label="LUNAR — головна">
          <span className={styles.symbol} aria-hidden="true">
            ☾
          </span>
          <span>LUNAR</span>
        </Link>

        <nav className={styles.navigation} aria-label="Головна навігація">
          {navigation.map(item => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="#contacts" className={styles.btnContact}>
          Контакти
        </Link>
        <button className={styles.btnMenu} aria-label="Відкрити меню">
          <LuMenu />
        </button>
      </div>
    </header>
  );
}
