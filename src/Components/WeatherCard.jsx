import React from 'react';
import styles from './WeatherCard.module.css';

export default function WeatherCard({ weather }) {
  if (!weather) return null;

  const { name } = weather;
  const { temp, humidity } = weather.main;
  const { speed } = weather.wind;
  const { description, icon } = weather.weather[0];

  return (
    <div className={styles.card}>
      <div className={styles.left}>
        <div className={styles.location}>{name}</div>
        <div className={styles.temp}>{Math.round(temp)}°C</div>
        <div className={styles.desc}>{description}</div>
        <div className={styles.metrics}>
          <span>Humidity: {humidity}%</span>
          <span>Wind: {speed} m/s</span>
        </div>
      </div>
      <div className={styles.right}>
        <img
          src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
          alt={description}
        />
      </div>
    </div>
  );
}
