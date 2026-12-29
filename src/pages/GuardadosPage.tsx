import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, ExternalLink, Share2, Trash2 } from 'lucide-react';
import { ShareCardModal } from '../components/ShareCardModal';
import { ChalchihuiteNumeral } from '../components/codex/ChalchihuiteNumeral';
import {
  BIRTH_TIME_OPTIONS,
  calculateTonalli,
  formatCivilDateLongEs,
  parseCivilDate,
} from '../engine/alfonsoCaso';
import type { SavedTonalli, TonalliResult } from '../engine/types';
import { getSavedTonallis, removeSavedTonalli } from '../utils/storage';

export function GuardadosPage() {
  const [items, setItems] = useState<SavedTonalli[]>([]);
  const [shareTarget, setShareTarget] = useState<{
    result: TonalliResult;
    name: string;
  } | null>(null);

  useEffect(() => {
    setItems(getSavedTonallis());
  }, []);

  const handleDelete = (id: string) => {
    setItems(removeSavedTonalli(id));
  };

  return (
    <div>
      <header className="page-header">
        <p className="eyebrow">Colección local en este navegador</p>
        <h1 className="page-title">Tonallis guardados</h1>
        <p className="page-lead">
          Guarda tu propio tonalli y el de tus amigos sin crear cuentas ni enviar datos a ningún
          servidor.
        </p>
      </header>

      {items.length === 0 ? (
        <section className="empty-state">
          <h2>Todavía no hay tonallis guardados</h2>
          <p>
            Calcula tu fecha y horario de nacimiento (o el de tus amigos) y pulsa{' '}
            <strong>Guardar tonalli</strong> para tenerlos siempre a la mano.
          </p>
          <Link to="/mi-tonalli" className="btn btn-primary">
            <Compass size={16} />
            <span>Calcular mi tonalli</span>
          </Link>
        </section>
      ) : (
        <div className="saved-list">
          {items.map((item) => {
            const parsed = parseCivilDate(item.fechaISO);
            if (!parsed) return null;
            const res = calculateTonalli(parsed, item.horario);
            const timeLabel =
              BIRTH_TIME_OPTIONS.find((o) => o.value === item.horario)?.label ?? item.horario;

            return (
              <article
                key={item.id}
                className="saved-card"
                style={{ borderTop: `3px solid ${res.rumboSigno.colorCss}` }}
              >
                <div className="saved-card-top">
                  <div className="art-frame art-frame-thumb">
                    <img src={res.signo.imagen} alt={res.signo.nombre} loading="lazy" />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <h2
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.45rem',
                        margin: 0,
                        lineHeight: 1.1,
                      }}
                    >
                      {item.nombre}
                    </h2>
                    <p
                      style={{
                        fontFamily: 'var(--font-ui)',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        color: res.rumboSigno.colorCss,
                        margin: '0.2rem 0',
                      }}
                    >
                      {res.numeral.nahuatl} {res.signo.nombre} ({res.numeral.valor}{' '}
                      {res.signo.espanol.split(' / ')[0]})
                    </p>
                    <ChalchihuiteNumeral
                      value={res.numeral.valor}
                      nahuatl={res.numeral.nahuatl}
                      rumboId={res.rumboSigno.id}
                      compact
                      showLabel={false}
                    />
                  </div>
                </div>

                <p
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-ui)',
                    fontSize: '0.76rem',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  {formatCivilDateLongEs(res.fechaCivil)} · {timeLabel} · Trecena{' '}
                  {res.trecena.nombre}
                </p>

                <div className="saved-card-actions">
                  <Link
                    to={`/?fecha=${item.fechaISO}&horario=${item.horario}&nombre=${encodeURIComponent(item.nombre)}`}
                    className="btn btn-sm btn-primary"
                  >
                    <ExternalLink size={14} />
                    <span>Ver lectura</span>
                  </Link>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => setShareTarget({ result: res, name: item.nombre })}
                  >
                    <Share2 size={14} />
                    <span>Tarjeta</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-ghost"
                    onClick={() => handleDelete(item.id)}
                    aria-label={`Eliminar ${item.nombre}`}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {shareTarget && (
        <ShareCardModal
          result={shareTarget.result}
          initialName={shareTarget.name}
          onClose={() => setShareTarget(null)}
        />
      )}
    </div>
  );
}
