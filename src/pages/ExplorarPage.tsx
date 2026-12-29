import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, Search, X } from 'lucide-react';
import { CosmogramaRumbos } from '../components/codex/CosmogramaRumbos';
import { GLOSARIO } from '../data/glosario';
import { RUMBOS, RUMBOS_ORDEN } from '../data/rumbos';
import { SIGNOS } from '../data/signos';
import { TETEO } from '../data/teteo';
import { TRECENAS } from '../data/trecenas';
import { VOLATILES } from '../data/volatiles';

type ExploreTab = 'signos' | 'trecenas' | 'teteo' | 'volatiles' | 'rumbos' | 'glosario';

interface DetailModalData {
  kicker: string;
  title: string;
  subtitle: string;
  imagen?: string;
  body: string;
  extra?: string;
  fuente: string;
  trecenaLinkIdx?: number;
}

const TABS: Array<{ id: ExploreTab; label: string }> = [
  { id: 'signos', label: '20 Signos' },
  { id: 'trecenas', label: '20 Trecenas' },
  { id: 'teteo', label: '33 Teteo' },
  { id: 'volatiles', label: '13 Volátiles' },
  { id: 'rumbos', label: '4 Rumbos' },
  { id: 'glosario', label: 'Glosario Náhuatl' },
];

export function ExplorarPage() {
  const [tab, setTab] = useState<ExploreTab>('signos');
  const [query, setQuery] = useState('');
  const [detail, setDetail] = useState<DetailModalData | null>(null);

  const q = query.trim().toLowerCase();

  const filteredSignos = useMemo(
    () =>
      SIGNOS.filter(
        (s) =>
          !q ||
          s.nombre.toLowerCase().includes(q) ||
          s.espanol.toLowerCase().includes(q) ||
          s.resumen.toLowerCase().includes(q),
      ),
    [q],
  );

  const filteredTrecenas = useMemo(
    () =>
      TRECENAS.filter(
        (t) =>
          !q ||
          t.nombre.toLowerCase().includes(q) ||
          t.espanol.toLowerCase().includes(q) ||
          t.titulo.toLowerCase().includes(q) ||
          t.patronNota.toLowerCase().includes(q),
      ),
    [q],
  );

  const teteoList = useMemo(() => Object.values(TETEO), []);
  const filteredTeteo = useMemo(
    () =>
      teteoList.filter(
        (d) =>
          !q ||
          d.nombre.toLowerCase().includes(q) ||
          d.epitetos.toLowerCase().includes(q) ||
          d.dominio.toLowerCase().includes(q),
      ),
    [teteoList, q],
  );

  const filteredVolatiles = useMemo(
    () =>
      VOLATILES.filter(
        (v) =>
          !q ||
          v.nombre.toLowerCase().includes(q) ||
          v.espanol.toLowerCase().includes(q) ||
          v.resumen.toLowerCase().includes(q),
      ),
    [q],
  );

  const filteredGlosario = useMemo(
    () =>
      GLOSARIO.filter(
        (g) =>
          !q ||
          g.termino.toLowerCase().includes(q) ||
          g.definicion.toLowerCase().includes(q) ||
          g.categoria.toLowerCase().includes(q),
      ),
    [q],
  );

  return (
    <div>
      <header className="page-header">
        <p className="eyebrow">Archivo del Tonalamatl</p>
        <h1 className="page-title">Explorar y Glosario</h1>
        <p className="page-lead">
          Consulta libremente los veinte signos, las veinte trecenas, los <em>teteo</em>, los
          volátiles, los cuatro rumbos y términos clave del náhuatl con guía de pronunciación.
        </p>
      </header>

      <div className="explore-toolbar">
        <div className="tabs-row" role="tablist" aria-label="Secciones del explorador">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              className={`tab-btn${tab === t.id ? ' active' : ''}`}
              onClick={() => {
                setTab(t.id);
                setQuery('');
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab !== 'rumbos' && (
          <div className="search-box">
            <Search size={16} />
            <input
              type="search"
              placeholder="Buscar en náhuatl o español…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        )}
      </div>

      {tab === 'signos' && (
        <div className="catalog-grid">
          {filteredSignos.map((s) => (
            <button
              key={s.id}
              type="button"
              className="catalog-card"
              onClick={() =>
                setDetail({
                  kicker: `Signo ${s.orden} de 20 · ${RUMBOS[s.rumboId].nombre}`,
                  title: s.nombre,
                  subtitle: `${s.espanol} · ${s.pronunciacion}`,
                  imagen: s.imagen,
                  body: s.narrativa,
                  extra: `Deidad patrona del signo: ${TETEO[s.patronSignoId].nombre}.`,
                  fuente: s.fuente,
                })
              }
            >
              <div className="art-frame" style={{ width: '100%', maxHeight: 150 }}>
                <img src={s.imagen} alt={s.nombre} loading="lazy" />
              </div>
              <h3>
                {s.orden}. {s.nombre}
              </h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--rumbo-current)', fontFamily: 'var(--font-ui)', fontWeight: 600 }}>
                {s.espanol}
              </p>
              <p>{s.resumen}</p>
            </button>
          ))}
        </div>
      )}

      {tab === 'trecenas' && (
        <div className="catalog-grid">
          {filteredTrecenas.map((t, idx) => (
            <button
              key={t.id}
              type="button"
              className="catalog-card"
              onClick={() =>
                setDetail({
                  kicker: `Trecena ${t.orden} de 20 · ${RUMBOS[t.rumboId].nombre}`,
                  title: `${t.nombre} — ${t.titulo}`,
                  subtitle: t.patronNota,
                  imagen: TETEO[t.patronIds[0]].imagen,
                  body: t.narrativa,
                  extra: t.esOesteCihuateteo
                    ? 'Trecena del Oeste: en su primer día descienden las Cihuateteo.'
                    : undefined,
                  fuente: t.fuente,
                  trecenaLinkIdx: TRECENAS.indexOf(t) >= 0 ? TRECENAS.indexOf(t) : idx,
                })
              }
            >
              <div className="art-frame" style={{ width: 84, height: 84 }}>
                <img src={TETEO[t.patronIds[0]].imagen} alt={t.nombre} loading="lazy" />
              </div>
              <h3>{t.nombre}</h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--rumbo-current)', fontFamily: 'var(--font-ui)', fontWeight: 600 }}>
                {t.titulo}
              </p>
              <p>{t.resumen}</p>
            </button>
          ))}
        </div>
      )}

      {tab === 'teteo' && (
        <div className="catalog-grid">
          {filteredTeteo.map((d) => (
            <button
              key={d.id}
              type="button"
              className="catalog-card"
              onClick={() =>
                setDetail({
                  kicker: d.epitetos,
                  title: d.nombre,
                  subtitle: `${d.dominio} · ${d.pronunciacion}`,
                  imagen: d.imagen,
                  body: d.narrativa,
                  extra: [
                    d.rolDia ? `Señor del Día #${d.rolDia.orden}: ${d.rolDia.resumen}` : null,
                    d.rolNoche
                      ? `Señor de la Noche #${d.rolNoche.orden} (${d.rolNoche.augurio}): ${d.rolNoche.resumen}`
                      : null,
                  ]
                    .filter(Boolean)
                    .join(' · '),
                  fuente: d.fuente,
                })
              }
            >
              <div className="art-frame" style={{ width: '100%', maxHeight: 160 }}>
                <img src={d.imagen} alt={d.nombre} loading="lazy" />
              </div>
              <h3>{d.nombre}</h3>
              <p style={{ fontSize: '0.76rem', color: 'var(--rumbo-current)', fontFamily: 'var(--font-ui)', fontWeight: 600 }}>
                {d.dominio}
              </p>
              <p>{d.resumen}</p>
            </button>
          ))}
        </div>
      )}

      {tab === 'volatiles' && (
        <div className="catalog-grid">
          {filteredVolatiles.map((v) => (
            <button
              key={v.id}
              type="button"
              className="catalog-card"
              onClick={() =>
                setDetail({
                  kicker: `Volátil ${v.orden} de 13 · Acompaña a ${TETEO[v.deidadId].nombre}`,
                  title: v.nombre,
                  subtitle: `${v.espanol} · ${v.pronunciacion}`,
                  imagen: v.imagen,
                  body: v.narrativa,
                  fuente: v.fuente,
                })
              }
            >
              <div className="art-frame" style={{ width: '100%', maxHeight: 150 }}>
                <img src={v.imagen} alt={v.nombre} loading="lazy" />
              </div>
              <h3>
                {v.orden}. {v.nombre.split(' / ')[0]}
              </h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--rumbo-current)', fontFamily: 'var(--font-ui)', fontWeight: 600 }}>
                {v.espanol}
              </p>
              <p>{v.resumen}</p>
            </button>
          ))}
        </div>
      )}

      {tab === 'rumbos' && (
        <div style={{ display: 'grid', gap: '1.25rem' }}>
          <div className="trecena-hero" style={{ display: 'flex', justifyContent: 'center' }}>
            <CosmogramaRumbos signoRumbo="este" trecenaRumbo="sur" />
          </div>
          <div className="cards-grid">
            {RUMBOS_ORDEN.map((id) => {
              const r = RUMBOS[id];
              return (
                <article
                  key={id}
                  className="saved-card"
                  style={{ borderTop: `4px solid ${r.colorCss}` }}
                >
                  <div>
                    <p className="eyebrow" style={{ color: r.colorCss }}>
                      {r.direccion} · {r.colorTradicional}
                    </p>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.65rem',
                        margin: 0,
                      }}
                    >
                      {r.nombre}
                    </h3>
                    <p className="doc-card-sub">
                      {r.nombresAlternos} · {r.pronunciacion}
                    </p>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.96rem' }}>{r.narrativa}</p>
                  <p className="doc-source" style={{ margin: 0 }}>
                    Emblema: {r.signoEmblema} · {r.fuente}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'glosario' && (
        <div className="glossary-list">
          {filteredGlosario.map((g) => (
            <article key={g.termino} className="glossary-item">
              <h3>{g.termino}</h3>
              <p className="glossary-meta">
                {g.pronunciacion} · {g.categoria}
              </p>
              <p>{g.definicion}</p>
              <p className="doc-source" style={{ marginTop: '0.5rem' }}>
                {g.fuente}
              </p>
            </article>
          ))}
        </div>
      )}

      {detail && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDetail(null);
          }}
        >
          <div className="modal-panel">
            <div className="modal-head">
              <div>
                <p className="eyebrow">{detail.kicker}</p>
                <h2 className="modal-title">{detail.title}</h2>
                <p className="doc-card-sub">{detail.subtitle}</p>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setDetail(null)}
                aria-label="Cerrar ficha"
              >
                <X size={18} />
              </button>
            </div>
            {detail.imagen && (
              <div className="art-frame" style={{ maxWidth: 220, margin: '0 auto 1rem' }}>
                <img src={detail.imagen} alt={detail.title} />
              </div>
            )}
            <p style={{ margin: '0 0 0.75rem', fontSize: '1rem' }}>{detail.body}</p>
            {detail.extra && (
              <p style={{ margin: '0 0 0.75rem', fontSize: '0.94rem', color: 'var(--ink-secondary)' }}>
                <strong>Nota:</strong> {detail.extra}
              </p>
            )}
            {detail.trecenaLinkIdx !== undefined && (
              <div style={{ margin: '0.85rem 0' }}>
                <Link
                  to={`/trecena?t=${detail.trecenaLinkIdx}`}
                  className="btn btn-primary btn-sm"
                  onClick={() => setDetail(null)}
                >
                  <CalendarDays size={14} />
                  <span>Abrir lámina de 13 días</span>
                </Link>
              </div>
            )}
            <p className="doc-source">Fuente: {detail.fuente}</p>
          </div>
        </div>
      )}
    </div>
  );
}
