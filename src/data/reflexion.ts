import type {
  DeityEntry,
  NumeralEntry,
  RitualEvent,
  RumboEntry,
  SignEntry,
} from '../engine/types';

interface ReflexionInput {
  signo: SignEntry;
  numeral: NumeralEntry;
  rumboSigno: RumboEntry;
  senorNoche: DeityEntry;
  eventosRituales: RitualEvent[];
}

/**
 * Una sola línea editorial que invita a reflexionar sobre el temperamento
 * documental del día, sin recurrir a tono de horóscopo ni predicción personal.
 */
export function getLineaReflexion({
  signo,
  numeral,
  rumboSigno,
  senorNoche,
  eventosRituales,
}: ReflexionInput): string {
  const descenso = eventosRituales.find((e) => e.tipo === 'cihuateteo-descenso');
  if (descenso) {
    return `En ${numeral.valor} ${signo.nombre}, el ocaso de Cihuatlampa recuerda la quietud, el resguardo del hogar y el valor de lo vulnerable.`;
  }

  const ahuiateteo = eventosRituales.find((e) => e.tipo === 'ahuiateteo');
  if (ahuiateteo) {
    return `En ${numeral.valor} ${signo.nombre}, el cinco del Sur invita a contemplar dónde el gusto vital pide mesura antes de volverse exceso.`;
  }

  const nombreRitual = eventosRituales.find((e) => e.tipo === 'nombre-ritual');
  if (nombreRitual) {
    return `La memoria de ${nombreRitual.titulo} en ${numeral.valor} ${signo.nombre} invita a mirar la jornada bajo el signo de «${nombreRitual.subtitulo}».`;
  }

  const matizPorNumeral =
    numeral.calificacion === 'fasto'
      ? 'sostiene un temperamento propicio y de equilibrio'
      : numeral.calificacion === 'nefasto'
        ? 'sugiere templanza, cuidado y reflexión pausada'
        : 'deja el pulso abierto a la intención con que se transite';

  return `Bajo el rumbo ${rumboSigno.nombre} (${rumboSigno.direccion.split(' · ')[0]}), la unión de ${numeral.nahuatl} ${signo.nombre} con la noche de ${senorNoche.nombre} ${matizPorNumeral}.`;
}
