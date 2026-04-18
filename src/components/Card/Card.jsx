import { useNavigate } from 'react-router-dom';
import styles from './Card.module.css';

function Card({ country }) {
  const navigate = useNavigate();

  const regionColors = {
    Europe: '#4a90d9',
    Americas: '#e67e22',
    Asia: '#e74c3c',
    Africa: '#27ae60',
    Oceania: '#8e44ad',
    Antarctic: '#95a5a6',
  };

  const color = regionColors[country.region] || '#95a5a6';

  return (
    <div className={styles.card} onClick={() => navigate(`/country/${country.cca3}`)}>
      <img
        className={styles.flag}
        src={country.flags.svg}
        alt={`Bandeira de ${country.name.common}`}
      />
      <div className={styles.info}>
        <div className={styles.nameRow}>
          <h3 className={styles.name}>{country.name.common}</h3>
          <span className={styles.badge} style={{ backgroundColor: color }}>
            {country.region.toUpperCase()}
          </span>
        </div>
        <p className={styles.capital}>📍 {country.capital?.[0] ?? 'N/A'}</p>
        <p className={styles.population}>
          👥 {country.population.toLocaleString()} RESIDENTS
        </p>
      </div>
    </div>
  );
}

export default Card;