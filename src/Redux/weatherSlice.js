import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE = 'https://api.openweathermap.org/data/2.5/weather';

// Fetch weather
export const fetchWeather = createAsyncThunk(
  'weather/fetchWeather',
  async (city, thunkAPI) => {
    try {
      const res = await fetch(`${BASE}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`);
      if (!res.ok) {
        const err = await res.json().catch(() => ({ message: res.statusText }));
        return thunkAPI.rejectWithValue(err.message || 'Failed to fetch');
      }
      const data = await res.json();
      localStorage.setItem('aa_weather_last_city', city);
      return data;
    } catch (e) {
      return thunkAPI.rejectWithValue(e.message || 'Network error');
    }
  }
);

// Load last city
export const loadLastCity = createAsyncThunk('weather/loadLastCity', async () => {
  return localStorage.getItem('aa_weather_last_city') || null;
});

const weatherSlice = createSlice({
  name: 'weather',
  initialState: {
    data: null,
    status: 'idle',
    error: null,
    lastCity: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeather.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchWeather.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastCity = localStorage.getItem('aa_weather_last_city');
      })
      .addCase(fetchWeather.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || action.error?.message;
      })
      .addCase(loadLastCity.fulfilled, (state, action) => {
        state.lastCity = action.payload;
      });
  },
});

export default weatherSlice.reducer;



