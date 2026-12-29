import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  BookmarkCheck,
  CalendarDays,
  ChevronDown,
  Clock,
  Info,
  Share2,
} from 'lucide-react';
import { formatCivilDateLongEs } from '../engine/alfonsoCaso';
import type { TonalliResult } from '../engine/types';
import { ChalchihuiteNumeral } from './codex/ChalchihuiteNumeral';
import { CosmogramaRumbos } from './codex/CosmogramaRumbos';
import { XicalcoliuhquiDivider } from './codex/XicalcoliuhquiDivider';

interface TonalliReadingViewProps {
  result: TonalliResult;
  personName?: string;
  showBirthNote?: boolean;
  saved: boolean;
  onToggleSave: () => void;
  onOpenShare: () => void;
}

const CALIFICACION_LABEL: Record<string, string> = {
  fasto: 'Tradición: fasto',
  nefasto: 'Tradición: cautela / nefasto',
  indiferente: 'Tradición: indiferente',
};

const AUGURIO_LABEL: Record<string, { label: string; className: string }> = {
  buena: { label: 'Augurio nocturno: buena', className: 'badge-fasto' },
  mala: { label: 'Augurio nocturno: mala', className: 'badge-nefasto' },
  indiferente: { label: 'Augurio nocturno: indiferente', className: 'badge-indiferente' },
};

export function TonalliReadingView({
  result,
  personName,
  showBirthNote = false,
  saved,
  onToggleSave,
  onOpenShare,
}: TonalliReadingViewProps) {
  const [showYearNote, setShowYearNote] = useState(false);

  const nightMeta = result.senorNoche.rolNoche
    ? AUGURIO_LABEL[result.senorNoche.rolNoche.augurio]
    : AUGURIO_LABEL.indiferente;

  return (
    <article aria-label={`Tonalli ${result.numeral.valor} ${result.signo.nombre}`}>
      {/* Franja de contexto civil + Portador del Año */}
      <div className="context-strip">
        <span className="context-date">
          {formatCivilDateLongEs(result.fechaCivil)}
          {result.esFechaJuliana && ' (calendario juliano)'}
          {result.ajusteHorarioAplicado &&
            ` · Tonalli de ${formatCivilDateLongEs(result.fechaEfectiva)}`}
        </span>

        <div className="year-bearer-wrap">
          <button
            type="button"
            className="year-bearer-chip"
            onClick={() => setShowYearNote((prev) => !prev)}
            aria-expanded={showYearNote}
          >
            <span>Año {result.portadorAnio.etiqueta}</span>
            <Info size={13} />
          </button>
        </div>
      </div>

      {showYearNote && (
        <div className="year-bearer-note">
          <strong>Portador del Año ({result.portadorAnio.etiqueta} · {result.portadorAnio.signoEspanol}):</strong>{' '}
          {result.portadorAnio.notaCorrelacion}
        </div>
      )}

      {(showBirthNote || result.ajusteHorarioAplicado) && (
        <div
          className={`time-note-banner${result.ajusteHorarioAplicado ? ' shifted' : ''}`}
          role="note"
        >
          <Clock size={16} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>
            {result.ajusteHorarioAplicado ? (
              <>
                <strong>Ajuste por amanecer (hualmomana):</strong> {result.notaHorario}
              </>
            ) : (
              result.notaHorario
            )}
          </span>
        </div>
      )}

      {/* Lámina Principal (Hero) */}
      <section className="hero-plate">
        <div className="hero-layout">
          <div className="art-frame art-frame-hero">
            <img
              src={result.signo.imagen}
              alt={`${result.signo.nombre} (${result.signo.espanol})`}
            />
          </div>

          <div className="hero-info">
            <span className="hero-eyebrow">
              {result.rumboSigno.nombre} · {result.rumboSigno.direccion}
            </span>
            {personName && personName.trim() !== '' && (
              <p className="hero-person">Tonalli de {personName.trim()}</p>
            )}

            <ChalchihuiteNumeral
              value={result.numeral.valor}
              nahuatl={result.numeral.nahuatl}
              rumboId={result.rumboSigno.id}
            />

            <h1 className="hero-title">
              {result.numeral.nahuatl} {result.signo.nombre}
            </h1>
            <p className="hero-subtitle">
              {result.numeral.valor} · {result.signo.espanol}
            </p>
            <p className="hero-pron">
              Pronunciación: {result.numeral.pronunciacion} · {result.signo.pronunciacion}
            </p>

            <div className="hero-badges">
              <Link
                to={`/trecena?t=${result.trecenaIndex}`}
                className="badge badge-rumbo"
                title="Abrir la Lámina completa de esta trecena"
              >
                <CalendarDays size={13} />
                <span>
                  Trecena {result.trecena.nombre} (día {result.diaEnTrecena}/13)
                </span>
              </Link>
              <span className={`badge badge-${result.numeral.calificacion}`}>
                {CALIFICACION_LABEL[result.numeral.calificacion]}
              </span>
            </div>

            <div className="hero-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={onOpenShare}
              >
                <Share2 size={15} />
                <span>Tarjeta y enlace</span>
              </button>
              <button
                type="button"
                className="btn"
                onClick={onToggleSave}
              >
                {saved ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
                <span>{saved ? 'Guardado' : 'Guardar tonalli'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Avisos Rituales Especiales */}
      {result.eventosRituales.length > 0 && (
        <section className="ritual-alerts" aria-label="Eventos y nombres rituales del día">
          {result.eventosRituales.map((ev, idx) => (
            <details key={`${ev.tipo}-${idx}`} className={`ritual-alert ${ev.tipo}`}>
              <summary>
                {ev.imagen && (
                  <div className="art-frame art-frame-mini">
                    <img src={ev.imagen} alt="" />
                  </div>
                )}
                <div className="ritual-alert-body">
                  <p className="ritual-alert-kicker">
                    {ev.tipo === 'cihuateteo-descenso'
                      ? 'Descenso cada 52 días'
                      : ev.tipo === 'cihuateteo-trecena'
                        ? 'Contexto de trecena occidental'
                        : ev.tipo === 'ahuiateteo'
                          ? 'Macuiltonaleque · Numeral 5 del Sur'
                          : 'Nombre ritual · Nahuallatolli'}
                  </p>
                  <h2 className="ritual-alert-title">{ev.titulo}</h2>
                  <p className="ritual-alert-summary">{ev.resumen}</p>
                </div>
                <ChevronDown size={18} style={{ color: 'var(--ink-muted)', flexShrink: 0 }} />
              </summary>
              <div className="ritual-alert-detail">
                <p style={{ margin: '0.75rem 0 0.4rem' }}>
                  <strong>{ev.subtitulo}:</strong> {ev.narrativa}
                </p>
                <p className="doc-source">Fuente: {ev.fuente}</p>
              </div>
            </details>
          ))}
        </section>
      )}

      {/* Encabezado de las 7 Fichas Documentales */}
      <div className="section-label-row">
        <h2 className="section-label">Capas documentales del día</h2>
        <XicalcoliuhquiDivider compact />
      </div>

      <section className="cards-grid">
        {/* 1. Signo del Día */}
        <details className="doc-card">
          <summary>
            <div className="doc-card-head">
              <span className="doc-card-kicker">1 · Signo del día ({result.signo.orden}/20)</span>
              <span className="doc-card-toggle">
                Leer más <ChevronDown size={14} />
              </span>
            </div>
            <div className="doc-card-main">
              <div className="art-frame art-frame-thumb">
                <img src={result.signo.imagen} alt={result.signo.nombre} loading="lazy" />
              </div>
              <div>
                <h3 className="doc-card-title">{result.signo.nombre}</h3>
                <p className="doc-card-sub">
                  {result.signo.espanol} · Tutela: {result.patronSigno.nombre}
                </p>
              </div>
            </div>
            <p className="doc-card-resumen">{result.signo.resumen}</p>
          </summary>
          <div className="doc-card-expanded">
            <p>{result.signo.narrativa}</p>
            <p>
              <strong>Deidad patrona del signo:</strong> {result.patronSigno.nombre} —{' '}
              {result.patronSigno.resumen}
            </p>
            <p className="doc-source">Fuente: {result.signo.fuente}</p>
          </div>
        </details>

        {/* 2. Numeral (1–13) */}
        <details className="doc-card">
          <summary>
            <div className="doc-card-head">
              <span className="doc-card-kicker">2 · Numeral ({result.numeral.valor}/13)</span>
              <span className="doc-card-toggle">
                Leer más <ChevronDown size={14} />
              </span>
            </div>
            <div className="doc-card-main">
              <ChalchihuiteNumeral
                value={result.numeral.valor}
                nahuatl={result.numeral.nahuatl}
                rumboId={result.rumboSigno.id}
                compact
                showLabel={false}
              />
              <div>
                <h3 className="doc-card-title">
                  {result.numeral.valor} · {result.numeral.nahuatl}
                </h3>
                <p className="doc-card-sub">
                  {result.numeral.titulo} · {result.numeral.pronunciacion}
                </p>
              </div>
            </div>
            <p className="doc-card-resumen">{result.numeral.resumen}</p>
          </summary>
          <div className="doc-card-expanded">
            <p>{result.numeral.narrativa}</p>
            <p className="doc-source">Fuente: {result.numeral.fuente}</p>
          </div>
        </details>

        {/* 3. Trecena y Deidades Patronas */}
        <details className="doc-card span-2">
          <summary>
            <div className="doc-card-head">
              <span className="doc-card-kicker">
                3 · Trecena ({result.trecena.orden}/20) · Día {result.diaEnTrecena} de 13
              </span>
              <span className="doc-card-toggle">
                Leer más <ChevronDown size={14} />
              </span>
            </div>
            <div className="doc-card-main">
              <div className="patron-thumbs">
                {result.patronosTrecena.slice(0, 2).map((p) => (
                  <div key={p.id} className="art-frame art-frame-thumb">
                    <img src={p.imagen} alt={p.nombre} loading="lazy" />
                  </div>
                ))}
              </div>
              <div>
                <h3 className="doc-card-title">
                  {result.trecena.nombre} — {result.trecena.titulo}
                </h3>
                <p className="doc-card-sub">
                  Patrono(s): {result.patronosTrecena.map((p) => p.nombre).join(', ')} ·{' '}
                  {result.rumboTrecena.nombre}
                </p>
              </div>
            </div>
            <p className="doc-card-resumen">{result.trecena.resumen}</p>
          </summary>
          <div className="doc-card-expanded">
            <p>{result.trecena.narrativa}</p>
            <p>
              <strong>Registro de patronato:</strong> {result.trecena.patronNota}.
            </p>
            <div style={{ marginTop: '0.75rem' }}>
              <Link to={`/trecena?t=${result.trecenaIndex}`} className="btn btn-sm">
                <CalendarDays size={14} />
                <span>Ver la lámina de 13 días de {result.trecena.nombre}</span>
              </Link>
            </div>
            <p className="doc-source">Fuente: {result.trecena.fuente}</p>
          </div>
        </details>

        {/* 4. Señor del Día */}
        <details className="doc-card">
          <summary>
            <div className="doc-card-head">
              <span className="doc-card-kicker">
                4 · Señor del Día ({result.senorDia.rolDia?.orden ?? result.numeral.valor}/13)
              </span>
              <span className="doc-card-toggle">
                Leer más <ChevronDown size={14} />
              </span>
            </div>
            <div className="doc-card-main">
              <div className="art-frame art-frame-thumb">
                <img src={result.senorDia.imagen} alt={result.senorDia.nombre} loading="lazy" />
              </div>
              <div>
                <h3 className="doc-card-title">{result.senorDia.nombre}</h3>
                <p className="doc-card-sub">{result.senorDia.epitetos}</p>
              </div>
            </div>
            <p className="doc-card-resumen">
              {result.senorDia.rolDia?.resumen ?? result.senorDia.resumen}
            </p>
          </summary>
          <div className="doc-card-expanded">
            <p>{result.senorDia.rolDia?.narrativa}</p>
            <p>{result.senorDia.narrativa}</p>
            <p className="doc-source">Fuente: {result.senorDia.fuente}</p>
          </div>
        </details>

        {/* 5. Volátil Acompañante */}
        <details className="doc-card">
          <summary>
            <div className="doc-card-head">
              <span className="doc-card-kicker">5 · Volátil ({result.volatil.orden}/13)</span>
              <span className="doc-card-toggle">
                Leer más <ChevronDown size={14} />
              </span>
            </div>
            <div className="doc-card-main">
              <div className="art-frame art-frame-thumb">
                <img src={result.volatil.imagen} alt={result.volatil.nombre} loading="lazy" />
              </div>
              <div>
                <h3 className="doc-card-title">{result.volatil.nombre}</h3>
                <p className="doc-card-sub">
                  {result.volatil.espanol} · {result.volatil.pronunciacion}
                </p>
              </div>
            </div>
            <p className="doc-card-resumen">{result.volatil.resumen}</p>
          </summary>
          <div className="doc-card-expanded">
            <p>{result.volatil.narrativa}</p>
            <p className="doc-source">Fuente: {result.volatil.fuente}</p>
          </div>
        </details>

        {/* 6. Señor de la Noche */}
        <details className="doc-card span-2">
          <summary>
            <div className="doc-card-head">
              <span className="doc-card-kicker">
                6 · Señor de la Noche{' '}
                {result.nocheCompartidaCierre
                  ? '(Noche compartida 8 y 9 · Cierre de ciclo)'
                  : `(${result.senorNoche.rolNoche?.orden ?? ''}/9)`}
              </span>
              <span className="doc-card-toggle">
                Leer más <ChevronDown size={14} />
              </span>
            </div>
            <div className="doc-card-main">
              <div className="patron-thumbs">
                <div className="art-frame art-frame-thumb">
                  <img
                    src={result.senorNoche.imagen}
                    alt={result.senorNoche.nombre}
                    loading="lazy"
                  />
                </div>
                {result.senorNocheSecundario && (
                  <div className="art-frame art-frame-thumb">
                    <img
                      src={result.senorNocheSecundario.imagen}
                      alt={result.senorNocheSecundario.nombre}
                      loading="lazy"
                    />
                  </div>
                )}
              </div>
              <div>
                <h3 className="doc-card-title">
                  {result.senorNocheSecundario
                    ? `${result.senorNoche.nombre} y ${result.senorNocheSecundario.nombre}`
                    : result.senorNoche.nombre}
                </h3>
                <p className="doc-card-sub" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center', marginTop: '0.28rem' }}>
                  <span className={`badge ${nightMeta.className}`}>{nightMeta.label}</span>
                  <span>{result.senorNoche.epitetos}</span>
                </p>
              </div>
            </div>
            <p className="doc-card-resumen">
              {result.senorNoche.rolNoche?.resumen ?? result.senorNoche.resumen}
            </p>
          </summary>
          <div className="doc-card-expanded">
            <p>{result.senorNoche.rolNoche?.narrativa}</p>
            {result.senorNoche.rolNoche && (
              <p>
                <strong>Nota de augurio:</strong> {result.senorNoche.rolNoche.notaAugurio}
              </p>
            )}
            {result.senorNocheSecundario && (
              <p>
                <strong>Noche compartida de 13 Xochitl (Códice Borbónico):</strong>{' '}
                Al cerrar el ciclo de 260 días, <strong>{result.senorNoche.nombre}</strong> (n.º 8) y{' '}
                <strong>{result.senorNocheSecundario.nombre}</strong> (n.º 9) comparten la última
                noche para que el siguiente <em>1 Cipactli</em> reinicie en Xiuhtecuhtli.{' '}
                {result.senorNocheSecundario.rolNoche?.narrativa}
              </p>
            )}
            <p className="doc-source">Fuente: {result.senorNoche.fuente}</p>
          </div>
        </details>

        {/* 7. Rumbo del Universo */}
        <details className="doc-card span-2">
          <summary>
            <div className="doc-card-head">
              <span className="doc-card-kicker">7 · Rumbo del Universo</span>
              <span className="doc-card-toggle">
                Leer más <ChevronDown size={14} />
              </span>
            </div>
            <div className="doc-card-main">
              <div>
                <h3 className="doc-card-title">
                  {result.rumboSigno.nombre} ({result.rumboSigno.direccion})
                </h3>
                <p className="doc-card-sub">
                  Color tradicional: {result.rumboSigno.colorTradicional} · Trecena orientada a{' '}
                  {result.rumboTrecena.nombre} ({result.rumboTrecena.direccion})
                </p>
              </div>
            </div>
            <p className="doc-card-resumen">{result.rumboSigno.resumen}</p>
          </summary>
          <div className="doc-card-expanded">
            <div className="rumbo-expanded-grid">
              <CosmogramaRumbos
                signoRumbo={result.rumboSigno.id}
                trecenaRumbo={result.rumboTrecena.id}
              />
              <div>
                <p>
                  <strong>Rumbo del signo ({result.rumboSigno.nombre}):</strong>{' '}
                  {result.rumboSigno.narrativa}
                </p>
                {result.rumboTrecena.id !== result.rumboSigno.id && (
                  <p>
                    <strong>Rumbo de la trecena ({result.rumboTrecena.nombre}):</strong>{' '}
                    {result.rumboTrecena.influenciaTrecenas} {result.rumboTrecena.narrativa}
                  </p>
                )}
                <p className="doc-source">Fuente: {result.rumboSigno.fuente}</p>
              </div>
            </div>
          </div>
        </details>
      </section>

      {/* Única línea final de reflexión */}
      <section className="closing-reflection" aria-label="Reflexión final del día">
        <XicalcoliuhquiDivider />
        <p>{result.lineaReflexion}</p>
      </section>
    </article>
  );
}
