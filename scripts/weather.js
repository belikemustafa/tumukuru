/* ==========================================================================
   TUMAKURU — Detailed Live Weather & Air Quality Module
   Powered by Open-Meteo Forecast + Air Quality APIs (no API key required)
   ========================================================================== */

(function () {
  const WMO = {
    0: { label: 'Clear Sky', icon: '☀️', nightIcon: '🌙' },
    1: { label: 'Mainly Clear', icon: '🌤️', nightIcon: '🌙' },
    2: { label: 'Partly Cloudy', icon: '⛅', nightIcon: '☁️' },
    3: { label: 'Overcast', icon: '☁️', nightIcon: '☁️' },
    45: { label: 'Morning Mist', icon: '🌫️', nightIcon: '🌫️' },
    48: { label: 'Dense Fog', icon: '🌫️', nightIcon: '🌫️' },
    51: { label: 'Light Drizzle', icon: '🌦️', nightIcon: '🌧️' },
    53: { label: 'Moderate Drizzle', icon: '🌦️', nightIcon: '🌧️' },
    55: { label: 'Dense Drizzle', icon: '🌧️', nightIcon: '🌧️' },
    61: { label: 'Light Rain', icon: '🌧️', nightIcon: '🌧️' },
    63: { label: 'Moderate Rain', icon: '🌧️', nightIcon: '🌧️' },
    65: { label: 'Heavy Rain', icon: '⛈️', nightIcon: '⛈️' },
    80: { label: 'Passing Showers', icon: '🌦️', nightIcon: '🌧️' },
    81: { label: 'Rain Showers', icon: '🌧️', nightIcon: '🌧️' },
    82: { label: 'Heavy Showers', icon: '⛈️', nightIcon: '⛈️' },
    95: { label: 'Thunderstorm', icon: '⛈️', nightIcon: '⛈️' },
    96: { label: 'Thunderstorm & Hail', icon: '⛈️', nightIcon: '⛈️' },
    99: { label: 'Severe Storm', icon: '⛈️', nightIcon: '⛈️' }
  };

  let unit = 'C';
  let currentTaluk = window.TUMAKURU_DATA.taluks[0];
  let cachedPayload = null;

  function toUnit(c) {
    if (c === null || c === undefined || Number.isNaN(c)) return '--';
    return unit === 'C' ? Math.round(c) : Math.round((c * 9) / 5 + 32);
  }

  function unitSymbol() {
    return unit === 'C' ? '°C' : '°F';
  }

  function windDirection(deg) {
    const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    return dirs[Math.round(deg / 45) % 8];
  }

  function uvCategory(uv) {
    if (uv <= 2) return 'Low';
    if (uv <= 5) return 'Moderate';
    if (uv <= 7) return 'High';
    if (uv <= 10) return 'Very High';
    return 'Extreme';
  }

  function aqiCategory(aqi) {
    if (aqi <= 50) return 'Good';
    if (aqi <= 100) return 'Moderate';
    if (aqi <= 150) return 'Sensitive';
    return 'Poor';
  }

  function formatTime(isoStr) {
    if (!isoStr) return '--:--';
    const d = new Date(isoStr);
    return d.toLocaleTimeString('en-IN', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  }

  function formatHourLabel(isoStr, idx) {
    if (idx === 0) return 'Now';
    const d = new Date(isoStr);
    return d.toLocaleTimeString('en-IN', { hour: 'numeric', hour12: true });
  }

  function formatDayName(isoDate, idx) {
    if (idx === 0) return 'Today';
    const d = new Date(isoDate + 'T12:00:00');
    return d.toLocaleDateString('en-IN', { weekday: 'short' });
  }

  function getWmo(code, isDay = 1) {
    const info = WMO[code] || { label: 'Pleasant', icon: '🌤️', nightIcon: '🌙' };
    return {
      label: info.label,
      icon: isDay ? info.icon : info.nightIcon
    };
  }

  function buildFallbackData() {
    const now = new Date();
    const hourlyTimes = [];
    const hourlyTemps = [];
    const hourlyCodes = [];
    const hourlyRain = [];
    for (let i = 0; i < 24; i++) {
      const t = new Date(now.getTime() + i * 3600000);
      hourlyTimes.push(t.toISOString());
      const hr = t.getHours();
      const base = 21 + Math.sin(((hr - 7) / 24) * Math.PI * 2) * 5.5;
      hourlyTemps.push(Number(base.toFixed(1)));
      hourlyCodes.push(hr >= 12 && hr <= 17 ? 2 : 1);
      hourlyRain.push(hr >= 15 && hr <= 18 ? 15 : 5);
    }

    const dailyTimes = [];
    const dailyMax = [28.4, 29.1, 28.0, 27.4, 28.6, 29.2, 28.8];
    const dailyMin = [17.2, 17.8, 18.1, 17.5, 16.9, 17.4, 17.6];
    const dailyCodes = [1, 2, 2, 80, 1, 0, 1];
    for (let i = 0; i < 7; i++) {
      const d = new Date(now.getTime() + i * 86400000);
      dailyTimes.push(d.toISOString().slice(0, 10));
    }

    return {
      source: 'Plateau Baseline (Offline)',
      current: {
        temperature_2m: 26.2,
        apparent_temperature: 26.8,
        relative_humidity_2m: 54,
        wind_speed_10m: 11.4,
        wind_direction_10m: 78,
        surface_pressure: 924,
        weather_code: 1,
        is_day: 1
      },
      hourly: {
        time: hourlyTimes,
        temperature_2m: hourlyTemps,
        weather_code: hourlyCodes,
        precipitation_probability: hourlyRain
      },
      daily: {
        time: dailyTimes,
        weather_code: dailyCodes,
        temperature_2m_max: dailyMax,
        temperature_2m_min: dailyMin,
        uv_index_max: [7.2],
        sunrise: [dailyTimes[0] + 'T06:24'],
        sunset: [dailyTimes[0] + 'T17:55'],
        precipitation_probability_max: [15]
      },
      aqi: {
        us_aqi: 44,
        pm2_5: 11.2
      }
    };
  }

  function getSceneKey(code, isDay) {
    if (code >= 95) return 'storm';
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'rain';
    if (code === 45 || code === 48) return 'mist';
    if (code === 3) return 'cloudy';
    if (code === 2) return 'partly-cloudy';
    return isDay ? 'clear-day' : 'clear-night';
  }

  function renderWeatherScene(code, isDay) {
    const primary = document.getElementById('weather-primary-stage');
    const sceneEl = document.getElementById('weather-scene');
    if (!primary || !sceneEl) return;

    const scene = getSceneKey(code, isDay);
    primary.className = `weather-primary scene-${scene}`;

    const sunMarkup = `
      <div class="wx-sun-wrap">
        <div class="wx-sun-glow"></div>
        <svg class="wx-sun-rays" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
          <line x1="50" y1="6" x2="50" y2="18"/>
          <line x1="50" y1="82" x2="50" y2="94"/>
          <line x1="6" y1="50" x2="18" y2="50"/>
          <line x1="82" y1="50" x2="94" y2="50"/>
          <line x1="18.9" y1="18.9" x2="27.4" y2="27.4"/>
          <line x1="72.6" y1="72.6" x2="81.1" y2="81.1"/>
          <line x1="81.1" y1="18.9" x2="72.6" y2="27.4"/>
          <line x1="27.4" y1="72.6" x2="18.9" y2="81.1"/>
        </svg>
        <div class="wx-sun-core"></div>
      </div>
    `;

    const moonMarkup = `
      <div class="wx-moon-wrap"><div class="wx-moon"></div></div>
      <span class="wx-star" style="top:18px;right:96px;--dur:2.8s;--delay:0.2s"></span>
      <span class="wx-star" style="top:42px;right:122px;--dur:3.6s;--delay:1.1s"></span>
      <span class="wx-star" style="top:24px;right:148px;--dur:3.1s;--delay:0.6s"></span>
      <span class="wx-star" style="top:64px;right:84px;--dur:4.1s;--delay:1.5s"></span>
      <span class="wx-star" style="top:54px;right:16px;--dur:2.9s;--delay:0.9s"></span>
    `;

    const cloudsMarkup = `
      <div class="wx-cloud wx-cloud-1"></div>
      <div class="wx-cloud wx-cloud-2"></div>
    `;

    const rainDrops = Array.from({ length: 12 }, (_, i) => {
      const left = 8 + i * 11;
      const dur = (0.95 + (i % 4) * 0.16).toFixed(2);
      const delay = ((i * 0.19) % 1.4).toFixed(2);
      return `<span class="wx-drop" style="left:${left}px;--dur:${dur}s;--delay:${delay}s"></span>`;
    }).join('');

    const mistMarkup = `
      <div class="wx-mist-band" style="top:22px;width:190px;--dur:9s;--delay:0s"></div>
      <div class="wx-mist-band" style="top:52px;width:230px;--dur:12s;--delay:1.4s"></div>
      <div class="wx-mist-band" style="top:84px;width:165px;--dur:10.5s;--delay:0.7s"></div>
    `;

    if (scene === 'clear-day') {
      sceneEl.innerHTML = sunMarkup;
    } else if (scene === 'clear-night') {
      sceneEl.innerHTML = moonMarkup;
    } else if (scene === 'partly-cloudy') {
      sceneEl.innerHTML = (isDay ? sunMarkup : moonMarkup) + cloudsMarkup;
    } else if (scene === 'cloudy') {
      sceneEl.innerHTML = cloudsMarkup;
    } else if (scene === 'mist') {
      sceneEl.innerHTML = cloudsMarkup + mistMarkup;
    } else if (scene === 'rain') {
      sceneEl.innerHTML = cloudsMarkup + `<div class="wx-rain-layer">${rainDrops}</div>`;
    } else {
      sceneEl.innerHTML =
        `<div class="wx-storm-flash"></div>` + cloudsMarkup + `<div class="wx-rain-layer">${rainDrops}</div>`;
    }
  }

  function renderWeather(data) {
    cachedPayload = data;
    const c = data.current;
    const d = data.daily;
    const h = data.hourly;
    const aqi = data.aqi || { us_aqi: 42, pm2_5: 10.8 };
    const wmo = getWmo(c.weather_code, c.is_day);

    renderWeatherScene(c.weather_code, c.is_day);

    // Sync top header chip & hero quick weather (when showing Tumakuru HQ or active taluk)
    const headerChip = document.getElementById('header-weather-val');
    if (headerChip) {
      headerChip.textContent = `${wmo.icon} ${toUnit(c.temperature_2m)}${unitSymbol()}`;
    }

    const heroTemp = document.getElementById('hero-weather-temp');
    const heroCond = document.getElementById('hero-weather-cond');
    if (heroTemp && currentTaluk.id === 'tumakuru') {
      heroTemp.textContent = `${toUnit(c.temperature_2m)}${unitSymbol()} · ${wmo.label}`;
    }
    if (heroCond && currentTaluk.id === 'tumakuru') {
      heroCond.textContent = `AQI ${Math.round(aqi.us_aqi)} (${aqiCategory(aqi.us_aqi)})`;
    }

    // Primary weather summary
    document.getElementById('weather-loc-label').textContent =
      `${currentTaluk.name} Taluk (${currentTaluk.elevation}) · ${data.source}`;
    document.getElementById('weather-big-temp').textContent = `${toUnit(c.temperature_2m)}°`;
    document.getElementById('weather-cond-title').textContent = `${wmo.icon} ${wmo.label}`;

    const hi = d.temperature_2m_max[0];
    const lo = d.temperature_2m_min[0];
    document.getElementById('weather-cond-sub').textContent =
      `Feels like ${toUnit(c.apparent_temperature)}${unitSymbol()} · High ${toUnit(hi)}° / Low ${toUnit(lo)}°`;

    // Detailed 6-metric grid + compact mobile glance pills
    const uvVal = d.uv_index_max ? d.uv_index_max[0] : 6.0;
    const rainChance = d.precipitation_probability_max ? d.precipitation_probability_max[0] : 10;

    const qHum = document.getElementById('quick-humidity');
    const qAqi = document.getElementById('quick-aqi');
    const qRain = document.getElementById('quick-rain');
    if (qHum) qHum.textContent = `💧 ${Math.round(c.relative_humidity_2m)}%`;
    if (qAqi) qAqi.textContent = `🍃 AQI ${Math.round(aqi.us_aqi)}`;
    if (qRain) qRain.textContent = `☔ ${Math.round(rainChance)}%`;

    document.getElementById('stat-humidity').textContent = `${Math.round(c.relative_humidity_2m)}%`;
    document.getElementById('stat-humidity-note').textContent =
      c.relative_humidity_2m > 75 ? 'Humid Deccan breeze' : 'Comfortable plateau air';

    document.getElementById('stat-wind').textContent = `${Math.round(c.wind_speed_10m)} km/h`;
    document.getElementById('stat-wind-note').textContent =
      `Direction ${windDirection(c.wind_direction_10m)} (${Math.round(c.wind_direction_10m)}°)`;

    document.getElementById('stat-uv').textContent = `${uvVal.toFixed(1)}`;
    document.getElementById('stat-uv-note').textContent = `${uvCategory(uvVal)} midday exposure`;

    document.getElementById('stat-aqi').textContent = `${Math.round(aqi.us_aqi)} AQI`;
    document.getElementById('stat-aqi-note').textContent =
      `${aqiCategory(aqi.us_aqi)} · PM2.5 ${aqi.pm2_5.toFixed(1)} µg/m³`;

    document.getElementById('stat-rain').textContent = `${Math.round(rainChance)}%`;
    document.getElementById('stat-rain-note').textContent =
      rainChance >= 40 ? 'Carry light rain cover' : 'Mostly dry conditions';

    document.getElementById('stat-sun').textContent = `${formatTime(d.sunrise[0])}`;
    document.getElementById('stat-sun-note').textContent = `Sunset ${formatTime(d.sunset[0])}`;

    // 24-hour swipeable forecast
    const hourlyEl = document.getElementById('weather-hourly');
    const nowTime = Date.now();
    let startIdx = h.time.findIndex((t) => new Date(t).getTime() >= nowTime - 3600000);
    if (startIdx < 0) startIdx = 0;

    const hourCards = [];
    for (let i = startIdx; i < Math.min(startIdx + 18, h.time.length); i++) {
      const hr = new Date(h.time[i]).getHours();
      const isDay = hr >= 6 && hr < 18 ? 1 : 0;
      const hw = getWmo(h.weather_code[i], isDay);
      const rainP = h.precipitation_probability ? h.precipitation_probability[i] : 0;
      const isNow = i === startIdx;
      hourCards.push(`
        <div class="hour-pill ${isNow ? 'is-now' : ''}">
          <span class="hour-time">${formatHourLabel(h.time[i], i - startIdx)}</span>
          <span class="hour-icon" aria-hidden="true">${hw.icon}</span>
          <span class="hour-temp tnum">${toUnit(h.temperature_2m[i])}°</span>
          <span class="hour-rain tnum">${rainP > 0 ? rainP + '%' : '—'}</span>
        </div>
      `);
    }
    hourlyEl.innerHTML = hourCards.join('');

    // 7-day forecast with relative temperature bars
    const dailyEl = document.getElementById('weather-daily');
    const weekMin = Math.min(...d.temperature_2m_min);
    const weekMax = Math.max(...d.temperature_2m_max);
    const span = Math.max(weekMax - weekMin, 1);

    dailyEl.innerHTML = d.time
      .map((dateStr, idx) => {
        const minT = d.temperature_2m_min[idx];
        const maxT = d.temperature_2m_max[idx];
        const leftPct = ((minT - weekMin) / span) * 100;
        const widthPct = Math.max(((maxT - minT) / span) * 100, 12);
        const dw = getWmo(d.weather_code[idx], 1);
        return `
          <div class="day-row">
            <span class="day-name">${formatDayName(dateStr, idx)}</span>
            <span class="day-icon" title="${dw.label}">${dw.icon}</span>
            <span class="day-low tnum">${toUnit(minT)}°</span>
            <div class="day-bar-track">
              <div class="day-bar-fill" style="left:${leftPct.toFixed(1)}%;width:${widthPct.toFixed(1)}%"></div>
            </div>
            <span class="day-high tnum">${toUnit(maxT)}°</span>
          </div>
        `;
      })
      .join('');
  }

  async function fetchWeatherForTaluk(taluk) {
    currentTaluk = taluk;
    const select = document.getElementById('weather-taluk-select');
    if (select && select.value !== taluk.id) {
      select.value = taluk.id;
    }

    const locLabel = document.getElementById('weather-loc-label');
    if (locLabel) {
      locLabel.textContent = `Refreshing live telemetry for ${taluk.name}…`;
    }

    const forecastUrl =
      `https://api.open-meteo.com/v1/forecast?latitude=${taluk.lat}&longitude=${taluk.lon}` +
      `&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,surface_pressure,wind_speed_10m,wind_direction_10m` +
      `&hourly=temperature_2m,precipitation_probability,weather_code` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max` +
      `&timezone=Asia%2FKolkata&forecast_days=7`;

    const aqiUrl =
      `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${taluk.lat}&longitude=${taluk.lon}` +
      `&current=us_aqi,pm2_5&timezone=Asia%2FKolkata`;

    try {
      const [fRes, aRes] = await Promise.all([
        fetch(forecastUrl),
        fetch(aqiUrl).catch(() => null)
      ]);
      if (!fRes.ok) throw new Error('Forecast HTTP ' + fRes.status);
      const fJson = await fRes.json();
      let aJson = null;
      if (aRes && aRes.ok) {
        aJson = await aRes.json();
      }
      renderWeather({
        source: 'Live · Open-Meteo',
        current: fJson.current,
        hourly: fJson.hourly,
        daily: fJson.daily,
        aqi: aJson && aJson.current ? aJson.current : { us_aqi: 44, pm2_5: 11.0 }
      });
    } catch (_err) {
      renderWeather(buildFallbackData());
    }
  }

  function initWeather() {
    const select = document.getElementById('weather-taluk-select');
    if (select) {
      select.innerHTML = window.TUMAKURU_DATA.taluks
        .map((t) => `<option value="${t.id}">${t.name} (${t.kn})</option>`)
        .join('');
      select.addEventListener('change', (e) => {
        const found = window.TUMAKURU_DATA.taluks.find((t) => t.id === e.target.value);
        if (found) fetchWeatherForTaluk(found);
      });
    }

    document.querySelectorAll('[data-unit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        unit = btn.dataset.unit;
        document.querySelectorAll('[data-unit]').forEach((b) =>
          b.classList.toggle('is-active', b.dataset.unit === unit)
        );
        if (cachedPayload) renderWeather(cachedPayload);
      });
    });

    const refreshBtn = document.getElementById('weather-refresh-btn');
    if (refreshBtn) {
      refreshBtn.addEventListener('click', () => fetchWeatherForTaluk(currentTaluk));
    }

    // Expose hook so Map inspector can jump weather directly to any taluk
    window.TUMAKURU_WEATHER = {
      loadTaluk: (talukId) => {
        const found = window.TUMAKURU_DATA.taluks.find((t) => t.id === talukId);
        if (found) {
          fetchWeatherForTaluk(found);
          document.getElementById('weather')?.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    fetchWeatherForTaluk(currentTaluk);
  }

  document.addEventListener('DOMContentLoaded', initWeather);
})();
