import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  calculateTonalli,
  calculateYearBearer,
  getTrecenaByIndex,
  getTrecenaDays,
  parseCivilDate,
  shiftCivilDate,
} from '../alfonsoCaso';
import { NOMBRES_RITUALES } from '../../data/eventosRituales';
import { SIGNOS } from '../../data/signos';
import { TETEO } from '../../data/teteo';
import { TRECENAS } from '../../data/trecenas';
import { VOLATILES } from '../../data/volatiles';

describe('Motor de Alfonso Caso — Tonalamatl 2.0', () => {
  it('reproduce el ancla histórica del 13 de agosto de 1521 (juliano) = 1 Coatl, año 3 Calli', () => {
    const r = calculateTonalli({ year: 1521, month: 8, day: 13 }, 'manana');
    expect(r.esFechaJuliana).toBe(true);
    expect(r.indiceGlobal).toBe(104);
    expect(r.numeral.valor).toBe(1);
    expect(r.signo.id).toBe('coatl');
    expect(r.trecena.id).toBe('1-coatl');
    expect(r.portadorAnio.etiqueta).toBe('3 Calli');
  });

  it('reproduce el punto de control del 22 de febrero de 2026 = 5 Ozomahtli (trecena 1 Mazatl, año 1 Tochtli)', () => {
    const r = calculateTonalli({ year: 2026, month: 2, day: 22 }, 'manana');
    expect(r.esFechaJuliana).toBe(false);
    expect(r.indiceGlobal).toBe(30);
    expect(r.numeral.valor).toBe(5);
    expect(r.signo.id).toBe('ozomahtli');
    expect(r.trecena.id).toBe('1-mazatl');
    expect(r.rumboSigno.id).toBe('oeste');
    expect(r.rumboTrecena.id).toBe('oeste');
    expect(r.portadorAnio.etiqueta).toBe('1 Tochtli');
    expect(r.eventosRituales.some((e) => e.tipo === 'cihuateteo-trecena')).toBe(true);
    expect(r.eventosRituales.some((e) => e.tipo === 'cihuateteo-descenso')).toBe(false);
  });

  it('reproduce el 23 de enero de 2026 = 1 Cipactli, Xiuhtecuhtli nocturno, año 13 Calli', () => {
    const r = calculateTonalli({ year: 2026, month: 1, day: 23 }, 'manana');
    expect(r.indiceGlobal).toBe(0);
    expect(r.numeral.valor).toBe(1);
    expect(r.signo.id).toBe('cipactli');
    expect(r.senorNoche.id).toBe('xiuhtecuhtli');
    expect(r.senorDia.id).toBe('xiuhtecuhtli');
    expect(r.volatil.id).toBe('xiuhuitzilin');
    expect(r.portadorAnio.etiqueta).toBe('13 Calli');
    expect(r.eventosRituales.some((e) => e.tipo === 'nombre-ritual')).toBe(true);
  });

  it('mantiene continuidad exacta durante años bisiestos (2024-02-28 -> 2024-02-29 -> 2024-03-01)', () => {
    const d1 = calculateTonalli({ year: 2024, month: 2, day: 28 }, 'manana');
    const d2 = calculateTonalli({ year: 2024, month: 2, day: 29 }, 'manana');
    const d3 = calculateTonalli({ year: 2024, month: 3, day: 1 }, 'manana');
    expect((d2.indiceGlobal - d1.indiceGlobal + 260) % 260).toBe(1);
    expect((d3.indiceGlobal - d2.indiceGlobal + 260) % 260).toBe(1);
  });

  it('aplica el cambio de día al amanecer (hualmomana) cuando la hora es madrugada', () => {
    const date = { year: 2026, month: 2, day: 22 };
    const manana = calculateTonalli(date, 'manana');
    const madrugada = calculateTonalli(date, 'madrugada');
    const desconocida = calculateTonalli(date, 'desconocida');

    expect(manana.ajusteHorarioAplicado).toBe(false);
    expect(desconocida.ajusteHorarioAplicado).toBe(false);
    expect(madrugada.ajusteHorarioAplicado).toBe(true);
    expect(madrugada.fechaEfectivaISO).toBe('2026-02-21');
    expect((manana.indiceGlobal - madrugada.indiceGlobal + 260) % 260).toBe(1);
  });

  it('realiza la transición del Portador del Año en torno al 12 de febrero (gregoriano)', () => {
    expect(calculateYearBearer({ year: 2026, month: 2, day: 11 }).etiqueta).toBe('13 Calli');
    expect(calculateYearBearer({ year: 2026, month: 2, day: 12 }).etiqueta).toBe('1 Tochtli');
    expect(calculateYearBearer({ year: 2027, month: 2, day: 12 }).etiqueta).toBe('2 Acatl');
  });

  it('recorre los 260 días íntegros verificando signos, numerales, trecenas, noche compartida y eventos rituales', () => {
    const start = { year: 2026, month: 1, day: 23 }; // 1 Cipactli (indice 0)
    const signCounts = new Map<string, number>();
    const numCounts = new Map<number, number>();
    const trecenaCounts = new Map<string, number>();
    let cihuateteoDescensos = 0;
    let ahuiateteoDias = 0;
    const ritualesVistos = new Set<string>();

    for (let i = 0; i < 260; i++) {
      const r = calculateTonalli(shiftCivilDate(start, i), 'manana');
      expect(r.indiceGlobal).toBe(i);
      signCounts.set(r.signo.id, (signCounts.get(r.signo.id) ?? 0) + 1);
      numCounts.set(r.numeral.valor, (numCounts.get(r.numeral.valor) ?? 0) + 1);
      trecenaCounts.set(r.trecena.id, (trecenaCounts.get(r.trecena.id) ?? 0) + 1);

      if (i === 0) {
        expect(r.signo.id).toBe('cipactli');
        expect(r.senorNoche.id).toBe('xiuhtecuhtli');
        expect(r.nocheCompartidaCierre).toBe(false);
      }

      if (i === 259) {
        expect(r.numeral.valor).toBe(13);
        expect(r.signo.id).toBe('xochitl');
        expect(r.nocheCompartidaCierre).toBe(true);
        expect(r.senorNoche.id).toBe('tepeyollotl');
        expect(r.senorNocheSecundario?.id).toBe('tlaloc');
      } else {
        expect(r.nocheCompartidaCierre).toBe(false);
        expect(r.senorNocheSecundario).toBeNull();
      }

      if (r.eventosRituales.some((e) => e.tipo === 'cihuateteo-descenso')) cihuateteoDescensos++;
      if (r.eventosRituales.some((e) => e.tipo === 'ahuiateteo')) ahuiateteoDias++;
      const rn = r.eventosRituales.find((e) => e.tipo === 'nombre-ritual');
      if (rn) ritualesVistos.add(`${r.numeral.valor}-${r.signo.id}`);
    }

    expect(signCounts.size).toBe(20);
    for (const c of signCounts.values()) expect(c).toBe(13);
    expect(numCounts.size).toBe(13);
    for (const c of numCounts.values()) expect(c).toBe(20);
    expect(trecenaCounts.size).toBe(20);
    for (const c of trecenaCounts.values()) expect(c).toBe(13);
    expect(cihuateteoDescensos).toBe(5);
    expect(ahuiateteoDias).toBe(5);
    expect(ritualesVistos.size).toBe(NOMBRES_RITUALES.length);
  });

  it('genera correctamente la lámina de 13 días de cualquier trecena y parsea fechas ISO', () => {
    expect(parseCivilDate('2026-02-29')).toBeNull();
    expect(parseCivilDate('2024-02-29')).toEqual({ year: 2024, month: 2, day: 29 });

    const days = getTrecenaDays({ year: 2026, month: 2, day: 22 }, 'manana');
    expect(days).toHaveLength(13);
    expect(days[0].numeral.valor).toBe(1);
    expect(days[0].signo.id).toBe('mazatl');
    expect(days[0].eventosRituales.some((e) => e.tipo === 'cihuateteo-descenso')).toBe(true);
    expect(days[12].numeral.valor).toBe(13);

    const byIdx = getTrecenaByIndex(19, { year: 2026, month: 2, day: 22 });
    expect(byIdx).toHaveLength(13);
    expect(byIdx[0].trecena.id).toBe('1-tochtli');
    expect(byIdx[12].indiceGlobal).toBe(259);
  });

  it('verifica la integridad de los catálogos y de los 66 archivos WebP locales en public/art/', () => {
    const publicDir = path.resolve(process.cwd(), 'public');
    expect(SIGNOS).toHaveLength(20);
    expect(VOLATILES).toHaveLength(13);
    expect(TRECENAS).toHaveLength(20);
    expect(Object.keys(TETEO)).toHaveLength(33);

    const imagePaths = new Set<string>([
      ...SIGNOS.map((s) => s.imagen),
      ...VOLATILES.map((v) => v.imagen),
      ...Object.values(TETEO).map((d) => d.imagen),
    ]);
    expect(imagePaths.size).toBe(66);

    for (const rel of imagePaths) {
      const fullPath = path.join(publicDir, rel.replace(/^\//, ''));
      expect(fs.existsSync(fullPath), `Falta la imagen ${fullPath}`).toBe(true);
    }
  });
});
