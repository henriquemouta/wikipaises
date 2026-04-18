import { useState, useEffect } from 'react';
import axios from 'axios';
import Card from '../../components/Card/Card';
import Header from '../../components/Header/Header';
import styles from './Home.module.css';

const PER_PAGE = 8;
const FIELDS = 'fields=name,capital,region,subregion,population,flags,cca3';

function Home() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const url = region
      ? `https://restcountries.com/v3.1/region/${region}?${FIELDS}`
      : `https://restcountries.com/v3.1/all?${FIELDS}`;

    axios.get(url)
      .then(res => setCountries(res.data))
      .catch(err => console.error('Erro:', err))
      .finally(() => setLoading(false));
  }, [region]);

  const handleRegionChange = (newRegion) => {
    setRegion(newRegion);
    setSearch('');
    setPage(1);
  };

  const filtered = countries.filter(c =>
    c.name.common.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div>
      <Header region={region} setRegion={handleRegionChange} />
      <main className={styles.main}>
        <h1 className={styles.title}>Explore the Atlas</h1>
        <p className={styles.subtitle}>A curated digital archive of sovereign nations and cultures.</p>
        <input
          className={styles.search}
          type="text"
          placeholder="Search by nation, capital, or history..."
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(1); }}
        />
        {loading ? (
          <p style={{ textAlign: 'center', marginTop: '40px' }}>Carregando países...</p>
        ) : (
          <>
            <div className={styles.grid}>
              {paginated.map(country => (
                <Card key={country.cca3} country={country} />
              ))}
            </div>
            <div className={styles.pagination}>
              <button onClick={() => setPage(p => p - 1)} disabled={page === 1}>
                ← Previous
              </button>
              <span>Page {page} of {totalPages}</span>
              <button onClick={() => setPage(p => p + 1)} disabled={page === totalPages}>
                Next →
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default Home;
