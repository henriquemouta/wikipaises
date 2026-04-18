import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import Card from '../../components/Card/Card';
import Header from '../../components/Header/Header';
import styles from './Home.module.css';

const PER_PAGE = 8;

function Home() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const endpoint = region ? `/region/${region}` : '/all';
    api.get(endpoint).then(res => setCountries(res.data));
  }, [region]);

  const filtered = countries.filter(c =>
    c.name.common.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div>
      <Header region={region} setRegion={setRegion} />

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
      </main>
    </div>
  );
}

export default Home;