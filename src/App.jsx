import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchWeather, loadLastCity } from './Redux/weatherSlice.js';
import SearchBar from './Components/SearchBar.jsx';
import WeatherCard from './Components/WeatherCard.jsx';
import Loader from './Components/Loader.jsx';
import styles from './App.module.css';

export default function App() {
  const dispatch = useDispatch();
  const { data, status, error, lastCity } = useSelector(s => s.weather);

  useEffect(() => {
    dispatch(loadLastCity());
  }, [dispatch]);

  useEffect(() => {
    if (lastCity) {
      dispatch(fetchWeather(lastCity));
    }
  }, [lastCity, dispatch]);

  return (
    <div className={styles.app}>
      <div className={`container ${styles.cardWrap}`}>
        <header className={styles.header}>
          <h1 className={styles.title}>Weather</h1>
          <p className={styles.subtitle}>Real-time weather using OpenWeather</p>
        </header>

        <SearchBar onSearch={(city) => dispatch(fetchWeather(city))} />

        {status === 'loading' && <Loader />}
        {status === 'failed' && <div className={styles.error}>Error: {error || 'Unable to fetch weather'}</div>}
        {data && status === 'succeeded' && <WeatherCard weather={data} />}
      </div>
    </div>
  );
}

