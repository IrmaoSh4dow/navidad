import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

type ImageViewerProps = {
  src: string
  alt: string
  missingLabel: string
  fileName: string
  missing: boolean
  onClose: () => void
  onDownload: () => void
}

export function ImageViewer({
  src,
  alt,
  missingLabel,
  fileName,
  missing,
  onClose,
  onDownload,
}: ImageViewerProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  return createPortal(
    <div
      className="viewer"
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
    >
      <div
        className="viewer-frame"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="icon-btn viewer-close"
          onClick={onClose}
          aria-label="Cerrar visor"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M6 6 L18 18 M18 6 L6 18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            />
          </svg>
        </button>
        {missing ? (
          <div className="poster-placeholder viewer-placeholder">
            <div>
              <strong>Cartel pendiente</strong>
              <p>Coloca el archivo {missingLabel} en public/images/.</p>
            </div>
          </div>
        ) : (
          <img src={src} alt={alt} />
        )}
        <div className="viewer-actions">
          <button
            type="button"
            className="btn"
            disabled={missing}
            onClick={onDownload}
          >
            Descargar {fileName}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
