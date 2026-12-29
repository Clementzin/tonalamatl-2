export interface CivilDate {
  year: number;
  month: number; // 1..12
  day: number; // 1..31
}

export type BirthTimeWindow =
  | 'madrugada'
  | 'manana'
  | 'tarde'
  | 'noche'
  | 'desconocida';

export type RumboId = 'este' | 'norte' | 'oeste' | 'sur';

export type SignId =
  | 'cipactli'
  | 'ehecatl'
  | 'calli'
  | 'cuetzpalin'
  | 'coatl'
  | 'miquiztli'
  | 'mazatl'
  | 'tochtli'
  | 'atl'
  | 'itzcuintli'
  | 'ozomahtli'
  | 'malinalli'
  | 'acatl'
  | 'ocelotl'
  | 'cuauhtli'
  | 'cozcacuauhtli'
  | 'ollin'
  | 'tecpatl'
  | 'quiahuitl'
  | 'xochitl';

export type TrecenaId = `1-${SignId}`;

export type VolatileId =
  | 'xiuhuitzilin'
  | 'quetzalhuitzilin'
  | 'cocotzin'
  | 'zolin'
  | 'cacalotl'
  | 'chicoatl'
  | 'papalotl'
  | 'tlotli'
  | 'chalchiuhtotolin'
  | 'tecolotl'
  | 'alotl'
  | 'quetzaltototl'
  | 'toznene';

export type DeityId =
  | 'xiuhtecuhtli'
  | 'tlaltecuhtli'
  | 'chalchiuhtlicue'
  | 'tonatiuh'
  | 'tlazolteotl'
  | 'mictlantecuhtli'
  | 'cinteotl'
  | 'tlaloc'
  | 'quetzalcoatl'
  | 'tezcatlipoca'
  | 'chalmecatecuhtli'
  | 'tlahuizcalpantecuhtli'
  | 'citlalicue'
  | 'itztli'
  | 'piltzintecuhtli'
  | 'tepeyollotl'
  | 'tonacatecuhtli'
  | 'huehuecoyotl'
  | 'tecciztecatl'
  | 'mayahuel'
  | 'xochipilli'
  | 'patecatl'
  | 'xipe-totec'
  | 'itzpapalotl'
  | 'xolotl'
  | 'chalchiuhtotolin-teotl'
  | 'chantico'
  | 'xochiquetzal'
  | 'itztlacoliuhqui'
  | 'huitzilopochtli'
  | 'chicomecoatl'
  | 'macuilxochitl'
  | 'cihuateteo';

export type NightAugury = 'buena' | 'mala' | 'indiferente';

export type NumeralCalificacion = 'fasto' | 'nefasto' | 'indiferente';

export interface RumboEntry {
  id: RumboId;
  nombre: string;
  nombresAlternos: string;
  direccion: string;
  pronunciacion: string;
  colorTradicional: string;
  colorCss: string;
  colorSoftCss: string;
  signoEmblema: string;
  resumen: string;
  narrativa: string;
  influenciaTrecenas: string;
  fuente: string;
}

export interface DeityEntry {
  id: DeityId;
  nombre: string;
  pronunciacion: string;
  epitetos: string;
  dominio: string;
  resumen: string;
  narrativa: string;
  imagen: string;
  fuente: string;
  rolDia?: {
    orden: number;
    resumen: string;
    narrativa: string;
  };
  rolNoche?: {
    orden: number;
    augurio: NightAugury;
    notaAugurio: string;
    resumen: string;
    narrativa: string;
  };
}

export interface SignEntry {
  id: SignId;
  orden: number; // 1..20
  nombre: string;
  espanol: string;
  pronunciacion: string;
  rumboId: RumboId;
  patronSignoId: DeityId;
  resumen: string;
  narrativa: string;
  imagen: string;
  fuente: string;
}

export interface NumeralEntry {
  valor: number; // 1..13
  nahuatl: string;
  pronunciacion: string;
  calificacion: NumeralCalificacion;
  titulo: string;
  resumen: string;
  narrativa: string;
  fuente: string;
}

export interface VolatileEntry {
  id: VolatileId;
  orden: number; // 1..13
  nombre: string;
  espanol: string;
  pronunciacion: string;
  deidadId: DeityId;
  resumen: string;
  narrativa: string;
  imagen: string;
  fuente: string;
}

export interface TrecenaEntry {
  id: TrecenaId;
  orden: number; // 1..20
  signoInicioId: SignId;
  nombre: string;
  espanol: string;
  titulo: string;
  rumboId: RumboId;
  patronIds: DeityId[];
  patronNota: string;
  esOesteCihuateteo: boolean;
  resumen: string;
  narrativa: string;
  fuente: string;
}

export interface RitualNameEntry {
  numeral: number;
  signoId: SignId;
  nombreCalendario: string;
  deidad: string;
  deidadId?: DeityId;
  elementoNahuallatolli: string;
  resumen: string;
  narrativa: string;
  fuente: string;
}

export type RitualEventKind =
  | 'nombre-ritual'
  | 'cihuateteo-descenso'
  | 'cihuateteo-trecena'
  | 'ahuiateteo';

export interface RitualEvent {
  tipo: RitualEventKind;
  titulo: string;
  subtitulo: string;
  resumen: string;
  narrativa: string;
  imagen?: string;
  fuente: string;
}

export interface YearBearerInfo {
  numeral: number; // 1..13
  numeralNahuatl: string;
  signoId: Extract<SignId, 'tochtli' | 'acatl' | 'tecpatl' | 'calli'>;
  signoNombre: string;
  signoEspanol: string;
  rumboId: RumboId;
  etiqueta: string;
  anioCivilInicio: number;
  notaCorrelacion: string;
}

export interface GlosarioEntry {
  termino: string;
  pronunciacion: string;
  categoria: string;
  definicion: string;
  fuente: string;
}

export interface TonalliResult {
  fechaCivil: CivilDate;
  fechaEfectiva: CivilDate;
  fechaCivilISO: string;
  fechaEfectivaISO: string;
  horario: BirthTimeWindow;
  ajusteHorarioAplicado: boolean;
  notaHorario: string;
  indiceGlobal: number; // 0..259
  diasDesdeAncla: number;
  esFechaJuliana: boolean;
  signo: SignEntry;
  patronSigno: DeityEntry;
  numeral: NumeralEntry;
  trecena: TrecenaEntry;
  trecenaIndex: number; // 0..19
  diaEnTrecena: number; // 1..13
  patronosTrecena: DeityEntry[];
  senorDia: DeityEntry;
  volatil: VolatileEntry;
  senorNoche: DeityEntry;
  senorNocheSecundario: DeityEntry | null;
  nocheCompartidaCierre: boolean;
  rumboSigno: RumboEntry;
  rumboTrecena: RumboEntry;
  portadorAnio: YearBearerInfo;
  eventosRituales: RitualEvent[];
  lineaReflexion: string;
}

export interface SavedTonalli {
  id: string;
  nombre: string;
  fechaISO: string;
  horario: BirthTimeWindow;
  createdAt: string;
}
