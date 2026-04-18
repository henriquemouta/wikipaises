import styles from './InfoBlock.module.css';

function InfoBlock({ icon, label, value }) {
  return (
    <div className={styles.block}>
      <span className={styles.icon}>{icon}</span>
      <div>
        <p className={styles.label}>{label}</p>
        <p className={styles.value}>{value}</p>
      </div>
    </div>
  );
}

export default InfoBlock;