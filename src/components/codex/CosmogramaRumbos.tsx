import { RUMBOS } from '../../data/rumbos';
import type { RumboId } from '../../engine/types';

interface CosmogramaRumbosProps {
  signoRumbo: RumboId;
  trecenaRumbo: RumboId;
}

/**
 * Cosmograma esquemático inspirado en el Códice Fejérváry-Mayer, lám. 1:
 * Este arriba (Tlahuiztlampa), Norte a la izquierda (Mictlampa),
 * Oeste abajo (Cihuatlampa) y Sur a la derecha (Huitztlampa).
 */
export function CosmogramaRumbos({ signoRumbo, trecenaRumbo }: CosmogramaRumbosProps) {
  const petalFill = (id: RumboId) => {
    if (id === signoRumbo) return RUMBOS[id].colorCss;
    if (id === trecenaRumbo) return RUMBOS[id].colorSoftCss;
    return '#F6F1E5';
  };

  const petalStroke = (id: RumboId) => {
    if (id === signoRumbo || id === trecenaRumbo) return RUMBOS[id].colorCss;
    return 'rgba(31,27,24,0.22)';
  };

  const textFill = (id: RumboId) => (id === signoRumbo ? '#FBF8F1' : '#1F1B18');

  const markerLabel = (id: RumboId) => {
    if (id === signoRumbo && id === trecenaRumbo) return 'Signo · Trec.';
    if (id === signoRumbo) return 'Signo';
    if (id === trecenaRumbo) return 'Trecena';
    return '';
  };

  const petals: Array<{ id: RumboId; path: string; tx: number; ty: number; label: string }> = [
    {
      id: 'este',
      path: 'M82 82 L68 38 C68 18 132 18 132 38 L118 82 Z',
      tx: 100,
      ty: 44,
      label: 'Este',
    },
    {
      id: 'sur',
      path: 'M118 82 L162 68 C182 68 182 132 162 132 L118 118 Z',
      tx: 156,
      ty: 98,
      label: 'Sur',
    },
    {
      id: 'oeste',
      path: 'M118 118 L132 162 C132 182 68 182 68 162 L82 118 Z',
      tx: 100,
      ty: 154,
      label: 'Oeste',
    },
    {
      id: 'norte',
      path: 'M82 118 L38 132 C18 132 18 68 38 68 L82 82 Z',
      tx: 44,
      ty: 98,
      label: 'Norte',
    },
  ];

  return (
    <svg
      width="200"
      height="200"
      viewBox="0 0 200 200"
      role="img"
      aria-label={`Cosmograma: signo al ${RUMBOS[signoRumbo].direccion}, trecena al ${RUMBOS[trecenaRumbo].direccion}`}
    >
      <circle cx="100" cy="100" r="95" fill="none" stroke="rgba(31,27,24,0.12)" strokeDasharray="3 4" />
      {petals.map((p) => {
        const marker = markerLabel(p.id);
        return (
          <g key={p.id}>
            <path
              d={p.path}
              fill={petalFill(p.id)}
              stroke={petalStroke(p.id)}
              strokeWidth={p.id === signoRumbo || p.id === trecenaRumbo ? 2 : 1.2}
            />
            <text
              x={p.tx}
              y={marker ? p.ty - 3 : p.ty + 3}
              textAnchor="middle"
              fill={textFill(p.id)}
              fontSize="11"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
            >
              {p.label}
            </text>
            {marker && (
              <text
                x={p.tx}
                y={p.ty + 10}
                textAnchor="middle"
                fill={textFill(p.id)}
                fontSize="8.2"
                fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
                opacity="0.92"
              >
                {marker}
              </text>
            )}
          </g>
        );
      })}
      {/* Centro — Tlalxicco */}
      <rect
        x="79"
        y="79"
        width="42"
        height="42"
        rx="6"
        fill="#FBF8F1"
        stroke="#1F1B18"
        strokeWidth="1.5"
      />
      <circle cx="100" cy="100" r="10" fill="none" stroke="#9C7A2B" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="3" fill="#9E2A2B" />
    </svg>
  );
}
