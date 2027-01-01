import React, { useEffect } from 'react';
import { ArrowRightIcon, CloseIcon } from './LandingIcons';

/**
 * Shared lightbox dialog for inspecting full CMPF field photographs.
 */
export default function PhotoLightbox({ photos, activeIdx, onChangeIdx, onClose }) {
  const activePhoto =
    activeIdx !== null && photos[activeIdx] ? photos[activeIdx] : null;

  useEffect(() => {
    if (activeIdx === null || !photos.length) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIdx((activeIdx + 1) % photos.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIdx((activeIdx - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIdx, photos.length, onChangeIdx, onClose]);

  if (!activePhoto) return null;

  return (
    <div
      className="cmpf-lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={activePhoto.title}
      onClick={onClose}
    >
      <div className="cmpf-lightbox-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="cmpf-lightbox-top">
          <div className="cmpf-lightbox-meta">
            <span className="doc-gallery-tag">{activePhoto.tag}</span>
            <span>
              {activeIdx + 1} / {photos.length}
            </span>
          </div>
          <button
            type="button"
            className="cmpf-lightbox-close"
            aria-label="Close photo preview"
            onClick={onClose}
          >
            <CloseIcon />
          </button>
        </div>

        <div className="cmpf-lightbox-stage">
          <img src={activePhoto.src} alt={activePhoto.alt} />
        </div>

        <div className="cmpf-lightbox-footer">
          <div>
            <strong>{activePhoto.title}</strong>
            <p>{activePhoto.caption}</p>
          </div>
          {photos.length > 1 && (
            <div className="cmpf-lightbox-nav">
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  onChangeIdx((activeIdx - 1 + photos.length) % photos.length)
                }
              >
                <ArrowRightIcon className="cmpf-lightbox-back-icon" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => onChangeIdx((activeIdx + 1) % photos.length)}
              >
                <span>Next</span>
                <ArrowRightIcon />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
