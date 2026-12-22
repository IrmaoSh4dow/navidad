import { useState } from 'react'
import { introLegend } from '../data/intro'

export function HeroesScene() {
  const [photoReady, setPhotoReady] = useState(false)
  const [photoMissing, setPhotoMissing] = useState(false)

  return (
    <figure className="heroes-scene">
      {!photoMissing ? (
        <img
          className={`heroes-photo ${photoReady ? 'is-ready' : ''}`}
          src={introLegend.imageSrc}
          alt={introLegend.imageAlt}
          onLoad={() => setPhotoReady(true)}
          onError={() => setPhotoMissing(true)}
        />
      ) : null}

      {photoMissing || !photoReady ? (
        <svg
          className="heroes-illustration"
          viewBox="0 0 860 520"
          role="img"
          aria-label={introLegend.imageAlt}
        >
          <defs>
            <linearGradient id="heroes-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#07131c" />
              <stop offset="55%" stopColor="#173b50" />
              <stop offset="100%" stopColor="#0c1c28" />
            </linearGradient>
            <linearGradient id="heroes-trail" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#b89450" stopOpacity="0" />
              <stop offset="100%" stopColor="#f2e2be" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <rect width="860" height="520" fill="url(#heroes-sky)" />
          <g fill="#f7ecd2">
            <circle cx="80" cy="70" r="1.6" />
            <circle cx="140" cy="120" r="1.2" />
            <circle cx="210" cy="54" r="1.8" />
            <circle cx="290" cy="96" r="1.3" />
            <circle cx="360" cy="42" r="1.5" />
            <circle cx="430" cy="88" r="1.1" />
            <circle cx="510" cy="36" r="1.7" />
            <circle cx="590" cy="78" r="1.2" />
            <circle cx="670" cy="48" r="1.6" />
            <circle cx="760" cy="92" r="1.3" />
            <circle cx="800" cy="40" r="1.8" />
            <circle cx="120" cy="180" r="1.1" />
            <circle cx="740" cy="160" r="1.2" />
          </g>
          <circle cx="690" cy="78" r="28" fill="#d9bf8b" opacity="0.85" />
          <path
            d="M40 390 C 160 340, 250 410, 360 360 C 470 310, 560 390, 700 340 C 780 312, 830 350, 860 330 L 860 520 L 0 520 Z"
            fill="#102838"
          />
          <path
            d="M0 430 C 140 390, 240 450, 380 410 C 520 370, 640 440, 860 400 L 860 520 L 0 520 Z"
            fill="#0a1c28"
          />
          <path
            d="M210 340 C 280 280, 340 250, 400 210"
            fill="none"
            stroke="url(#heroes-trail)"
            strokeWidth="3"
          />
          <path
            d="M470 360 C 530 300, 590 250, 650 190"
            fill="none"
            stroke="url(#heroes-trail)"
            strokeWidth="3"
          />
          <g transform="translate(392 168) rotate(-28)">
            <ellipse cx="0" cy="18" rx="10" ry="16" fill="#f2e2be" />
            <path d="M-8 30 L-22 62 L-6 50 L0 78 L8 50 L24 64 L10 30 Z" fill="#d9bf8b" />
            <path d="M-18 36 L-46 28 L-20 48" fill="#a62925" />
            <path d="M18 36 L48 24 L22 50" fill="#a62925" />
            <circle cx="0" cy="8" r="8" fill="#3d291b" />
          </g>
          <g transform="translate(642 148) rotate(-24)">
            <ellipse cx="0" cy="18" rx="10" ry="16" fill="#f2e2be" />
            <path d="M-8 30 L-22 62 L-6 50 L0 78 L8 50 L24 64 L10 30 Z" fill="#d9bf8b" />
            <path d="M-18 36 L-46 28 L-20 48" fill="#173b50" />
            <path d="M18 36 L48 24 L22 50" fill="#173b50" />
            <circle cx="0" cy="8" r="8" fill="#3d291b" />
          </g>
          <text x="392" y="292" textAnchor="middle" fill="#f2e2be" fontSize="22" fontFamily="Cinzel, serif">
            H
          </text>
          <text x="642" y="272" textAnchor="middle" fill="#f2e2be" fontSize="22" fontFamily="Cinzel, serif">
            V
          </text>
        </svg>
      ) : null}
      <figcaption>Agentes H y V</figcaption>
    </figure>
  )
}
