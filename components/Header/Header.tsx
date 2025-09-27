import Link from "next/link";
import ActiveLink from "./ActiveLink/ActiveLink";

import styles from "./Header.module.css";

const Header = () => {
  return (
    <header className={styles.header}>
      <div>
        <Link href="/">
          <h1 className={styles.logo}>NextJs Config</h1>
        </Link>
      </div>

      <nav className={styles.nav}>
        <ul className={styles.navList}>
          <li>
            <ActiveLink href="/" title="Home" />
          </li>
          <li>
            <ActiveLink href="/profile" title="Profile" />
          </li>
          <li>
            <ActiveLink href="/signin" title="Sign In" />
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
