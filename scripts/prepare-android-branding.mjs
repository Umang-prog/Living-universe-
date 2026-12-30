import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

const rootDir = process.cwd();
const androidDir = path.join(rootDir, 'android');
const resDir = path.join(androidDir, 'app', 'src', 'main', 'res');
const gradlePath = path.join(androidDir, 'app', 'build.gradle');
const manifestPath = path.join(androidDir, 'app', 'src', 'main', 'AndroidManifest.xml');

if (!fs.existsSync(androidDir)) {
  console.error('android/ directory not found. Run "npx cap add android" first.');
  process.exit(1);
}

// 1. Update versionCode and versionName cleanly from GitHub Actions run number (or env)
if (fs.existsSync(gradlePath)) {
  const runNumber = Math.max(1, Number.parseInt(process.env.GITHUB_RUN_NUMBER || '1', 10) || 1);
  const tagName = (process.env.APP_VERSION_NAME || process.env.GITHUB_REF_NAME || '').trim();
  const cleanVersion = /^v?\d+\.\d+/.test(tagName)
    ? tagName.replace(/^v/, '')
    : `1.0.${runNumber}`;

  let gradle = fs.readFileSync(gradlePath, 'utf8');
  gradle = gradle.replace(/versionCode\s+\d+/, `versionCode ${runNumber}`);
  gradle = gradle.replace(/versionName\s+"[^"]*"/, `versionName "${cleanVersion}"`);
  fs.writeFileSync(gradlePath, gradle, 'utf8');
  console.log(`Updated Android versionCode=${runNumber}, versionName=${cleanVersion}`);
}

// 2. Ensure dark obsidian theme background & launcher color
const icBgPath = path.join(resDir, 'values', 'ic_launcher_background.xml');
fs.mkdirSync(path.dirname(icBgPath), {recursive: true});
fs.writeFileSync(
  icBgPath,
  `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#05070D</color>\n</resources>\n`,
  'utf8',
);

const colorsPath = path.join(resDir, 'values', 'colors.xml');
fs.writeFileSync(
  colorsPath,
  `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="colorPrimary">#05070D</color>\n    <color name="colorPrimaryDark">#05070D</color>\n    <color name="colorAccent">#F2B84B</color>\n</resources>\n`,
  'utf8',
);

// 3. Ensure AndroidManifest uses dark background & allows hardware acceleration + portrait lock optionality
if (fs.existsSync(manifestPath)) {
  let manifest = fs.readFileSync(manifestPath, 'utf8');
  if (!manifest.includes('android:hardwareAccelerated=')) {
    manifest = manifest.replace(
      '<application',
      '<application\n        android:hardwareAccelerated="true"\n        android:usesCleartextTraffic="false"',
    );
  }
  fs.writeFileSync(manifestPath, manifest, 'utf8');
}

// 4. Generate crisp mipmap icons & splash screens using ImageMagick (if installed on runner)
const iconSrc = path.join(rootDir, 'public', 'pwa-512x512.png');
const maskableSrc = path.join(rootDir, 'public', 'pwa-maskable-512x512.png');
const srcIcon = fs.existsSync(iconSrc) ? iconSrc : maskableSrc;
const srcForeground = fs.existsSync(maskableSrc) ? maskableSrc : iconSrc;

function findMagick() {
  for (const bin of ['magick', 'convert']) {
    try {
      execFileSync(bin, ['-version'], {stdio: 'ignore'});
      return bin;
    } catch {
      // keep checking
    }
  }
  return null;
}

const magick = findMagick();
const densities = [
  {folder: 'mipmap-mdpi', legacy: 48, adaptive: 108},
  {folder: 'mipmap-hdpi', legacy: 72, adaptive: 162},
  {folder: 'mipmap-xhdpi', legacy: 96, adaptive: 216},
  {folder: 'mipmap-xxhdpi', legacy: 144, adaptive: 324},
  {folder: 'mipmap-xxxhdpi', legacy: 192, adaptive: 432},
];

if (magick && fs.existsSync(srcIcon)) {
  for (const d of densities) {
    const dir = path.join(resDir, d.folder);
    fs.mkdirSync(dir, {recursive: true});

    // Legacy square & round icons
    execFileSync(magick, [srcIcon, '-resize', `${d.legacy}x${d.legacy}`, path.join(dir, 'ic_launcher.png')]);
    execFileSync(magick, [srcIcon, '-resize', `${d.legacy}x${d.legacy}`, path.join(dir, 'ic_launcher_round.png')]);

    // Adaptive foreground icon centered on transparent canvas
    execFileSync(magick, [
      srcForeground,
      '-resize',
      `${Math.round(d.adaptive * 0.72)}x${Math.round(d.adaptive * 0.72)}`,
      '-gravity',
      'center',
      '-background',
      'none',
      '-extent',
      `${d.adaptive}x${d.adaptive}`,
      path.join(dir, 'ic_launcher_foreground.png'),
    ]);
  }

  // Dark obsidian centered splash screens across drawable folders
  const splashTargets = [
    {folder: 'drawable', w: 480, h: 480},
    {folder: 'drawable-port-mdpi', w: 320, h: 480},
    {folder: 'drawable-port-hdpi', w: 480, h: 800},
    {folder: 'drawable-port-xhdpi', w: 720, h: 1280},
    {folder: 'drawable-port-xxhdpi', w: 960, h: 1600},
    {folder: 'drawable-port-xxxhdpi', w: 1280, h: 1920},
    {folder: 'drawable-land-mdpi', w: 480, h: 320},
    {folder: 'drawable-land-hdpi', w: 800, h: 480},
    {folder: 'drawable-land-xhdpi', w: 1280, h: 720},
    {folder: 'drawable-land-xxhdpi', w: 1600, h: 960},
    {folder: 'drawable-land-xxxhdpi', w: 1920, h: 1280},
  ];

  for (const s of splashTargets) {
    const dir = path.join(resDir, s.folder);
    fs.mkdirSync(dir, {recursive: true});
    const logoSize = Math.round(Math.min(s.w, s.h) * 0.34);
    execFileSync(magick, [
      '-size',
      `${s.w}x${s.h}`,
      'xc:#05070D',
      '(',
      srcIcon,
      '-resize',
      `${logoSize}x${logoSize}`,
      ')',
      '-gravity',
      'center',
      '-composite',
      path.join(dir, 'splash.png'),
    ]);
  }

  console.log(`Generated Android launcher icons & dark splash screens via ${magick}.`);
} else {
  console.log('ImageMagick not found; skipping dynamic icon resizing (default icons retained).');
}

// 5. Remove stale unused xml foreground override if generated raster foreground exists
const xmlFg = path.join(resDir, 'drawable-v24', 'ic_launcher_foreground.xml');
if (magick && fs.existsSync(xmlFg)) {
  fs.rmSync(xmlFg, {force: true});
}

// 6. Keep adaptive icon XML pointed at mipmap/ic_launcher_foreground
const anydpiDir = path.join(resDir, 'mipmap-anydpi-v26');
if (magick && fs.existsSync(anydpiDir)) {
  const adaptiveXml = `<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n    <background android:drawable="@color/ic_launcher_background"/>\n    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>\n</adaptive-icon>\n`;
  fs.writeFileSync(path.join(anydpiDir, 'ic_launcher.xml'), adaptiveXml, 'utf8');
  fs.writeFileSync(path.join(anydpiDir, 'ic_launcher_round.xml'), adaptiveXml, 'utf8');
}
