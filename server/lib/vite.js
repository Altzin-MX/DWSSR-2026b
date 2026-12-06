
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import path, { dirname } from 'node:path';
import createDebug from 'debug';

const debug = createDebug('dwssr-2026b:server');

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export function viteAssets() {
  const isDev = process.env.NODE_ENV !== 'production';

  const viteDevServer =
    process.env.VITE_DEV_SERVER ||
    'https://musical-dollop-469v6qj7xpg3q6q-5173.app.github.dev';

  if (isDev) {
    return `
      <script type="module" src="${viteDevServer}/@vite/client"></script>
      <script type="module" src="${viteDevServer}/main.js"></script>
    `;
  }

  const manifestPath = path.join(
    __dirname,
    '..',
    '..',
    'dist',
    '.vite',
    'manifest.json',
  );

  if (!fs.existsSync(manifestPath)) {
    debug("Vite manifest not found. Run 'npm run build'");
    return '';
  }

  const manifest = JSON.parse(
    fs.readFileSync(manifestPath, 'utf-8'),
  );

  const mainEntry = manifest['main.js'];

  if (!mainEntry) {
    debug('Archivo main.js no está disponible en el manifiesto de Vite');
    return '';
  }

  let tags = '';

  if (mainEntry.css) {
    mainEntry.css.forEach((cssFile) => {
      tags += `<link rel="stylesheet" href="/${cssFile}">\n`;
    });
  }

  tags += `<script type="module" src="/${mainEntry.file}" defer></script>`;

  return tags;
}

export function registerViteHelper(hbs) {
  hbs.registerHelper(
    'viteAssets',
    () => new hbs.SafeString(viteAssets()),
  );
}
