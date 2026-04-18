import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import Header from '../../components/Header/Header';
import InfoBlock from '../../components/InfoBlock/InfoBlock';
import styles from './Detail.module.css';

function Detail() {
  const { code } = useParams();
  const navigate = useNavigate();
  const [country, setCountry] = useState(null);
  const [region, setRegion] = useState('');

  useEffect(() => {
    api.get(`/alpha/${code}`).then(res => setCountry(res.data[0]));
  }, [code]);

  if (!country) return <p className={styles.loading}>Carregando...</p>;

  const languages = country.languages
    ? Object.values(country.languages).join(', ')
    : 'N/A';

  const currency = country.currencies
    ? Object.values(country.currencies)
        .map(c => `${c.name} - ${code} - ${c.symbol}`)
        .join(', ')
    : 'N/A';

  return (
    <div>
      <Header region={region} setRegion={(r) => { setRegion(r); navigate('/'); }} />

      <main className={styles.main}>
        <img
          className={styles.flag}
          src={country.flags.svg}
          alt={`Bandeira de ${country.name.common}`}
        />

        <h1 className={styles.officialName}>{country.name.official}</h1>
        <p className={styles.commonName}>{country.name.common}</p>

        <div className={styles.grid}>
          <InfoBlock icon="🏛" label="Capital" value={country.capital?.[0] ?? 'N/A'} />
          <InfoBlock icon="👥" label="Population" value={country.population.toLocaleString()} />
          <InfoBlock icon="🌍" label="Continent" value={country.continents?.[0] ?? 'N/A'} />
          <InfoBlock icon="🗣" label="Languages" value={languages} />
          <InfoBlock icon="📍" label="Sub-Region" value={country.subregion ?? 'N/A'} />
          <InfoBlock icon="💰" label="Currency" value={currency} />
          <InfoBlock icon="📐" label="Area" value={`${country.area.toLocaleString()} km²`} />
          <InfoBlock icon="🔤" label="Country Code" value={country.cca3} />
        </div>

        <div className={styles.description}>
          <div className={styles.descText}>
            <h2 className={styles.descTitle}>
              About {country.name.common}
            </h2>
            <p className={styles.descParagraph}>
              {country.name.common} is a country located in {country.subregion ?? country.region}.
              It has a population of {country.population.toLocaleString()} people and
              covers an area of {country.area.toLocaleString()} km².
              Its capital is {country.capital?.[0] ?? 'N/A'} and the official
              language(s) spoken are {languages}.
            </p>
            <button className={styles.backBtn} onClick={() => navigate('/')}>
              ← Voltar para a lista
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Detail;