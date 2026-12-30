#!/usr/bin/env node
import {execFile} from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {promisify} from 'node:util';

const execFileAsync = promisify(execFile);

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const DEFAULT_IMAGES_DIR = path.join(ROOT_DIR, 'src', 'assets', 'images');
const DEFAULT_WIDTHS = [400, 680, 960];
const DEFAULT_QUALITY = 64;
const SOURCE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png']);
const REF_SCAN_ROOTS = [
  path.join(ROOT_DIR, 'src'),
  path.join(ROOT_DIR, 'public'),
  path.join(ROOT_DIR, 'index.html'),
];
const REF_SCAN_EXTENSIONS = new Set(['.ts', '.tsx', '.js', '.jsx', '.json', '.html', '.css']);

function parseArgs(argv) {
  const options = {
    dir: DEFAULT_IMAGES_DIR,
    widths: [...DEFAULT_WIDTHS],
    quality: DEFAULT_QUALITY,
    minKb: 0,
    keepOriginals: false,
    rewriteRefs: true,
    reprocessWebp: false,
    force: false,
    dryRun: false,
    concurrency: Math.min(6, Math.max(2, os.cpus().length)),
  };

  for (const arg of argv) {
    if (arg.startsWith('--dir=')) {
      options.dir = path.resolve(ROOT_DIR, arg.slice('--dir='.length));
    } else if (arg.startsWith('--widths=')) {
      const parsed = arg
        .slice('--widths='.length)
        .split(',')
        .map((n) => Number.parseInt(n.trim(), 10))
        .filter((n) => Number.isFinite(n) && n > 0)
        .sort((a, b) => a - b);
      if (parsed.length > 0) options.widths = [...new Set(parsed)];
    } else if (arg.startsWith('--quality=')) {
      const q = Number.parseInt(arg.slice('--quality='.length), 10);
      if (Number.isFinite(q) && q >= 1 && q <= 100) options.quality = q;
    } else if (arg.startsWith('--min-kb=')) {
      const kb = Number.parseFloat(arg.slice('--min-kb='.length));
      if (Number.isFinite(kb) && kb >= 0) options.minKb = kb;
    } else if (arg === '--keep-originals') {
      options.keepOriginals = true;
    } else if (arg === '--no-rewrite-refs') {
      options.rewriteRefs = false;
    } else if (arg === '--reprocess-webp') {
      options.reprocessWebp = true;
    } else if (arg === '--force') {
      options.force = true;
    } else if (arg === '--dry-run') {
      options.dryRun = true;
    }
  }

  return options;
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

async function ensureImageMagick() {
  try {
    const {stdout} = await execFileAsync('convert', ['-list', 'format']);
    if (!/WEBP/i.test(stdout)) {
      throw new Error('ImageMagick "convert" is installed without WebP support.');
    }
  } catch (err) {
    console.error(
      'ImageMagick ("convert" with WebP support) is required to run this script.',
    );
    throw err;
  }
}

async function convertToWebp(inputPath, outputPath, maxWidth, quality) {
  const args = [
    inputPath,
    '-strip',
    '-resize',
    `${maxWidth}x>`,
    '-quality',
    String(quality),
    '-define',
    'webp:method=6',
    outputPath,
  ];
  await execFileAsync('convert', args);
}

async function runWithConcurrency(items, limit, worker) {
  const results = new Array(items.length);
  let cursor = 0;

  async function next() {
    while (cursor < items.length) {
      const idx = cursor++;
      results[idx] = await worker(items[idx], idx);
    }
  }

  const runners = Array.from({length: Math.min(limit, items.length)}, () => next());
  await Promise.all(runners);
  return results;
}

async function collectFiles(targetPath, allowedExtensions) {
  const stat = await fs.stat(targetPath).catch(() => null);
  if (!stat) return [];
  if (stat.isFile()) {
    return allowedExtensions.has(path.extname(targetPath).toLowerCase()) ? [targetPath] : [];
  }

  const entries = await fs.readdir(targetPath, {withFileTypes: true});
  const nested = await Promise.all(
    entries.map((entry) => {
      if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name.startsWith('.')) {
        return [];
      }
      return collectFiles(path.join(targetPath, entry.name), allowedExtensions);
    }),
  );
  return nested.flat();
}

async function rewriteAssetReferences(convertedBasenames, dryRun) {
  if (convertedBasenames.size === 0) return 0;

  const files = (
    await Promise.all(REF_SCAN_ROOTS.map((root) => collectFiles(root, REF_SCAN_EXTENSIONS)))
  ).flat();

  const refPattern = /\/src\/assets\/images\/([A-Za-z0-9_.-]+)\.(jpg|jpeg|png)\b/gi;
  let updatedFilesCount = 0;

  for (const filePath of files) {
    const content = await fs.readFile(filePath, 'utf8');
    let changed = false;

    const nextContent = content.replace(refPattern, (match, baseName) => {
      if (!convertedBasenames.has(baseName)) {
        return match;
      }
      changed = true;
      return `/src/assets/images/${baseName}.webp`;
    });

    if (changed) {
      updatedFilesCount += 1;
      if (!dryRun) {
        await fs.writeFile(filePath, nextContent, 'utf8');
      }
    }
  }

  return updatedFilesCount;
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  await ensureImageMagick();

  const dirEntries = await fs.readdir(options.dir, {withFileTypes: true});
  const variantPattern = /-\d+w\.webp$/i;

  const candidateFiles = dirEntries
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((name) => {
      if (variantPattern.test(name)) return false;
      const ext = path.extname(name).toLowerCase();
      if (SOURCE_EXTENSIONS.has(ext)) return true;
      if (options.reprocessWebp && ext === '.webp') return true;
      return false;
    })
    .sort();

  if (candidateFiles.length === 0) {
    console.log(`No matching image assets found in ${path.relative(ROOT_DIR, options.dir)}.`);
    return;
  }

  const maxWidth = options.widths[options.widths.length - 1];
  const variantWidths = options.widths.slice(0, -1);
  const convertedBasenames = new Set();

  let originalTotalBytes = 0;
  let optimizedTotalBytes = 0;
  let convertedCount = 0;
  let skippedCount = 0;
  let generatedFilesCount = 0;

  await runWithConcurrency(candidateFiles, options.concurrency, async (fileName) => {
    const inputPath = path.join(options.dir, fileName);
    const ext = path.extname(fileName);
    const baseName = fileName.slice(0, -ext.length);
    const inputStat = await fs.stat(inputPath);

    if (inputStat.size < options.minKb * 1024) {
      skippedCount += 1;
      return;
    }

    const outputs = [
      ...variantWidths.map((w) => ({
        width: w,
        path: path.join(options.dir, `${baseName}-${w}w.webp`),
      })),
      {
        width: maxWidth,
        path: path.join(options.dir, `${baseName}.webp`),
      },
    ];

    let needsWork = options.force;
    if (!needsWork) {
      for (const out of outputs) {
        const outStat = await fs.stat(out.path).catch(() => null);
        if (!outStat || outStat.mtimeMs < inputStat.mtimeMs) {
          needsWork = true;
          break;
        }
      }
    }

    originalTotalBytes += inputStat.size;

    if (!needsWork) {
      for (const out of outputs) {
        const outStat = await fs.stat(out.path);
        optimizedTotalBytes += outStat.size;
      }
      convertedBasenames.add(baseName);
      skippedCount += 1;
      return;
    }

    if (options.dryRun) {
      console.log(`[dry-run] Would convert ${fileName} -> ${outputs.map((o) => path.basename(o.path)).join(', ')}`);
      convertedCount += 1;
      convertedBasenames.add(baseName);
      return;
    }

    const tempPaths = [];
    try {
      for (const out of outputs) {
        const tmpOut = `${out.path}.tmp.webp`;
        await convertToWebp(inputPath, tmpOut, out.width, options.quality);
        const tmpStat = await fs.stat(tmpOut);
        if (tmpStat.size === 0) {
          throw new Error(`Generated empty WebP file for ${fileName} at ${out.width}w`);
        }
        tempPaths.push({tmpOut, finalPath: out.path, size: tmpStat.size});
      }

      for (const item of tempPaths) {
        await fs.rename(item.tmpOut, item.finalPath);
        optimizedTotalBytes += item.size;
        generatedFilesCount += 1;
      }

      if (!options.keepOriginals && ext.toLowerCase() !== '.webp') {
        await fs.unlink(inputPath);
      }

      convertedCount += 1;
      convertedBasenames.add(baseName);
    } catch (err) {
      await Promise.all(tempPaths.map((item) => fs.unlink(item.tmpOut).catch(() => {})));
      throw err;
    }
  });

  let updatedRefs = 0;
  if (options.rewriteRefs) {
    updatedRefs = await rewriteAssetReferences(convertedBasenames, options.dryRun);
  }

  const savedBytes = originalTotalBytes - optimizedTotalBytes;
  const savedPct =
    originalTotalBytes > 0 ? ((savedBytes / originalTotalBytes) * 100).toFixed(1) : '0.0';

  console.log('\nImage Optimization Summary');
  console.log('--------------------------');
  console.log(`Directory:         ${path.relative(ROOT_DIR, options.dir)}`);
  console.log(`Responsive widths: ${options.widths.map((w) => `${w}w`).join(', ')} (quality=${options.quality})`);
  console.log(`Converted assets:  ${convertedCount} (skipped=${skippedCount})`);
  console.log(`WebP files built:  ${generatedFilesCount}`);
  console.log(`Original weight:   ${formatBytes(originalTotalBytes)}`);
  console.log(`Optimized weight:  ${formatBytes(optimizedTotalBytes)} (all responsive sizes combined)`);
  console.log(`Bundle savings:    ${formatBytes(savedBytes)} (${savedPct}%)`);
  if (options.rewriteRefs) {
    console.log(`Updated ref files: ${updatedRefs}`);
  }
}

main().catch((err) => {
  console.error('Image optimization failed:', err);
  process.exit(1);
});
