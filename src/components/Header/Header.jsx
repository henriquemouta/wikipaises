import styles from './Header.module.css';

function Header({ region, setRegion }) {
  const regions = ['Americas', 'Europe', 'Asia', 'Africa', 'Oceania'];

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <span className={styles.logo}>WikiPaíses</span>
      </div>

      <nav className={styles.nav}>
        <button
          className={`${styles.navBtn} ${region === '' ? styles.active : ''}`}
          onClick={() => setRegion('')}
        >
          All
        </button>
        {regions.map(r => (
          <button
            key={r}
            className={`${styles.navBtn} ${region === r ? styles.active : ''}`}
            onClick={() => setRegion(r)}
          >
            {r}
          </button>
        ))}
      </nav>

      <div className={styles.icons}>
        <span>🌐</span>
        <span>🔍</span>
      </div>
    </header>
  );
}

export default Header;