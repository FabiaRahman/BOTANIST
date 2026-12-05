
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

function ReturnToTop() {
  const [visible, setVisible] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);

  const location = useLocation();
  const lastTrigger = useRef(0);

  useEffect(() => {
    setAnimationKey(0);
    lastTrigger.current = 0;
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };

    const handleWheel = (event) => {
      const pageHeight = document.documentElement.scrollHeight;
      const windowHeight = window.innerHeight;
      const scrollPosition = window.scrollY;

      const nearBottom =
        pageHeight - windowHeight - scrollPosition <= 10;

      if (nearBottom && event.deltaY > 0) {
        const now = Date.now();

        if (now - lastTrigger.current >= 400) {
          lastTrigger.current = now;
          setAnimationKey((prev) => prev + 1);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('wheel', handleWheel, { passive: true });

    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('wheel', handleWheel);
    };
  }, [location.pathname]);

  const returnToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  if (!visible) return null;

  return (
    <button
      type="button"
      className="return-to-top"
      onClick={returnToTop}
      aria-label="Return to top"
      title="Return to top"
    >
      <svg
        key={animationKey}
        className="return-to-top-animate"
        viewBox="0 0 24 24"
        width="25"
        height="25"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 14l7-7 7 7" />
        <path d="M5 20l7-7 7 7" />
      </svg>
    </button>
  );
}

export default ReturnToTop;
