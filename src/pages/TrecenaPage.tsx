import { useEffect, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ChalchihuiteNumeral } from '../components/codex/ChalchihuiteNumeral';
import { TRECENAS } from '../data/trecenas';
import {
  calculateTonalli,
  formatCivilDate,
  getTodayCivilDate,
  getTrecenaByIndex,
} from '../engine/alfonsoCaso';
import type { RumboId } from '../engine/types';

interface TrecenaPageProps {
  onRumboChange: (rumbo: RumboId) => void;
}

export function TrecenaPage({ onRumboChange }: TrecenaPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const today = useMemo(() => getTodayCivilDate(), []);
  const todayISO = formatCivilDate(today);
  const todayTonalli = useMemo(() => calculateTonalli(today, 'manana'), [today]);

  const rawParam = searchParams.get('t');
  const parsedIdx = rawParam !== null ? Number(rawParam) : NaN;
  const trecenaIndex =
    Number.isInteger(parsedIdx) && parsedIdx >= 0 && parsedIdx < 20
      ? parsedIdx
      : todayTonalli.trecenaIndex;

  const days = useMemo(() => getTrecenaByIndex(trecenaIndex, today), [trecenaIndex, today]);
  const firstDay = days[0];

  useEffect(() => {
    onRumboChange(firstDay.rumboTrecena.id);
  }, [firstDay.rumboTrecena.id, onRumboChange]);

  const setTrecena = (nextIdx: number) => {
    const wrapped = ((nextIdx % 20) + 20) % 20;
    setSearchParams({ t: String(wrapped) });
  };

  return (
    <div>
      <header className="page-header">
        <p className="eyebrow">Lámina en biombo · 13 días</p>
        <h1 className="page-title">Lámina de la Trecena</h1>
        <p className="page-lead">
          Recorre las veinte trecenas del <em>tonalpohualli</em> con sus deidades patronas, los
          descensos de las <em>Cihuateteo</em>, los días de los <em>Ahuiateteo</em> y los nombres
          rituales.
        </p>
      </header>

      <div className="trecena-controls">
        <div className="date-nav-group">
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setTrecena(trecenaIndex - 1)}
          >
            <ChevronLeft size={15} />
            <span>Anterior</span>
          </button>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setTrecena(trecenaIndex + 1)}
          >
            <span>Siguiente</span>
            <ChevronRight size={15} />
          </button>
        </div>

        <select
          aria-label="Elegir trecena"
          className="select-input"
          style={{ width: 'auto', minWidth: 220 }}
          value={trecenaIndex}
          onChange={(e) => setTrecena(Number(e.target.value))}
        >
          {TRECENAS.map((t, idx) => (
            <option key={t.id} value={idx}>
              {t.orden}. {t.nombre} ({t.espanol})
            </option>
          ))}
        </select>
      </div>

      <section className="trecena-hero">
        <div className="trecena-hero-layout">
          <div className="patron-thumbs">
            {firstDay.patronosTrecena.slice(0, 2).map((p) => (
              <div key={p.id} className="art-frame" style={{ width: 112, height: 112 }}>
                <img src={p.imagen} alt={p.nombre} />
              </div>
            ))}
          </div>

          <div>
            <p className="eyebrow">
              Trecena {firstDay.trecena.orden}/20 · {firstDay.rumboTrecena.nombre} (
              {firstDay.rumboTrecena.direccion})
            </p>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.8rem, 4vw, 2.4rem)',
                margin: '0 0 0.25rem',
                lineHeight: 1.08,
              }}
            >
              {firstDay.trecena.nombre} — {firstDay.trecena.titulo}
            </h2>
            <p style={{ margin: '0 0 0.6rem', color: 'var(--ink-secondary)', fontSize: '0.96rem' }}>
              <strong>Deidad(es) patrona(s):</strong> {firstDay.trecena.patronNota}.
            </p>
            <p style={{ margin: '0 0 0.5rem', fontSize: '0.98rem' }}>
              {firstDay.trecena.narrativa}
            </p>
            <p className="doc-source">Fuente: {firstDay.trecena.fuente}</p>
          </div>
        </div>
      </section>

      <section aria-label="Tira de 13 días de la trecena" className="biombo-strip">
        {days.map((d) => {
          const isToday = d.fechaEfectivaISO === todayISO;
          const hasDescenso = d.eventosRituales.some((e) => e.tipo === 'cihuateteo-descenso');
          const hasAhuia = d.eventosRituales.some((e) => e.tipo === 'ahuiateteo');
          const hasRitual = d.eventosRituales.some((e) => e.tipo === 'nombre-ritual');

          return (
            <button
              key={d.fechaEfectivaISO}
              type="button"
              className={`biombo-cell${isToday ? ' today' : ''}`}
              onClick={() => navigate(`/?fecha=${d.fechaEfectivaISO}`)}
              title={`Abrir lectura de ${d.numeral.valor} ${d.signo.nombre}`}
            >
              <span className="biombo-day-num">
                {isToday ? 'Hoy · ' : ''}Día {d.diaEnTrecena}
              </span>
              <ChalchihuiteNumeral
                value={d.numeral.valor}
                nahuatl={d.numeral.nahuatl}
                rumboId={d.rumboSigno.id}
                compact
                showLabel={false}
              />
              <div className="art-frame" style={{ width: 78, height: 78, padding: '0.25rem' }}>
                <img src={d.signo.imagen} alt={d.signo.nombre} loading="lazy" />
              </div>
              <span className="biombo-sign-name">
                {d.numeral.valor} {d.signo.nombre}
              </span>
              <span className="biombo-date">{d.fechaEfectivaISO.slice(5)}</span>
              {(hasDescenso || hasAhuia || hasRitual || d.nocheCompartidaCierre) && (
                <div className="biombo-dots">
                  {hasDescenso && <span className="tiny-tag cihua">Cihuateteo</span>}
                  {hasAhuia && <span className="tiny-tag ahuia">Ahuiateteo</span>}
                  {hasRitual && <span className="tiny-tag ritual">Ritual</span>}
                  {d.nocheCompartidaCierre && (
                    <span className="tiny-tag cihua">Noche 8+9</span>
                  )}
                </div>
              )}
            </button>
          );
        })}
      </section>
    </div>
  );
}
