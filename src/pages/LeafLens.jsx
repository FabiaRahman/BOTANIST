
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

function LeafLens() {
  const { t } = useTranslation();

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState('');
  const [analyzed, setAnalyzed] = useState(false);

  function handleImageUpload(event) {
    const file = event.target.files[0];

    if (!file) return;

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      alert(t('leafLens.invalidFile'));
      event.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert(t('leafLens.fileTooLarge'));
      event.target.value = '';
      return;
    }

    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setAnalyzed(false);
  }

  function handleAnalyze() {
    if (image) {
      setAnalyzed(true);
    }
  }

  function handleRemoveImage() {
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setImage(null);
    setPreview('');
    setAnalyzed(false);
  }

  return (
    <main className="leaf-lens-page">
      <section className="leaf-lens-intro">
        <p className="eyebrow">{t('leafLens.eyebrow')}</p>

        <h1>{t('leafLens.title')}</h1>

        <p className="page-tagline">{t('leafLens.description')}</p>
      </section>

      <section className="upload-panel">
        <div className="upload-heading">
          <h2>{t('leafLens.uploadHeading')}</h2>
          <p>{t('leafLens.uploadDescription')}</p>
        </div>

        <label className="upload-area">
          {preview ? (
            <img src={preview} alt={t('leafLens.imageAlt')} />
          ) : (
            <div className="upload-placeholder">
              <span className="upload-symbol"></span>

              <h3>{t('leafLens.uploadTitle')}</h3>

              <p>{t('leafLens.uploadHint')}</p>

              <span className="upload-browse">
                {t('leafLens.browse')}
              </span>
            </div>
          )}

          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleImageUpload}
          />
        </label>

        {image && (
          <div className="selected-file">
            <p>
              {t('leafLens.selected')} {image.name}
            </p>

            <button onClick={handleRemoveImage}>
              {t('leafLens.remove')}
            </button>
          </div>
        )}

        <button
          className="analyze-btn"
          disabled={!image}
          onClick={handleAnalyze}
        >
          {t('leafLens.analyze')}
        </button>

        {analyzed && (
          <div className="demo-result">
            <p className="eyebrow">
              {t('leafLens.previewMode')}
            </p>

            <h3>{t('leafLens.successTitle')}</h3>

            <p>{t('leafLens.successDescription')}</p>
          </div>
        )}
      </section>

      <p className="leaf-lens-note">
        {t('leafLens.note')}
      </p>
    </main>
  );
}

export default LeafLens;
