import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';
import { ArrowUpRight } from './Icons';

// Automatically bundles any photo placed at `src/assets/portrait.(jpg|jpeg|png|webp)`
// without causing 404 requests or build errors when no photo is present yet.
const portraitModules = import.meta.glob(
  '/src/assets/portrait.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);

const bundledPortrait = Object.values(portraitModules)[0] || '';

export function PortraitFrame({ onNotify }) {
  const inputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const permanentSrc = bundledPortrait || profile.portrait.fallbackUrl;
  const activeSrc = previewUrl || permanentSrc;

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFile = (file) => {
    if (!file || !file.type.startsWith('image/')) {
      onNotify?.('Please select an image file (JPG, PNG, or WEBP)');
      return;
    }
    setPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return URL.createObjectURL(file);
    });
    onNotify?.('Local preview active — save to src/assets/portrait.jpg to publish');
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer?.files?.[0];
    if (file) handleFile(file);
  };

  const handleReset = () => {
    setPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return '';
    });
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <figure className="portrait-col hero-fade" style={{ '--enter-delay': '260ms' }}>
      <div
        className={`portrait-frame${isDragging ? ' is-dragging' : ''}`}
        onDragOver={(e) => {
          e.preventDefault();
          if (!isDragging) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        <span className="portrait-frame__corner portrait-frame__corner--tl" aria-hidden="true" />
        <span className="portrait-frame__corner portrait-frame__corner--tr" aria-hidden="true" />
        <span className="portrait-frame__corner portrait-frame__corner--bl" aria-hidden="true" />
        <span className="portrait-frame__corner portrait-frame__corner--br" aria-hidden="true" />

        {activeSrc ? (
          <>
            <img
              src={activeSrc}
              alt={profile.portrait.alt}
              className="portrait-frame__img"
              loading="eager"
              decoding="async"
            />
            {previewUrl && (
              <button
                type="button"
                className="portrait-frame__reset"
                onClick={handleReset}
                aria-label="Clear local portrait preview"
              >
                Clear Preview
              </button>
            )}
          </>
        ) : (
          <button
            type="button"
            className="portrait-placeholder"
            onClick={() => inputRef.current?.click()}
            aria-label="Portrait frame placeholder. Click or drop an image to preview your photo."
          >
            <svg
              className="portrait-placeholder__svg"
              viewBox="0 0 300 400"
              fill="none"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <line x1="150" y1="0" x2="150" y2="400" stroke="currentColor" strokeWidth="0.6" />
              <line x1="0" y1="200" x2="300" y2="200" stroke="currentColor" strokeWidth="0.6" />
              <circle cx="150" cy="186" r="56" stroke="currentColor" strokeWidth="0.6" />
              <circle cx="150" cy="186" r="96" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 4" />
              <circle cx="150" cy="186" r="134" stroke="currentColor" strokeWidth="0.4" />
              <ellipse cx="150" cy="186" rx="124" ry="42" stroke="currentColor" strokeWidth="0.45" transform="rotate(-24 150 186)" />
              <ellipse cx="150" cy="186" rx="124" ry="42" stroke="currentColor" strokeWidth="0.45" transform="rotate(24 150 186)" />
            </svg>

            <div className="portrait-placeholder__top">
              <span>{profile.portrait.figureCode}</span>
              <span>3 : 4</span>
            </div>

            <div className="portrait-placeholder__center">
              <span className="portrait-placeholder__monogram" aria-hidden="true">
                <span className="portrait-placeholder__m-s">S</span>
                <span className="portrait-placeholder__m-slash">/</span>
                <span className="portrait-placeholder__m-d">D</span>
              </span>
              <span className="portrait-placeholder__tag">Portrait Space</span>
            </div>

            <div className="portrait-placeholder__bottom">
              <span className="portrait-placeholder__cta">
                <span>{isDragging ? 'Release to preview' : 'Add Your Photo'}</span>
                <ArrowUpRight size={13} />
              </span>
              <span className="portrait-placeholder__hint">
                Drop here to preview · save src/assets/portrait.jpg
              </span>
            </div>
          </button>
        )}

        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          tabIndex={-1}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
        />
      </div>

      <figcaption className="portrait-caption">
        <span>
          {profile.portrait.figureCode} — {profile.fullName}
        </span>
        <span className="portrait-caption__right">
          {previewUrl ? 'Local Preview' : permanentSrc ? profile.handle : 'Slot Open'}
        </span>
      </figcaption>
    </figure>
  );
}
