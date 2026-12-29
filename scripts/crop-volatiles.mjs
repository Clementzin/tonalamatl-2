import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const PROJECT_ROOT = path.resolve(import.meta.dirname, '..');
const PUBLIC_ART = path.join(PROJECT_ROOT, 'public', 'art');
const BORGIA_P71 =
  '/home/clemente/.gemini/antigravity/brain/fc730701-89f7-4f5c-963b-e94145d5e9b1/scratch/borgia_p71.jpg';
const BG_AMATE = { r: 246, g: 241, b: 229, alpha: 1 };

const CROPS = {
  quetzalhuitzilin: { left: 375, top: 1290, width: 255, height: 240 },
  cocotzin: { left: 655, top: 1265, width: 280, height: 255 },
  zolin: { left: 945, top: 1260, width: 255, height: 255 },
  cacalotl: { left: 1230, top: 1255, width: 280, height: 265 },
  tlotli: { left: 1245, top: 365, width: 325, height: 285 },
  tecolotl: { left: 970, top: 20, width: 275, height: 315 },
  alotl: { left: 660, top: 18, width: 290, height: 300 },
  quetzaltototl: { left: 360, top: 18, width: 290, height: 305 },
  toznene: { left: 45, top: 18, width: 300, height: 310 },
};

const GENERATED_SLUGS = new Set([
  'signos/cipactli',
  'signos/calli',
  'signos/ozomahtli',
  'signos/malinalli',
  'signos/acatl',
  'volatiles/xiuhuitzilin',
  'volatiles/chicoatl',
  'volatiles/papalotl',
  'teteo/xiuhtecuhtli',
  'teteo/tlaltecuhtli',
  'teteo/chalchiuhtlicue',
  'teteo/tlahuizcalpantecuhtli',
  'teteo/citlalicue',
]);

async function main() {
  for (const [slug, box] of Object.entries(CROPS)) {
    const outPath = path.join(PUBLIC_ART, 'volatiles', `${slug}.webp`);
    const pad = 20;
    const inner = 600 - pad * 2;
    await sharp(BORGIA_P71)
      .extract(box)
      .flatten({ background: BG_AMATE })
      .resize(inner, inner, { fit: 'contain', background: BG_AMATE })
      .extend({ top: pad, bottom: pad, left: pad, right: pad, background: BG_AMATE })
      .webp({ quality: 86 })
      .toFile(outPath);
    console.log(`  ok (borgia p.71 crop): volatiles/${slug}.webp`);
  }

  await fs.rm(path.join(PUBLIC_ART, 'volatiles', '.gitkeep'), { force: true });

  // Build art-manifest.json tracking all 66 assets for optional future unification
  const manifest = {};
  for (const cat of ['signos', 'volatiles', 'teteo']) {
    const files = (await fs.readdir(path.join(PUBLIC_ART, cat)))
      .filter((f) => f.endsWith('.webp'))
      .sort();
    for (const f of files) {
      const slug = `${cat}/${f.replace(/\.webp$/, '')}`;
      manifest[slug] = GENERATED_SLUGS.has(slug) ? 'generated' : 'borgia-facsimile';
    }
  }

  const total = Object.keys(manifest).length;
  const generatedCount = Object.values(manifest).filter((v) => v === 'generated').length;
  const facsimileCount = total - generatedCount;

  await fs.writeFile(
    path.join(PROJECT_ROOT, 'scripts', 'art-manifest.json'),
    JSON.stringify(
      {
        summary: { total, generated: generatedCount, borgiaFacsimile: facsimileCount },
        assets: manifest,
      },
      null,
      2,
    ),
  );
  console.log(`\nWrote scripts/art-manifest.json (${total} total: ${generatedCount} generated, ${facsimileCount} borgia-facsimile).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
