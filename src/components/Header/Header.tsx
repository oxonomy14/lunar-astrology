
import Link from "next/link";
import styles from "./Header.module.css";

const navigation = [
  { label: "Послуги", href: "#services" },
  { label: "Про мене", href: "#about" },
  { label: "Відгуки", href: "#testimonials" },
  { label: "Блог", href: "#blog" },
];

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
    
      <Link href="/" className={styles.logo} aria-label="LUNAR — головна">
        <span className={styles.symbol} aria-hidden="true">☾</span>
        <span>LUNAR</span>
      </Link>

      <nav className={styles.navigation} aria-label="Головна навігація">
        {navigation.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>

      <a href="#contacts" className={styles.booking}>
        Контакти
      </a>
      </div>
    </header>
  );
}
