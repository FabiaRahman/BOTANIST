
import { useTranslation } from 'react-i18next';

const weeklyForecast = [
  { day: 'sunday', type: 'cloudy', temp: '28°', rain: '20%' },
  { day: 'monday', type: 'sunny', temp: '30°', rain: '10%' },
  { day: 'tuesday', type: 'rainy', temp: '27°', rain: '70%' },
  { day: 'wednesday', type: 'cloudy', temp: '29°', rain: '30%' },
  { day: 'thursday', type: 'sunny', temp: '31°', rain: '10%' },
  { day: 'friday', type: 'rainy', temp: '26°', rain: '80%' },
  { day: 'saturday', type: 'sunny', temp: '30°', rain: '10%' }
];

function WeatherIcon({ type }) {
  if (type === 'sunny') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className="forecast-icon">
        <circle cx="24" cy="24" r="9" fill="#D6A84D" />
        <path
          d="M24 4V10M24 38V44M4 24H10M38 24H44M10 10L14 14M34 34L38 38M38 10L34 14M14 34L10 38"
          stroke="#D6A84D"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === 'rainy') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className="forecast-icon">
        <path
          d="M9 25C9 20 13 17 18 18C20 10 32 10 35 19C40 19 43 22 43 27C43 31 40 34 36 34H16C12 34 9 30 9 25Z"
          fill="#9AA99C"
          stroke="#536D61"
          strokeWidth="1.8"
        />
        <path
          d="M17 37L15 42M27 37L25 42M37 37L35 42"
          stroke="#648DA5"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" fill="none" className="forecast-icon">
      <path
        d="M7 27C7 22 11 19 16 20C18 12 30 12 33 21C38 21 41 24 41 29C41 33 38 36 34 36H14C10 36 7 32 7 27Z"
        fill="#D7DDD1"
        stroke="#718373"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function WeatherGuide() {
  const { t } = useTranslation();

  const weather = {
    temperature: 28,
    condition: t('weatherGuide.cloudy'),
    location: 'Dhaka, Bangladesh',
    humidity: 72,
    aqi: 45,
    rain: {
      probability: 60,
      time: '2:00 PM – 4:00 PM',
      temperature: '26°C'
    },
    sunrise: '6:25 AM',
    sunset: '5:12 PM',
    sunriseTemp: '23°C',
    sunsetTemp: '26°C'
  };

  const plantingRecommendations = [
    {
      title: 'tomato',
      category: 'vegetable',
      description: 'শীতকালে পর্যাপ্ত সূর্যালোকে চাষের উপযোগী।',
      descriptionEn: 'Suitable for winter planting with sufficient sunlight.',
      sowing: 'morning',
      germination: '5–10',
      conditions: '20–30°C'
    },
    {
      title: 'spinach',
      category: 'leafyVegetable',
      description: 'শীতল আবহাওয়ায় চাষের উপযোগী একটি মৌসুমি ফসল।',
      descriptionEn: 'A suitable seasonal crop for cooler weather.',
      sowing: 'morningAfternoon',
      germination: '5–8',
      conditions: '15–25°C'
    },
    {
      title: 'radish',
      category: 'rootVegetable',
      description: 'ঝুরঝুরে ও পানি নিষ্কাশনযোগ্য মাটিতে ভালো জন্মে।',
      descriptionEn: 'Can grow well in loose, well-drained soil.',
      sowing: 'morning',
      germination: '3–7',
      conditions: '10–25°C'
    }
  ];

  const days = {
    sunday: 'রবিবার',
    monday: 'সোমবার',
    tuesday: 'মঙ্গলবার',
    wednesday: 'বুধবার',
    thursday: 'বৃহস্পতিবার',
    friday: 'শুক্রবার',
    saturday: 'শনিবার'
  };

  const conditionLabels = {
    vegetable: 'সবজি',
    leafyVegetable: 'শাক',
    rootVegetable: 'মূলজাতীয় সবজি'
  };

  return (
    <main className="weather-guide-page">
      <section className="weather-guide-container">

        <div className="weather-guide-heading">
          <p className="eyebrow">
            {t('weatherGuide.eyebrow')}
          </p>
          <h1>{t('weatherGuide.title')}</h1>
          <p className="page-tagline">{t('weatherGuide.description')}</p>
        </div>

        <section className="weather-main-card">
          <div className="weather-location">
            <p>{t('weatherGuide.location')}</p>
            <h2>{weather.location}</h2>
          </div>

          <div className="weather-condition">
            <div className="weather-sun">
              <div className="sun-circle"></div>
              <div className="cloud-shape"></div>
            </div>

            <div className="temperature">
              <h2>{weather.temperature}°C</h2>
              <p>{weather.condition}</p>
            </div>
          </div>

          <div className="weather-details">
            <div>
              <span>{t('weatherGuide.humidity')}</span>
              <strong>{weather.humidity}%</strong>
            </div>

            <div>
              <span>{t('weatherGuide.aqi')}</span>
              <strong>
                {weather.aqi} · {t('weatherGuide.good')}
              </strong>
            </div>

            <div>
              <span>{t('weatherGuide.rain')}</span>
              <strong>{weather.rain.probability}%</strong>
              <small>
                {weather.rain.time}
                <br />
                {t('weatherGuide.rainTemperature')}: {weather.rain.temperature}
              </small>
            </div>
          </div>
        </section>

        <section className="sun-timing-section">
          <div className="section-heading">
            <p className="eyebrow">
              {t('weatherGuide.eyebrow')}
            </p>
            <h2>
              {t('weatherGuide.sunrise')} & {t('weatherGuide.sunset')}
            </h2>
          </div>

          <div className="sun-timing-grid">
            <article className="sun-timing-card">
              <p>{t('weatherGuide.sunrise')}</p>
              <h3>{weather.sunrise}</h3>
              <span>{t('weatherGuide.sunriseTemp')}</span>
              <strong>{weather.sunriseTemp}</strong>
            </article>

            <article className="sun-timing-card">
              <p>{t('weatherGuide.sunset')}</p>
              <h3>{weather.sunset}</h3>
              <span>{t('weatherGuide.sunsetTemp')}</span>
              <strong>{weather.sunsetTemp}</strong>
            </article>
          </div>
        </section>

        <section className="weekly-weather-section">
          <div className="section-heading">
            <p className="eyebrow">
              {t('weatherGuide.forecastDescription')}
            </p>
            <h2>{t('weatherGuide.forecastTitle')}</h2>
          </div>

          <div className="weekly-weather-grid">
            {weeklyForecast.map((day) => (
              <article className="weekly-weather-card" key={day.day}>
                <h3>
                  {t(`weatherGuide.${day.day}`)}
                </h3>
                <WeatherIcon type={day.type} />
                <strong>{day.temp}</strong>
                <span>{t(`weatherGuide.${day.type}`)}</span>
                <small>
                  {t('weatherGuide.rainChance')}: {day.rain}
                </small>
              </article>
            ))}
          </div>
        </section>

        <section className="planting-guide-section">
          <div className="section-heading">
            <p className="eyebrow">
              {t('weatherGuide.plantingTitle')}
            </p>
            <h2>{t('weatherGuide.plantingTitle')}</h2>
            <p>{t('weatherGuide.plantingDescription')}</p>
          </div>

          <div className="planting-grid">
            {plantingRecommendations.map((plant) => (
              <article className="planting-card" key={plant.title}>
                <span className="plant-category">
                  {t(`weatherGuide.${plant.category}`)}
                </span>

                <h3>{t(`weatherGuide.${plant.title}`)}</h3>

                <p>
                  {t('weatherGuide.demoNote').startsWith('দ্রষ্টব্য')
                    ? plant.description
                    : plant.descriptionEn}
                </p>

                <div className="planting-info">
                  <div>
                    <span>{t('weatherGuide.sowingTime')}</span>
                    <strong>
                      {plant.sowing === 'morningAfternoon'
                        ? `${t('weatherGuide.morning')} / ${t('weatherGuide.afternoon')}`
                        : t('weatherGuide.morning')}
                    </strong>
                  </div>

                  <div>
                    <span>{t('weatherGuide.germination')}</span>
                    <strong>
                      {plant.germination} {t('weatherGuide.days')}
                    </strong>
                  </div>

                  <div>
                    <span>{t('weatherGuide.suitableTemp')}</span>
                    <strong>{plant.conditions}</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="farming-news-section">
          <div className="section-heading">
            <p className="eyebrow">
              {t('weatherGuide.newsTitle')}
            </p>
            <h2>{t('weatherGuide.newsTitle')}</h2>
            <p>{t('weatherGuide.newsDescription')}</p>
          </div>

          <article className="farming-news-card">
            <span className="news-category">
              {t('weatherGuide.nabannaTitle')}
            </span>
            <h3>{t('weatherGuide.nabannaTitle')}</h3>
            <p>{t('weatherGuide.nabannaDescription')}</p>
            <span className="news-note">
              {t('weatherGuide.newsDescription')}
            </span>
          </article>

          <p className="weather-demo-note">
            {t('weatherGuide.demoNote')}
          </p>
        </section>

      </section>
    </main>
  );
}

export default WeatherGuide;
