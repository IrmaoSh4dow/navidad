import { useState } from 'react'
import { ImageViewer } from './ImageViewer'
import { ProgressMap } from './ProgressMap'

type Poster = {
  id: string
  src: string
  alt: string
  caption: string
  fileName: string
}

const posters: Poster[] = [
  {
    id: 'wanted',
    src: '/images/cartel.png',
    alt: 'Cartel de se busca de Sara',
    caption: 'Se busca',
    fileName: 'cartel.png',
  },
  {
    id: 'crew',
    src: '/images/mugiwara-crew.png',
    alt: 'Cartel de la tripulación de los Mugiwara con Sara',
    caption: 'La tripulación',
    fileName: 'mugiwara-crew.png',
  },
  {
    id: 'dinner',
    src: '/images/la-cena.png',
    alt: 'La cena',
    caption: 'LA CENA',
    fileName: 'la-cena.png',
  },
  {
    id: 'captain',
    src: '/images/eterna-capitana.png',
    alt: 'Eterna capitana',
    caption: 'ETERNA CAPITANA',
    fileName: 'eterna-capitana.png',
  },
]

type TreasureProps = {
  onRestart: () => void
}

function downloadPoster(src: string, fileName: string) {
  const link = document.createElement('a')
  link.href = src
  link.download = fileName
  document.body.appendChild(link)
  link.click()
  link.remove()
}

export function Treasure({ onRestart }: TreasureProps) {
  const [missing, setMissing] = useState<Record<string, boolean>>({})
  const [active, setActive] = useState<Poster | null>(null)

  return (
    <section className="treasure-screen anim-stage" aria-labelledby="treasure-title">
      <header className="treasure-header">
        <ProgressMap current={3} />
        <p className="treasure-kicker">Última escala</p>
        <h1 id="treasure-title" className="treasure-title">
          El tesoro de esta aventura
        </h1>
        <p className="treasure-lead">
          Hay personas que merecen su propio lugar en la historia.
        </p>
      </header>

      <div className="poster-gallery">
        {posters.map((poster) => {
          const isMissing = Boolean(missing[poster.id])
          return (
            <article key={poster.id} className="poster-card">
              <button
                type="button"
                className="poster-open"
                onClick={() => setActive(poster)}
                aria-label={`Abrir ${poster.alt}`}
              >
                {isMissing ? (
                  <div className="poster-placeholder">
                    <div>
                      <strong>Cartel pendiente</strong>
                      <p>
                        Añade <code>{poster.fileName}</code> en{' '}
                        <code>public/images/</code>.
                      </p>
                    </div>
                  </div>
                ) : (
                  <img
                    src={poster.src}
                    alt={poster.alt}
                    onError={() =>
                      setMissing((current) => ({ ...current, [poster.id]: true }))
                    }
                  />
                )}
                <p className="poster-caption">{poster.caption}</p>
              </button>
              <div className="poster-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled={isMissing}
                  onClick={() => downloadPoster(poster.src, poster.fileName)}
                >
                  Descargar imagen
                </button>
              </div>
            </article>
          )
        })}
      </div>

      <footer className="treasure-footer">
        <p className="treasure-close">
          Una aventura que siempre merecerá ser contada.
        </p>
        <p className="treasure-sign">Feliz Navidad, Sara.</p>
        <div className="treasure-actions">
          <button type="button" className="btn btn-secondary" onClick={onRestart}>
            Volver al inicio
          </button>
        </div>
      </footer>

      {active ? (
        <ImageViewer
          src={active.src}
          alt={active.alt}
          missingLabel={active.fileName}
          fileName={active.fileName}
          missing={Boolean(missing[active.id])}
          onClose={() => setActive(null)}
          onDownload={() => downloadPoster(active.src, active.fileName)}
        />
      ) : null}
    </section>
  )
}
