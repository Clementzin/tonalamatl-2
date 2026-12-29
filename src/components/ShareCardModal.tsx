import { useEffect, useState } from 'react';
import { Check, Copy, Download, Share2, X } from 'lucide-react';
import type { TonalliResult } from '../engine/types';
import {
  type ShareCardFormat,
  buildShareUrl,
  downloadShareCardPng,
  renderShareCardBlob,
} from '../utils/shareCardCanvas';

interface ShareCardModalProps {
  result: TonalliResult;
  initialName?: string;
  onClose: () => void;
}

export function ShareCardModal({
  result,
  initialName = '',
  onClose,
}: ShareCardModalProps) {
  const [format, setFormat] = useState<ShareCardFormat>('postal');
  const [personName, setPersonName] = useState(initialName);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [rendering, setRendering] = useState(true);
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    let objectUrl: string | null = null;
    setRendering(true);

    renderShareCardBlob(result, format, personName)
      .then((blob) => {
        if (!active) return;
        objectUrl = URL.createObjectURL(blob);
        setPreviewUrl(objectUrl);
        setRendering(false);
      })
      .catch(() => {
        if (!active) return;
        setRendering(false);
      });

    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [result, format, personName]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleDownload = async () => {
    setBusy(true);
    try {
      await downloadShareCardPng(result, format, personName);
    } finally {
      setBusy(false);
    }
  };

  const handleCopyLink = async () => {
    const url = buildShareUrl(result.fechaCivilISO, result.horario, personName);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt('Copia este enlace para compartir:', url);
    }
  };

  const handleNativeShare = async () => {
    setBusy(true);
    try {
      const shareUrl = buildShareUrl(result.fechaCivilISO, result.horario, personName);
      const blob = await renderShareCardBlob(result, format, personName);
      const file = new File(
        [blob],
        `tonalli-${result.numeral.valor}-${result.signo.id}.png`,
        { type: 'image/png' },
      );

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `Tonalli ${result.numeral.valor} ${result.signo.nombre}`,
          text: `${result.numeral.nahuatl} ${result.signo.nombre} — ${result.lineaReflexion}`,
          files: [file],
          url: shareUrl,
        });
      } else if (navigator.share) {
        await navigator.share({
          title: `Tonalli ${result.numeral.valor} ${result.signo.nombre}`,
          text: `${result.numeral.nahuatl} ${result.signo.nombre} — ${result.lineaReflexion}`,
          url: shareUrl,
        });
      } else {
        await handleCopyLink();
      }
    } catch {
      // Cancelación del diálogo nativo
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-head">
          <div>
            <p className="eyebrow" style={{ marginBottom: '0.15rem' }}>
              Compartir lámina
            </p>
            <h2 className="modal-title" id="share-modal-title">
              {result.numeral.nahuatl} {result.signo.nombre}
            </h2>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onClose} aria-label="Cerrar">
            <X size={18} />
          </button>
        </div>

        <div style={{ display: 'grid', gap: '0.7rem' }}>
          <div>
            <label htmlFor="share-person-name" className="field-label">
              Nombre en la tarjeta (opcional)
            </label>
            <input
              id="share-person-name"
              type="text"
              className="text-input"
              placeholder="Ej. Ana, Diego, o déjalo vacío"
              value={personName}
              onChange={(e) => setPersonName(e.target.value)}
            />
          </div>

          <div className="tabs-row" role="tablist" aria-label="Formato de tarjeta">
            <button
              type="button"
              role="tab"
              aria-selected={format === 'postal'}
              className={`tab-btn${format === 'postal' ? ' active' : ''}`}
              onClick={() => setFormat('postal')}
            >
              Postal (1080×1350 · WhatsApp)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={format === 'historia'}
              className={`tab-btn${format === 'historia' ? ' active' : ''}`}
              onClick={() => setFormat('historia')}
            >
              Historia (1080×1920)
            </button>
          </div>
        </div>

        <div className="share-preview-box">
          {rendering || !previewUrl ? (
            <p style={{ color: 'var(--ink-muted)', padding: '3rem 1rem', margin: 0 }}>
              Trazando lámina de códice…
            </p>
          ) : (
            <img
              src={previewUrl}
              alt={`Vista previa de tarjeta ${result.numeral.valor} ${result.signo.nombre}`}
              className="share-preview-img"
            />
          )}
        </div>

        <div className="share-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleDownload}
            disabled={busy || rendering}
          >
            <Download size={16} />
            <span>Descargar PNG</span>
          </button>
          <button
            type="button"
            className="btn"
            onClick={handleCopyLink}
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            <span>{copied ? 'Enlace copiado' : 'Copiar enlace'}</span>
          </button>
          {typeof navigator !== 'undefined' && typeof navigator.share === 'function' && (
            <button
              type="button"
              className="btn"
              onClick={handleNativeShare}
              disabled={busy || rendering}
            >
              <Share2 size={16} />
              <span>Compartir</span>
            </button>
          )}
        </div>
        {copied && (
          <p className="toast-inline">
            Enlace directo copiado: abrirá exactamente este tonalli y horario.
          </p>
        )}
      </div>
    </div>
  );
}
