import type { BirthTimeWindow, SavedTonalli } from '../engine/types';

const STORAGE_KEY = 'tonalamatl2_saved_v1';

export function getSavedTonallis(): SavedTonalli[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is SavedTonalli =>
        item &&
        typeof item.id === 'string' &&
        typeof item.nombre === 'string' &&
        typeof item.fechaISO === 'string' &&
        typeof item.horario === 'string' &&
        typeof item.createdAt === 'string',
    );
  } catch {
    return [];
  }
}

export function saveTonalli(input: {
  nombre: string;
  fechaISO: string;
  horario: BirthTimeWindow;
}): SavedTonalli {
  const existing = getSavedTonallis();
  const cleanName = input.nombre.trim() || 'Tonalli guardado';
  const id = `${input.fechaISO}|${input.horario}|${cleanName.toLowerCase()}`;

  const nextEntry: SavedTonalli = {
    id,
    nombre: cleanName,
    fechaISO: input.fechaISO,
    horario: input.horario,
    createdAt: new Date().toISOString(),
  };

  const filtered = existing.filter((item) => item.id !== id);
  const updated = [nextEntry, ...filtered];
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors gracefully
  }
  return nextEntry;
}

export function removeSavedTonalli(id: string): SavedTonalli[] {
  const updated = getSavedTonallis().filter((item) => item.id !== id);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors gracefully
  }
  return updated;
}

export function isTonalliSaved(
  fechaISO: string,
  horario: BirthTimeWindow,
  nombre?: string,
): boolean {
  const cleanName = (nombre ?? '').trim();
  return getSavedTonallis().some((item) => {
    if (cleanName) {
      return (
        item.fechaISO === fechaISO &&
        item.horario === horario &&
        item.nombre.toLowerCase() === cleanName.toLowerCase()
      );
    }
    return item.fechaISO === fechaISO && item.horario === horario;
  });
}
