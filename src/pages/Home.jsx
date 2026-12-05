
import botanistLogo from '../assets/botanist-logo.svg';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

function Home() {
  const { t } = useTranslation();
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopButton(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const returnToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      <main id="home" className="hero">
        <div className="hero-content">
          <p className="eyebrow">{t('home.eyebrow')}</p>

          <h1>
            {t('home.heroTitle')}
            <br />
            <span>{t('home.heroTitleSecond')}</span>
          </h1>

          <p className="hero-description">
            {t('home.heroDescription')}
          </p>

          <a href="#features" className="primary-btn">
            {t('home.exploreButton')} <span>→</span>
          </a>

          <p className="hero-note">
            {t('home.heroNote')}
          </p>
        </div>
      </main>

      <section id="features" className="features">
        <div className="section-heading">
          <p className="eyebrow">{t('home.discover')}</p>
          <h2>{t('home.sectionTitle')}</h2>
          <p>{t('home.sectionDescription')}</p>
        </div>

        <div className="feature-grid">
          <article id="leaf-lens" className="feature-card">
            <span className="feature-icon">
              <img src={botanistLogo} alt="BOTANIST" />
            </span>
            <h3>{t('home.leafLensTitle')}</h3>
            <p>{t('home.leafLensDescription')}</p>
            <Link to="/leaf-lens">
              {t('home.leafLensLink')} →
            </Link>
          </article>

          <article id="ai-botanist" className="feature-card">
            <span className="feature-icon ai-botanist-icon">
              <img src={botanistLogo} alt="BOTANIST" />
            </span>
            <h3>{t('home.aiBotanistTitle')}</h3>
            <p>{t('home.aiBotanistDescription')}</p>
            <Link to="/ai-botanist">
              {t('home.aiBotanistLink')} →
            </Link>
          </article>

          <article id="weather" className="feature-card">
            <span className="feature-icon">
              <img src={botanistLogo} alt="BOTANIST" />
            </span>
            <h3>{t('home.weatherTitle')}</h3>
            <p>{t('home.weatherDescription')}</p>
            <Link to="/weather">
              {t('home.weatherLink')} →
            </Link>
          </article>
        </div>
      </section>

      {showTopButton && (
        <button
          type="button"
          className="return-to-top"
          onClick={returnToTop}
          aria-label="Return to top"
          title="Return to top"
        >
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 19V5" />
            <path d="M5 12l7-7 7 7" />
          </svg>
        </button>
      )}
    </>
  );
}

export default Home;
