import { useEffect, useMemo, useState } from 'react';
import { Clock } from 'lucide-react';
import { ShareCardModal } from '../components/ShareCardModal';
import { TonalliReadingView } from '../components/TonalliReadingView';
import {
  BIRTH_TIME_OPTIONS,
  calculateTonalli,
  getDaysInMonth,
  getMonthNameEs,
} from '../engine/alfonsoCaso';
import type { BirthTimeWindow, CivilDate, RumboId } from '../engine/types';
import { isTonalliSaved, removeSavedTonalli, saveTonalli } from '../utils/storage';

interface MiTonalliPageProps {
  onRumboChange: (rumbo: RumboId) => void;
}

const YEARS = Array.from({ length: 131 }, (_, i) => 2030 - i); // 2030..1900

export function MiTonalliPage({ onRumboChange }: MiTonalliPageProps) {
  const [nombre, setNombre] = useState('');
  const [day, setDay] = useState(15);
  const [month, setMonth] = useState(6);
  const [year, setYear] = useState(1992);
  const [horario, setHorario] = useState<BirthTimeWindow>('manana');
  const [shareOpen, setShareOpen] = useState(false);
  const [saveTick, setSaveTick] = useState(0);

  const maxDay = getDaysInMonth(year, month);
  const safeDay = Math.min(day, maxDay);

  const date: CivilDate = useMemo(
    () => ({ year, month, day: safeDay }),
    [year, month, safeDay],
  );

  const result = useMemo(() => calculateTonalli(date, horario), [date, horario]);

  useEffect(() => {
    onRumboChange(result.rumboSigno.id);
  }, [result.rumboSigno.id, onRumboChange]);

  const saved = useMemo(() => {
    void saveTick;
    return isTonalliSaved(result.fechaCivilISO, result.horario, nombre);
  }, [result.fechaCivilISO, result.horario, nombre, saveTick]);

  const handleToggleSave = () => {
    const cleanName = nombre.trim() || `${result.numeral.valor} ${result.signo.nombre}`;
    const id = `${result.fechaCivilISO}|${result.horario}|${cleanName.toLowerCase()}`;
    if (saved) {
      removeSavedTonalli(id);
    } else {
      saveTonalli({
        nombre: cleanName,
        fechaISO: result.fechaCivilISO,
        horario: result.horario,
      });
    }
    setSaveTick((t) => t + 1);
  };

  return (
    <div>
      <header className="page-header">
        <p className="eyebrow">Calculadora de nacimiento</p>
        <h1 className="page-title">Calcula tu tonalli</h1>
        <p className="page-lead">
          En la tradición nahua el día ritual no cambiaba a medianoche sino al amanecer
          (<em>hualmomana</em>, ~06:00 h). Indicar tu horario aproximado permite afinar el tonalli
          con rigor documental.
        </p>
      </header>

      <section className="calc-panel" aria-label="Formulario de fecha y hora de nacimiento">
        <div className="calc-grid">
          <div>
            <label htmlFor="calc-name" className="field-label">
              Nombre (opcional, para tu tarjeta)
            </label>
            <input
              id="calc-name"
              type="text"
              className="text-input"
              placeholder="Ej. Valeria, Mateo…"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </div>

          <div>
            <span className="field-label">Fecha de nacimiento</span>
            <div className="dob-selects">
              <select
                aria-label="Día de nacimiento"
                className="select-input"
                value={safeDay}
                onChange={(e) => setDay(Number(e.target.value))}
              >
                {Array.from({ length: maxDay }, (_, i) => i + 1).map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>

              <select
                aria-label="Mes de nacimiento"
                className="select-input"
                value={month}
                onChange={(e) => setMonth(Number(e.target.value))}
              >
                {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                  <option key={m} value={m}>
                    {getMonthNameEs(m)}
                  </option>
                ))}
              </select>

              <select
                aria-label="Año de nacimiento"
                className="select-input"
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
              >
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div>
          <span className="field-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Clock size={13} />
            <span>Horario aproximado de nacimiento</span>
          </span>
          <div className="time-windows-grid" role="radiogroup" aria-label="Horario aproximado de nacimiento">
            {BIRTH_TIME_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                role="radio"
                aria-checked={horario === opt.value}
                className={`time-option${horario === opt.value ? ' selected' : ''}`}
                onClick={() => setHorario(opt.value)}
              >
                <span className="time-option-title">{opt.label}</span>
                <span className="time-option-range">{opt.rango}</span>
              </button>
            ))}
          </div>
          <p className="calc-help">
            Si naciste de madrugada (00:00–06:00 h), la app asigna el tonalli del día anterior
            conforme al inicio solar del <em>cemilhuitl</em>.
          </p>
        </div>
      </section>

      <TonalliReadingView
        result={result}
        personName={nombre}
        showBirthNote
        saved={saved}
        onToggleSave={handleToggleSave}
        onOpenShare={() => setShareOpen(true)}
      />

      {shareOpen && (
        <ShareCardModal
          result={result}
          initialName={nombre}
          onClose={() => setShareOpen(false)}
        />
      )}
    </div>
  );
}
