import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const PROJECT_ROOT = path.resolve(import.meta.dirname, '..');
const PUBLIC_ART = path.join(PROJECT_ROOT, 'public', 'art');
const PUBLIC_ICONS = path.join(PROJECT_ROOT, 'public', 'icons');
const ARTIFACT_DIR =
  '/home/clemente/.gemini/antigravity/brain/fc730701-89f7-4f5c-963b-e94145d5e9b1';
const SCRATCH_DIR = path.join(ARTIFACT_DIR, 'scratch');

const BG_AMATE = { r: 246, g: 241, b: 229, alpha: 1 }; // #F6F1E5
const USER_AGENT =
  'Tonalamatl2App/2.0 (https://github.com/tonalamatl-edu/tonalamatl-2; contact: tonalamatl@example.org) node-fetch';

const GENERATED_ASSETS = {
  signos: {
    cipactli: 'cipactli_1798566178008.jpg',
    calli: 'calli_1798566193482.jpg',
    ozomahtli: 'ozomahtli_1798566178876.jpg',
    malinalli: 'malinalli_1798566187051.jpg',
    acatl: 'acatl_1798566194981.jpg',
  },
  volatiles: {
    xiuhuitzilin: 'xiuhuitzilin_1798566175225.jpg',
    chicoatl: 'chicoatl_1798566190674.jpg',
    papalotl: 'papalotl_1798566208961.jpg',
  },
  teteo: {
    xiuhtecuhtli: 'xiuhtecuhtli_1798566184365.jpg',
    tlaltecuhtli: 'tlaltecuhtli_1798566208348.jpg',
    chalchiuhtlicue: 'chalchiuhtlicue_1798566218571.jpg',
    tlahuizcalpantecuhtli: 'tlahuizcalpantecuhtli_1798566191736.jpg',
    citlalicue: 'citlalicue_1798566206922.jpg',
  },
};

const WIKI_SIGNOS = {
  ehecatl: 'File:Ehecatl 02.JPG',
  cuetzpalin: 'File:Cuetzpallin 04.JPG',
  coatl: 'File:Coatl 05.JPG',
  miquiztli: 'File:Miquiztli 06.JPG',
  mazatl: 'File:Mazatl 07.JPG',
  tochtli: 'File:Tochtli 08.JPG',
  atl: 'File:Atl 09.JPG',
  itzcuintli: 'File:Itzcuintli 10.JPG',
  ocelotl: 'File:Ocelotl 14.JPG',
  cuauhtli: 'File:Cuauhtli 15.JPG',
  cozcacuauhtli: 'File:Cozcacuauhtli 16.JPG',
  ollin: 'File:Ollin 17.JPG',
  tecpatl: 'File:Tecpatl 18.JPG',
  quiahuitl: 'File:Quiahuitl 19.JPG',
  xochitl: 'File:Xochitl.svg',
};

const WIKI_TETEO = {
  tonatiuh: 'File:Tonatiuh 1.jpg',
  tlazolteotl: 'File:Tlazolteotl 1.jpg',
  mictlantecuhtli: 'File:Mictlantecuhtli 1.jpg',
  cinteotl: 'File:Cinteotl Borgia.jpg',
  tlaloc: 'File:Tlaloc Codex Borgia.jpg',
  quetzalcoatl: 'File:Quetzalcóatl 5.jpg',
  tezcatlipoca: 'File:Black Tezcatlipoca.jpg',
  chalmecatecuhtli: 'File:Yohualtecuhtli-Codex Borbonicus (p. 16) (cropped).jpg',
  itztli: 'File:Itztapaltotec borgia.jpg',
  piltzintecuhtli: 'File:Piltzintecuhtli.jpg',
  tepeyollotl: 'File:Tepeyóllotl 1.jpg',
  tonacatecuhtli: 'File:Tonacatecuhtli.jpg',
  huehuecoyotl: 'File:Huehuecoyotl CB.jpg',
  tecciztecatl: 'File:Tecciztecatl.jpg',
  mayahuel: 'File:Mayáhuel 1.jpg',
  xochipilli: 'File:Xochipilli 1 clean.jpg',
  patecatl: 'File:Patécatl 1.jpg',
  'xipe-totec': 'File:Xipe Totec 1.jpg',
  itzpapalotl: 'File:Itzpapalotl 1.jpg',
  xolotl: 'File:Xólotl 1.jpg',
  'chalchiuhtotolin-teotl': 'File:Chalchiuhtotolin BG.jpg',
  chantico: 'File:Xantico Codex Borgia.jpg',
  xochiquetzal: 'File:Xochiquetzal Borgia.jpg',
  itztlacoliuhqui: 'File:Itzlacoliuhque.jpg',
  huitzilopochtli: 'File:Huitzilopochtli.jpg',
  chicomecoatl: 'File:Chicomecoatl 1.jpg',
  macuilxochitl: 'File:Macuiltonal 1.jpg',
  cihuateteo: 'File:Cihuateotl 1.jpg',
};

const EXTRA_WIKI = {
  borgia_p71: 'File:Codex Borgia page 71.jpg',
  chalchiuhtotolin_bird: 'File:Chalchiuhtotolin 2.jpg',
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchWithRetry(url, attempts = 5) {
  const cleanUrl = url.split('?')[0];
  for (let i = 0; i < attempts; i++) {
    const resp = await fetch(cleanUrl, {
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
      },
    });
    if (resp.ok) return resp;
    if (resp.status === 429 || resp.status === 503) {
      const retryAfter = Number(resp.headers.get('retry-after'));
      const waitMs = Math.max(
        Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1000 : 0,
        4000 * Math.pow(2, i),
      );
      console.warn(`  HTTP ${resp.status} for ${cleanUrl}, waiting ${waitMs}ms (attempt ${i + 1}/${attempts})`);
      await sleep(waitMs);
      continue;
    }
    throw new Error(`HTTP ${resp.status} ${resp.statusText} for ${cleanUrl}`);
  }
  throw new Error(`Exhausted retries for ${cleanUrl}`);
}

async function resolveWikiUrls(titles) {
  const cachePath = path.join(SCRATCH_DIR, 'wiki-urls.json');
  try {
    const cached = JSON.parse(await fs.readFile(cachePath, 'utf8'));
    if (Object.keys(cached).length >= titles.length) {
      console.log('  Loaded Wikimedia URL map from scratch cache.');
      return new Map(Object.entries(cached));
    }
  } catch {
    // No cache yet
  }

  const unique = [...new Set(titles)];
  const map = new Map();

  for (let i = 0; i < unique.length; i += 45) {
    const batch = unique.slice(i, i + 45);
    const params = new URLSearchParams({
      action: 'query',
      titles: batch.join('|'),
      prop: 'imageinfo',
      iiprop: 'url|mime',
      iiurlwidth: '800',
      format: 'json',
    });
    const apiUrl = `https://commons.wikimedia.org/w/api.php?${params.toString()}`;
    const resp = await fetch(apiUrl, { headers: { 'User-Agent': USER_AGENT } });
    if (!resp.ok) throw new Error(`API HTTP ${resp.status}`);
    const data = await resp.json();

    const norm = new Map();
    for (const n of data.query?.normalized ?? []) {
      norm.set(n.to, n.from);
    }

    for (const page of Object.values(data.query?.pages ?? {})) {
      if (!page.imageinfo || !page.imageinfo[0]) {
        console.warn(`  MISSING imageinfo for: ${page.title}`);
        continue;
      }
      const info = page.imageinfo[0];
      const isSvg = info.mime === 'image/svg+xml';
      const chosenUrl = isSvg ? info.url : info.thumburl || info.url;
      map.set(page.title, { url: chosenUrl, originalUrl: info.url, mime: info.mime });
      const origTitle = norm.get(page.title);
      if (origTitle) {
        map.set(origTitle, { url: chosenUrl, originalUrl: info.url, mime: info.mime });
      }
    }
  }
  await fs.writeFile(cachePath, JSON.stringify(Object.fromEntries(map), null, 2));
  return map;
}

async function saveNormalizedWebp(inputBufferOrPath, outPath, { isSvg = false, padding = 20 } = {}) {
  const inner = 600 - padding * 2;
  const img = isSvg
    ? sharp(inputBufferOrPath, { density: 240 })
    : sharp(inputBufferOrPath);

  const rendered = await img
    .flatten({ background: BG_AMATE })
    .resize(inner, inner, {
      fit: 'contain',
      background: BG_AMATE,
    })
    .extend({
      top: padding,
      bottom: padding,
      left: padding,
      right: padding,
      background: BG_AMATE,
    })
    .webp({ quality: 86 })
    .toBuffer();

  await fs.writeFile(outPath, rendered);
}

async function buildIcons() {
  const svgPath = path.join(PUBLIC_ICONS, 'icon.svg');
  const svgBuf = await fs.readFile(svgPath);
  await sharp(svgBuf, { density: 256 }).resize(192, 192).png().toFile(path.join(PUBLIC_ICONS, 'icon-192.png'));
  await sharp(svgBuf, { density: 512 }).resize(512, 512).png().toFile(path.join(PUBLIC_ICONS, 'icon-512.png'));
  await sharp(svgBuf, { density: 256 }).resize(180, 180).png().toFile(path.join(PUBLIC_ICONS, 'apple-touch-icon.png'));
  console.log('Generated PWA icons (192, 512, apple-touch-icon 180).');
}

async function main() {
  await fs.mkdir(path.join(PUBLIC_ART, 'signos'), { recursive: true });
  await fs.mkdir(path.join(PUBLIC_ART, 'volatiles'), { recursive: true });
  await fs.mkdir(path.join(PUBLIC_ART, 'teteo'), { recursive: true });
  await fs.mkdir(SCRATCH_DIR, { recursive: true });

  await buildIcons();

  // 1. Optimize the 13 already-generated custom Codex Borgia illustrations
  console.log('\n[1/4] Optimizing 13 custom-generated illustrations...');
  for (const [category, entries] of Object.entries(GENERATED_ASSETS)) {
    for (const [slug, filename] of Object.entries(entries)) {
      const src = path.join(ARTIFACT_DIR, filename);
      const out = path.join(PUBLIC_ART, category, `${slug}.webp`);
      await sharp(src)
        .resize(600, 600, { fit: 'cover' })
        .webp({ quality: 86 })
        .toFile(out);
      console.log(`  ok (generated): ${category}/${slug}.webp`);
    }
  }

  // 2. Resolve all Wikimedia Commons URLs in one batched API query
  console.log('\n[2/4] Resolving Wikimedia Commons URLs in one batched request...');
  const allTitles = [
    ...Object.values(WIKI_SIGNOS),
    ...Object.values(WIKI_TETEO),
    ...Object.values(EXTRA_WIKI),
  ];
  const urlMap = await resolveWikiUrls(allTitles);
  console.log(`  Resolved ${urlMap.size} title mappings.`);

  const missing = allTitles.filter((t) => !urlMap.has(t));
  if (missing.length > 0) {
    console.error('  MISSING titles:', missing);
  }

  // 3. Download Signos (15) & Teteo (28)
  const downloadBatch = async (category, mapping, padding) => {
    for (const [slug, title] of Object.entries(mapping)) {
      const outPath = path.join(PUBLIC_ART, category, `${slug}.webp`);
      try {
        await fs.access(outPath);
        console.log(`  skip (exists): ${category}/${slug}.webp`);
        continue;
      } catch {
        // continue downloading
      }
      const info = urlMap.get(title);
      if (!info) {
        console.error(`  SKIP missing URL: ${title}`);
        continue;
      }
      const isSvg = info.mime === 'image/svg+xml';
      const resp = await fetchWithRetry(info.url);
      const buf = Buffer.from(await resp.arrayBuffer());
      await saveNormalizedWebp(buf, outPath, { isSvg, padding });
      console.log(`  ok (wikimedia): ${category}/${slug}.webp <- ${title}`);
      await sleep(2200);
    }
  };

  console.log('\n[3/4] Downloading 15 Signos from Codex Borgia...');
  await downloadBatch('signos', WIKI_SIGNOS, 24);

  console.log('\n[4/4] Downloading 28 Teteo + Codex Borgia Plate 71...');
  await downloadBatch('teteo', WIKI_TETEO, 18);

  // Save Borgia Plate 71 raw for inspection & manual coordinate cropping of the 10 volatiles
  const p71Info = urlMap.get(EXTRA_WIKI.borgia_p71);
  if (p71Info) {
    const p71Out = path.join(SCRATCH_DIR, 'borgia_p71.jpg');
    const resp = await fetchWithRetry(p71Info.originalUrl || p71Info.url);
    await fs.writeFile(p71Out, Buffer.from(await resp.arrayBuffer()));
    const meta = await sharp(p71Out).metadata();
    console.log(`  Saved borgia_p71.jpg (${meta.width}x${meta.height}) at ${p71Out}`);
    await sleep(850);
  }

  // Also fetch standalone Chalchiuhtotolin 2.jpg as an option for the bird #9
  const ctInfo = urlMap.get(EXTRA_WIKI.chalchiuhtotolin_bird);
  if (ctInfo) {
    const outPath = path.join(PUBLIC_ART, 'volatiles', 'chalchiuhtotolin.webp');
    const resp = await fetchWithRetry(ctInfo.url);
    const buf = Buffer.from(await resp.arrayBuffer());
    await saveNormalizedWebp(buf, outPath, { padding: 20 });
    console.log('  ok (wikimedia): volatiles/chalchiuhtotolin.webp <- File:Chalchiuhtotolin 2.jpg');
  }

  // Clean up .gitkeep in signos and teteo
  for (const dir of ['signos', 'teteo']) {
    await fs.rm(path.join(PUBLIC_ART, dir, '.gitkeep'), { force: true });
  }

  console.log('\nDone base art build! Inspect scratch/borgia_p71.jpg to crop the remaining 9 volatiles.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
