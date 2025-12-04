import React, { useState } from 'react';
import styles from './SearchBar.module.css';
import { useSelector } from 'react-redux';

export default function SearchBar({ onSearch }) {
const lastCity = useSelector(s => s.weather.lastCity);


const [query, setQuery] = useState(lastCity || '');

const handleSubmit = (e) => {
e.preventDefault();
const city = query.trim();
if (!city) return;
onSearch(city);
};

return ( <form className={styles.searchForm} onSubmit={handleSubmit}>
<input
className={styles.input}
value={query}
onChange={(e) => setQuery(e.target.value)}
placeholder="Search city"
aria-label="Search city"
/> <button className={styles.btn} type="submit">Search</button> </form>
);
}


