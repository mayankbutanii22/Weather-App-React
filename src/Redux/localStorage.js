export const saveLastCity = (city) => localStorage.setItem('aa_weather_last_city', city);
export const getLastCity = () => localStorage.getItem('aa_weather_last_city');