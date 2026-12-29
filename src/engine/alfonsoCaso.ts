import {
  AHUIATETEO_INFO,
  AHUIATETEO_SIGNOS,
  CIHUATETEO_DESCENSO_SIGNOS,
  CIHUATETEO_INFO,
  CIHUATETEO_TRECENA_INFO,
  NOMBRES_RITUALES,
} from '../data/eventosRituales';
import { NUMERALES } from '../data/numerales';
import { getLineaReflexion } from '../data/reflexion';
import { RUMBOS, RUMBOS_ORDEN } from '../data/rumbos';
import { SIGNOS } from '../data/signos';
import { DAY_LORDS_ORDER, NIGHT_LORDS_ORDER, TETEO } from '../data/teteo';
import { TRECENAS } from '../data/trecenas';
import { VOLATILES } from '../data/volatiles';
import type {
  BirthTimeWindow,
  CivilDate,
  RitualEvent,
  RumboId,
  SignId,
  TonalliResult,
  YearBearerInfo,
} from './types';

// Ancla verificada de Alfonso Caso:
// 13 de agosto de 1521 (juliano) = 23 de agosto de 1521 (gregoriano) = 1 Coatl (índice 104)
const MS_PER_DAY = 86_400_000;
const ANCHOR_GREGORIAN_UTC = Date.UTC(1521, 7, 23);
const ANCHOR_INDEX = 104;

// Portadores del Año: 1521 = 3 Calli (índice 15 en el ciclo de 52 años)
const YEAR_BEARER_CYCLE: Array<{
  id: Extract<SignId, 'tochtli' | 'acatl' | 'tecpatl' | 'calli'>;
  nombre: string;
  espanol: string;
  rumboId: RumboId;
}> = [
  { id: 'tochtli', nombre: 'Tochtli', espanol: 'Conejo', rumboId: 'sur' },
  { id: 'acatl', nombre: 'Acatl', espanol: 'Caña', rumboId: 'este' },
  { id: 'tecpatl', nombre: 'Tecpatl', espanol: 'Pedernal', rumboId: 'norte' },
  { id: 'calli', nombre: 'Calli', espanol: 'Casa', rumboId: 'oeste' },
];
const YEAR_BEARER_ANCHOR_YEAR = 1521;
const YEAR_BEARER_ANCHOR_INDEX = 15; // 15 % 4 = 3 (calli), (15 % 13) + 1 = 3

const MONTH_NAMES_ES = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];

export const BIRTH_TIME_OPTIONS: Array<{
  value: BirthTimeWindow;
  label: string;
  rango: string;
  nota: string;
}> = [
  {
    value: 'madrugada',
    label: 'Madrugada',
    rango: '00:00 – 06:00 h',
    nota: 'Antes del alba (hualmomana); en la cuenta ritual corresponde al tonalli de la jornada anterior.',
  },
  {
    value: 'manana',
    label: 'Mañana',
    rango: '06:00 – 12:00 h',
    nota: 'Tramo ascendente del Sol, desde el alba hasta el cenit (nepantla tonatiuh).',
  },
  {
    value: 'tarde',
    label: 'Tarde',
    rango: '12:00 – 18:00 h',
    nota: 'Descenso solar vespertino; prevalecen el Señor del Día y su Volátil.',
  },
  {
    value: 'noche',
    label: 'Noche',
    rango: '18:00 – 24:00 h',
    nota: 'Tras el ocaso inicia la regencia del Señor de la Noche (Yohualtecuhtli) dentro del mismo tonalli.',
  },
  {
    value: 'desconocida',
    label: 'No sé mi hora exacta',
    rango: 'Fecha civil',
    nota: 'Se usa la fecha civil indicada. Si naciste antes del amanecer (~06:00 h), corresponde el tonalli previo.',
  },
];

function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

export function isJulianDate(date: CivilDate): boolean {
  if (date.year < 1582) return true;
  if (date.year > 1582) return false;
  if (date.month < 10) return true;
  if (date.month > 10) return false;
  return date.day <= 4;
}

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function getDaysInMonth(year: number, month: number): number {
  if (month === 2) return isLeapYear(year) ? 29 : 28;
  if ([4, 6, 9, 11].includes(month)) return 30;
  return 31;
}

export function isValidCivilDate(date: CivilDate): boolean {
  if (!Number.isInteger(date.year) || !Number.isInteger(date.month) || !Number.isInteger(date.day)) {
    return false;
  }
  if (date.year < 1 || date.year > 9999) return false;
  if (date.month < 1 || date.month > 12) return false;
  return date.day >= 1 && date.day <= getDaysInMonth(date.year, date.month);
}

export function parseCivilDate(iso: string): CivilDate | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!match) return null;
  const date: CivilDate = {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3]),
  };
  return isValidCivilDate(date) ? date : null;
}

export function formatCivilDate(date: CivilDate): string {
  const y = String(date.year).padStart(4, '0');
  const m = String(date.month).padStart(2, '0');
  const d = String(date.day).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatCivilDateLongEs(date: CivilDate): string {
  const monthName = MONTH_NAMES_ES[date.month - 1] ?? '';
  return `${date.day} de ${monthName} de ${date.year}`;
}

export function getTodayCivilDate(): CivilDate {
  const now = new Date();
  return {
    year: now.getFullYear(),
    month: now.getMonth() + 1,
    day: now.getDate(),
  };
}

export function shiftCivilDate(date: CivilDate, deltaDays: number): CivilDate {
  const utc = Date.UTC(date.year, date.month - 1, date.day) + deltaDays * MS_PER_DAY;
  const next = new Date(utc);
  return {
    year: next.getUTCFullYear(),
    month: next.getUTCMonth() + 1,
    day: next.getUTCDate(),
  };
}

export function getMonthNameEs(month: number): string {
  return MONTH_NAMES_ES[month - 1] ?? '';
}

function getEffectiveGregorianUTC(date: CivilDate): { utc: number; julian: boolean } {
  const julian = isJulianDate(date);
  const raw = Date.UTC(date.year, date.month - 1, date.day);
  return {
    utc: julian ? raw + 10 * MS_PER_DAY : raw,
    julian,
  };
}

export function calculateYearBearer(date: CivilDate): YearBearerInfo {
  const julian = isJulianDate(date);
  const transitionMonth = 2;
  const transitionDay = julian ? 2 : 12; // Feb 2 juliano (Sahagún) ≈ Feb 12 gregoriano
  const beforeTransition =
    date.month < transitionMonth ||
    (date.month === transitionMonth && date.day < transitionDay);

  const effectiveYear = beforeTransition ? date.year - 1 : date.year;
  const cycleIndex = mod(
    YEAR_BEARER_ANCHOR_INDEX + (effectiveYear - YEAR_BEARER_ANCHOR_YEAR),
    52,
  );
  const numeral = (cycleIndex % 13) + 1;
  const bearer = YEAR_BEARER_CYCLE[cycleIndex % 4];
  const numeralObj = NUMERALES[numeral - 1];

  return {
    numeral,
    numeralNahuatl: numeralObj.nahuatl,
    signoId: bearer.id,
    signoNombre: bearer.nombre,
    signoEspanol: bearer.espanol,
    rumboId: bearer.rumboId,
    etiqueta: `${numeral} ${bearer.nombre}`,
    anioCivilInicio: effectiveYear,
    notaCorrelacion:
      'Referencia del xiuhpohualli anclada en 1521 = 3 Calli (inicio de año en torno al 12 de febrero gregoriano / 2 de febrero juliano según Sahagún). En la academia persiste el debate entre el año vago sin ajuste (Alfonso Caso, 1967) y el alineamiento estacional (Broda, Tena).',
  };
}

export function buildRitualEvents(
  indiceGlobal: number,
  signoId: SignId,
  numeralValor: number,
  esOesteCihuateteo: boolean,
): RitualEvent[] {
  const events: RitualEvent[] = [];

  if (numeralValor === 1 && CIHUATETEO_DESCENSO_SIGNOS.includes(signoId)) {
    events.push({
      tipo: 'cihuateteo-descenso',
      titulo: CIHUATETEO_INFO.titulo,
      subtitulo: CIHUATETEO_INFO.subtitulo,
      resumen: CIHUATETEO_INFO.resumen,
      narrativa: CIHUATETEO_INFO.narrativa,
      imagen: CIHUATETEO_INFO.imagen,
      fuente: CIHUATETEO_INFO.fuente,
    });
  } else if (esOesteCihuateteo && numeralValor > 1) {
    events.push({
      tipo: 'cihuateteo-trecena',
      titulo: CIHUATETEO_TRECENA_INFO.titulo,
      subtitulo: `Día ${numeralValor} de una trecena de Cihuatlampa`,
      resumen: CIHUATETEO_TRECENA_INFO.resumen,
      narrativa: CIHUATETEO_TRECENA_INFO.narrativa,
      imagen: CIHUATETEO_TRECENA_INFO.imagen,
      fuente: CIHUATETEO_TRECENA_INFO.fuente,
    });
  }

  if (numeralValor === 5 && AHUIATETEO_SIGNOS.includes(signoId)) {
    events.push({
      tipo: 'ahuiateteo',
      titulo: AHUIATETEO_INFO.titulo,
      subtitulo: AHUIATETEO_INFO.subtitulo,
      resumen: AHUIATETEO_INFO.resumen,
      narrativa: AHUIATETEO_INFO.narrativa,
      imagen: AHUIATETEO_INFO.imagen,
      fuente: AHUIATETEO_INFO.fuente,
    });
  }

  const ritual = NOMBRES_RITUALES.find(
    (entry) => entry.numeral === numeralValor && entry.signoId === signoId,
  );
  if (ritual) {
    const deityImg = ritual.deidadId ? TETEO[ritual.deidadId]?.imagen : undefined;
    const tituloRitual =
      ritual.nombreCalendario.toLowerCase() === ritual.deidad.toLowerCase()
        ? ritual.nombreCalendario
        : `${ritual.nombreCalendario} · ${ritual.deidad}`;
    events.push({
      tipo: 'nombre-ritual',
      titulo: tituloRitual,
      subtitulo: ritual.elementoNahuallatolli,
      resumen: ritual.resumen,
      narrativa: ritual.narrativa,
      imagen: deityImg,
      fuente: ritual.fuente,
    });
  }

  // Asegurar orden consistente sin warnings de variable no usada
  void indiceGlobal;
  return events;
}

export function calculateTonalli(
  date: CivilDate,
  timeWindow: BirthTimeWindow = 'desconocida',
): TonalliResult {
  const ajusteHorarioAplicado = timeWindow === 'madrugada';
  const fechaEfectiva = ajusteHorarioAplicado ? shiftCivilDate(date, -1) : { ...date };
  const optionMeta =
    BIRTH_TIME_OPTIONS.find((opt) => opt.value === timeWindow) ?? BIRTH_TIME_OPTIONS[4];

  const { utc: targetUTC, julian } = getEffectiveGregorianUTC(fechaEfectiva);
  const diasDesdeAncla = Math.round((targetUTC - ANCHOR_GREGORIAN_UTC) / MS_PER_DAY);
  const indiceGlobal = mod(diasDesdeAncla + ANCHOR_INDEX, 260);

  const signoIndex = indiceGlobal % 20;
  const numeralValor = (indiceGlobal % 13) + 1;
  const trecenaIndex = Math.floor(indiceGlobal / 13);

  const signo = SIGNOS[signoIndex];
  const numeral = NUMERALES[numeralValor - 1];
  const trecena = TRECENAS[trecenaIndex];
  const patronSigno = TETEO[signo.patronSignoId];
  const patronosTrecena = trecena.patronIds.map((id) => TETEO[id]);

  const senorDia = TETEO[DAY_LORDS_ORDER[numeralValor - 1]];
  const volatil = VOLATILES[numeralValor - 1];

  // Códice Borbónico: fijos al tonalpohualli de 260 días; en 13 Xochitl (259),
  // Tepeyóllotl (#8) y Tláloc (#9) comparten la noche de cierre.
  const nocheCompartidaCierre = indiceGlobal === 259;
  const nightIndex = nocheCompartidaCierre ? 7 : indiceGlobal % 9;
  const senorNoche = TETEO[NIGHT_LORDS_ORDER[nightIndex]];
  const senorNocheSecundario = nocheCompartidaCierre ? TETEO[NIGHT_LORDS_ORDER[8]] : null;

  const rumboSigno = RUMBOS[RUMBOS_ORDEN[signoIndex % 4]];
  const rumboTrecena = RUMBOS[RUMBOS_ORDEN[trecenaIndex % 4]];
  const portadorAnio = calculateYearBearer(fechaEfectiva);

  const eventosRituales = buildRitualEvents(
    indiceGlobal,
    signo.id,
    numeral.valor,
    trecena.esOesteCihuateteo,
  );

  const lineaReflexion = getLineaReflexion({
    signo,
    numeral,
    rumboSigno,
    senorNoche,
    eventosRituales,
  });

  return {
    fechaCivil: { ...date },
    fechaEfectiva,
    fechaCivilISO: formatCivilDate(date),
    fechaEfectivaISO: formatCivilDate(fechaEfectiva),
    horario: timeWindow,
    ajusteHorarioAplicado,
    notaHorario: optionMeta.nota,
    indiceGlobal,
    diasDesdeAncla,
    esFechaJuliana: julian,
    signo,
    patronSigno,
    numeral,
    trecena,
    trecenaIndex,
    diaEnTrecena: numeralValor,
    patronosTrecena,
    senorDia,
    volatil,
    senorNoche,
    senorNocheSecundario,
    nocheCompartidaCierre,
    rumboSigno,
    rumboTrecena,
    portadorAnio,
    eventosRituales,
    lineaReflexion,
  };
}

export function getTrecenaDays(
  date: CivilDate,
  timeWindow: BirthTimeWindow = 'desconocida',
): TonalliResult[] {
  const current = calculateTonalli(date, timeWindow);
  const startOffset = -(current.diaEnTrecena - 1);
  const days: TonalliResult[] = [];
  for (let i = 0; i < 13; i++) {
    days.push(calculateTonalli(shiftCivilDate(current.fechaEfectiva, startOffset + i), 'manana'));
  }
  return days;
}

/**
 * Devuelve los 13 días de una trecena específica (0..19), tomando su ocurrencia
 * más próxima a la fecha de referencia (por defecto, la fecha actual).
 */
export function getTrecenaByIndex(
  trecenaIndex: number,
  referenceDate: CivilDate = getTodayCivilDate(),
): TonalliResult[] {
  const clamped = mod(trecenaIndex, 20);
  const ref = calculateTonalli(referenceDate, 'manana');
  const targetStartGlobal = clamped * 13;
  const delta = mod(targetStartGlobal - ref.indiceGlobal, 260);
  const adjustedDelta = delta > 130 ? delta - 260 : delta;
  const startDate = shiftCivilDate(referenceDate, adjustedDelta);

  const days: TonalliResult[] = [];
  for (let i = 0; i < 13; i++) {
    days.push(calculateTonalli(shiftCivilDate(startDate, i), 'manana'));
  }
  return days;
}
