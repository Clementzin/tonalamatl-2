import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { ShareCardModal } from '../components/ShareCardModal';
import { TonalliReadingView } from '../components/TonalliReadingView';
import {
  calculateTonalli,
  formatCivilDate,
  getTodayCivilDate,
  parseCivilDate,
  shiftCivilDate,
} from '../engine/alfonsoCaso';
import type { BirthTimeWindow, CivilDate, RumboId } from '../engine/types';
import { isTonalliSaved, removeSavedTonalli, saveTonalli } from '../utils/storage';

const VALID_WINDOWS: BirthTimeWindow[] = [
  'madrugada',
  'manana',
  'tarde',
  'noche',
  'desconocida',
];

interface HoyPageProps {
  onRumboChange: (rumbo: RumboId) => void;
}

export function HoyPage({ onRumboChange }: HoyPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [shareOpen, setShareOpen] = useState(false);
  const [saveTick, setSaveTick] = useState(0);

  const today = useMemo(() => getTodayCivilDate(), []);
  const paramFecha = searchParams.get('fecha');
  const paramHorario = searchParams.get('horario') as BirthTimeWindow | null;
  const paramNombre = searchParams.get('nombre') ?? '';

  const parsedParamDate = paramFecha ? parseCivilDate(paramFecha) : null;
  const activeDate: CivilDate = parsedParamDate ?? today;
  const activeHorario: BirthTimeWindow =
    paramHorario && VALID_WINDOWS.includes(paramHorario) ? paramHorario : 'manana';
  const isSharedOrCustom = Boolean(parsedParamDate);
  const isToday = formatCivilDate(activeDate) === formatCivilDate(today);

  const result = useMemo(() => {
    const r = calculateTonalli(activeDate, activeHorario);
    return r;
  }, [activeDate.year, activeDate.month, activeDate.day, activeHorario]);

  useEffect(() => {
    onRumboChange(result.rumboSigno.id);
  }, [result.rumboSigno.id, onRumboChange]);

  const saved = useMemo(() => {
    void saveTick;
    return isTonalliSaved(result.fechaCivilISO, result.horario, paramNombre);
  }, [result.fechaCivilISO, result.horario, paramNombre, saveTick]);

  const goToDate = (d: CivilDate) => {
    const next = new URLSearchParams();
    if (formatCivilDate(d) !== formatCivilDate(today)) {
      next.set('fecha', formatCivilDate(d));
    }
    setSearchParams(next);
  };

  const handleToggleSave = () => {
    const cleanName = paramNombre.trim();
    const id = `${result.fechaCivilISO}|${result.horario}|${(cleanName || `${result.numeral.valor} ${result.signo.nombre}`).toLowerCase()}`;
    if (saved) {
      removeSavedTonalli(id);
    } else {
      saveTonalli({
        nombre: cleanName || `${result.numeral.valor} ${result.signo.nombre}`,
        fechaISO: result.fechaCivilISO,
        horario: result.horario,
      });
    }
    setSaveTick((t) => t + 1);
  };

  return (
    <div>
      {isSharedOrCustom && paramNombre.trim() !== '' && (
        <div className="shared-banner">
          <span>
            Estás viendo el tonalli compartido de <strong>{paramNombre.trim()}</strong>.
          </span>
          <button type="button" className="btn btn-sm" onClick={() => setSearchParams({})}>
            <ArrowLeft size={14} />
            <span>Volver al día de hoy</span>
          </button>
        </div>
      )}

      <div className="date-toolbar">
        <div className="date-nav-group">
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => goToDate(shiftCivilDate(activeDate, -1))}
            aria-label="Día anterior"
          >
            <ChevronLeft size={15} />
            <span>Anterior</span>
          </button>
          {!isToday && (
            <button
              type="button"
              className="btn btn-sm btn-ghost"
              onClick={() => setSearchParams({})}
            >
              Hoy
            </button>
          )}
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => goToDate(shiftCivilDate(activeDate, 1))}
            aria-label="Día siguiente"
          >
            <span>Siguiente</span>
            <ChevronRight size={15} />
          </button>
        </div>

        <label className="date-nav-group" style={{ fontSize: '0.78rem', fontFamily: 'var(--font-ui)', color: 'var(--ink-secondary)' }}>
          <span>Ir a fecha:</span>
          <input
            type="date"
            className="date-input"
            value={formatCivilDate(activeDate)}
            onChange={(e) => {
              const parsed = parseCivilDate(e.target.value);
              if (parsed) goToDate(parsed);
            }}
          />
        </label>
      </div>

      <TonalliReadingView
        result={result}
        personName={paramNombre}
        showBirthNote={Boolean(paramHorario)}
        saved={saved}
        onToggleSave={handleToggleSave}
        onOpenShare={() => setShareOpen(true)}
      />

      {shareOpen && (
        <ShareCardModal
          result={result}
          initialName={paramNombre}
          onClose={() => setShareOpen(false)}
        />
      )}
    </div>
  );
}
