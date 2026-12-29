import { formatCivilDateLongEs } from '../engine/alfonsoCaso';
import type { BirthTimeWindow, RumboId, TonalliResult } from '../engine/types';

export type ShareCardFormat = 'postal' | 'historia';

const RUMBO_BEAD_PALETTES: Record<RumboId, [string, string, string]> = {
  este: ['#9E2A2B', '#C8963E', '#2B7A78'],
  norte: ['#2B2D30', '#3A6B6C', '#9E2A2B'],
  oeste: ['#3D405B', '#9C7A2B', '#2B7A78'],
  sur: ['#1F6F5B', '#C8963E', '#2B7A78'],
};

function loadDecodedImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = async () => {
      try {
        if (typeof img.decode === 'function') {
          await img.decode();
        }
      } catch {
        // Proceed if decode is unsupported after onload
      }
      resolve(img);
    };
    img.onerror = () => reject(new Error(`No se pudo cargar ${src}`));
    img.src = src;
  });
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawChalchihuitesOnCanvas(
  ctx: CanvasRenderingContext2D,
  value: number,
  centerX: number,
  topY: number,
  rumboId: RumboId,
  radius: number,
) {
  const palette = RUMBO_BEAD_PALETTES[rumboId];
  const rows = value <= 5 ? [value] : value <= 10 ? [5, value - 5] : [5, 5, value - 10];
  const gap = Math.round(radius * 0.72);
  const step = radius * 2 + gap;
  let beadIdx = 0;

  rows.forEach((count, rowIdx) => {
    const rowWidth = count * step - gap;
    const startX = centerX - rowWidth / 2 + radius;
    const cy = topY + radius + rowIdx * step;

    for (let col = 0; col < count; col++) {
      const cx = startX + col * step;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = palette[beadIdx % palette.length];
      ctx.fill();
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = '#1F1B18';
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, radius * 0.52, 0, Math.PI * 2);
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#FBF8F1';
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, radius * 0.2, 0, Math.PI * 2);
      ctx.fillStyle = '#FBF8F1';
      ctx.fill();

      beadIdx += 1;
    }
  });

  return topY + rows.length * step - gap;
}

function drawCornerFret(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  sx: number,
  sy: number,
  color: string,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sx, sy);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 56);
  ctx.lineTo(0, 0);
  ctx.lineTo(56, 0);
  ctx.moveTo(14, 42);
  ctx.lineTo(14, 14);
  ctx.lineTo(42, 14);
  ctx.moveTo(28, 28);
  ctx.lineTo(28, 14);
  ctx.stroke();
  ctx.restore();
}

export function buildShareUrl(
  fechaISO: string,
  horario: BirthTimeWindow,
  nombre?: string,
): string {
  const url = new URL(window.location.origin);
  url.pathname = '/';
  url.searchParams.set('fecha', fechaISO);
  if (horario !== 'desconocida') {
    url.searchParams.set('horario', horario);
  }
  const cleanName = (nombre ?? '').trim();
  if (cleanName) {
    url.searchParams.set('nombre', cleanName);
  }
  return url.toString();
}

export async function renderShareCardBlob(
  result: TonalliResult,
  format: ShareCardFormat,
  personName?: string,
): Promise<Blob> {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const width = 1080;
  const height = format === 'historia' ? 1920 : 1350;
  const isStory = format === 'historia';

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('No se pudo inicializar el lienzo.');
  }

  const rumboColor = result.rumboSigno.colorCss;

  // Fondo amate cálido
  ctx.fillStyle = '#F6F1E5';
  ctx.fillRect(0, 0, width, height);

  // Tarjeta interior elevada
  const pad = 54;
  drawRoundedRect(ctx, pad, pad, width - pad * 2, height - pad * 2, 24);
  ctx.fillStyle = '#FBF8F1';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(31, 27, 24, 0.14)';
  ctx.stroke();

  // Franja superior del Rumbo
  drawRoundedRect(ctx, pad, pad, width - pad * 2, 16, 8);
  ctx.fillStyle = rumboColor;
  ctx.fill();

  // Grecas esquineras xicalcoliuhqui
  const cPad = pad + 32;
  drawCornerFret(ctx, cPad, cPad + 16, 1, 1, rumboColor);
  drawCornerFret(ctx, width - cPad, cPad + 16, -1, 1, rumboColor);
  drawCornerFret(ctx, cPad, height - cPad, 1, -1, rumboColor);
  drawCornerFret(ctx, width - cPad, height - cPad, -1, -1, rumboColor);

  const centerX = width / 2;
  let y = isStory ? 195 : 148;

  // Encabezado editorial
  ctx.textAlign = 'center';
  ctx.fillStyle = rumboColor;
  ctx.font = '600 22px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('TONALAMATL 2.0  ·  CUENTA DE LOS DÍAS', centerX, y);
  y += isStory ? 54 : 42;

  const cleanName = (personName ?? '').trim();
  if (cleanName) {
    ctx.fillStyle = '#5C5349';
    ctx.font = 'italic 500 38px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(`Tonalli de ${cleanName}`, centerX, y);
    y += isStory ? 44 : 36;
  }

  ctx.fillStyle = '#766B5F';
  ctx.font = '500 24px "Plus Jakarta Sans", system-ui, sans-serif';
  const dateLabel = result.ajusteHorarioAplicado
    ? `${formatCivilDateLongEs(result.fechaCivil)} (antes del alba)`
    : formatCivilDateLongEs(result.fechaCivil);
  ctx.fillText(`${dateLabel}  ·  Año ${result.portadorAnio.etiqueta}`, centerX, y);
  y += isStory ? 56 : 42;

  // Imagen del signo
  const artSize = isStory ? 440 : 340;
  const artX = centerX - artSize / 2;
  drawRoundedRect(ctx, artX - 18, y - 18, artSize + 36, artSize + 36, 22);
  ctx.fillStyle = '#F6F1E5';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(31, 27, 24, 0.14)';
  ctx.stroke();

  try {
    const img = await loadDecodedImage(result.signo.imagen);
    const scale = Math.min(artSize / img.width, artSize / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    ctx.drawImage(img, centerX - dw / 2, y + (artSize - dh) / 2, dw, dh);
  } catch {
    // Fallback text emblem if image fails to decode
    ctx.fillStyle = rumboColor;
    ctx.font = '700 84px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(result.signo.nombre[0], centerX, y + artSize / 2 + 28);
  }

  y += artSize + (isStory ? 66 : 48);

  // Cuentas chalchihuites (1–13)
  const beadsBottom = drawChalchihuitesOnCanvas(
    ctx,
    result.numeral.valor,
    centerX,
    y,
    result.rumboSigno.id,
    isStory ? 18 : 15,
  );
  y = beadsBottom + (isStory ? 84 : 68);

  // Título principal
  ctx.fillStyle = '#1F1B18';
  ctx.font = `700 ${isStory ? 96 : 82}px "Cormorant Garamond", Georgia, serif`;
  ctx.fillText(`${result.numeral.nahuatl} ${result.signo.nombre}`, centerX, y);
  y += isStory ? 54 : 46;

  ctx.fillStyle = '#5C5349';
  ctx.font = `400 ${isStory ? 34 : 30}px "Newsreader", Georgia, serif`;
  ctx.fillText(`${result.numeral.valor} ${result.signo.espanol}`, centerX, y);
  y += isStory ? 62 : 50;

  // Línea separadora
  ctx.strokeStyle = 'rgba(31, 27, 24, 0.16)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(centerX - 180, y);
  ctx.lineTo(centerX + 180, y);
  ctx.stroke();
  y += isStory ? 54 : 44;

  // Metadatos clave en bloque compacto
  const metaRows: Array<[string, string]> = [
    ['TRECENA', `${result.trecena.nombre} (${result.trecena.espanol})`],
    ['RUMBO', `${result.rumboSigno.nombre} · ${result.rumboSigno.direccion}`],
    ['SEÑOR DEL DÍA', `${result.senorDia.nombre}  ·  ${result.volatil.nombre.split(' / ')[0]}`],
    [
      'SEÑOR DE LA NOCHE',
      result.senorNocheSecundario
        ? `${result.senorNoche.nombre} y ${result.senorNocheSecundario.nombre}`
        : result.senorNoche.nombre,
    ],
  ];

  const rowGap = isStory ? 64 : 52;
  for (const [kicker, value] of metaRows) {
    ctx.fillStyle = rumboColor;
    ctx.font = '700 18px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(kicker, centerX, y);
    ctx.fillStyle = '#1F1B18';
    ctx.font = '500 28px "Newsreader", Georgia, serif';
    ctx.fillText(value, centerX, y + 32);
    y += rowGap + 12;
  }

  // Línea de reflexión final
  y += isStory ? 34 : 18;
  ctx.fillStyle = '#1F1B18';
  ctx.font = `italic 500 ${isStory ? 35 : 30}px "Cormorant Garamond", Georgia, serif`;
  const reflectionLines = wrapText(ctx, `«${result.lineaReflexion}»`, width - 220);
  reflectionLines.forEach((line, idx) => {
    ctx.fillText(line, centerX, y + idx * (isStory ? 44 : 38));
  });

  // Colofón inferior
  ctx.fillStyle = '#766B5F';
  ctx.font = '500 19px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(
    'Tonalamatl 2.0  ·  Correlación de Alfonso Caso  ·  Edición documental',
    centerX,
    height - pad - 42,
  );

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('No se pudo exportar la imagen PNG.'));
      },
      'image/png',
      1,
    );
  });
}

export async function downloadShareCardPng(
  result: TonalliResult,
  format: ShareCardFormat,
  personName?: string,
) {
  const blob = await renderShareCardBlob(result, format, personName);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const slug = (personName ?? '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  a.href = url;
  a.download = `tonalli-${slug ? `${slug}-` : ''}${result.numeral.valor}-${result.signo.id}-${format}.png`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
