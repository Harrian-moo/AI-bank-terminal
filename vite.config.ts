import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  const projectRoot = __dirname;
  const publicImageDir = path.resolve(projectRoot, 'public', 'user-images');
  const persistedImageModule = path.resolve(projectRoot, 'src', 'persistedImageUrls.ts');
  const persistedSlideTextModule = path.resolve(projectRoot, 'src', 'persistedSlideText.ts');

  const readJsonBody = async (req: any) => {
    const chunks: Buffer[] = [];
    for await (const chunk of req) {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    }
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  };

  const readPersistedMap = async (): Promise<Record<string, string>> => {
    try {
      const source = await fs.readFile(persistedImageModule, 'utf8');
      const match = source.match(/export const persistedImageUrls: Record<string, string> = (\{[\s\S]*\});?\s*$/);
      return match ? JSON.parse(match[1]) : {};
    } catch {
      return {};
    }
  };

  const writePersistedMap = async (map: Record<string, string>) => {
    const ordered = Object.fromEntries(Object.entries(map).sort(([a], [b]) => a.localeCompare(b)));
    await fs.writeFile(
      persistedImageModule,
      `export const persistedImageUrls: Record<string, string> = ${JSON.stringify(ordered, null, 2)};\n`,
      'utf8',
    );
  };

  const readPersistedSlideTextMap = async (): Promise<Record<string, { title?: string; desc?: string }>> => {
    try {
      const source = await fs.readFile(persistedSlideTextModule, 'utf8');
      const match = source.match(/export const persistedSlideText: Record<string, \{ title\?: string; desc\?: string \}> = (\{[\s\S]*\});?\s*$/);
      return match ? JSON.parse(match[1]) : {};
    } catch {
      return {};
    }
  };

  const writePersistedSlideTextMap = async (map: Record<string, { title?: string; desc?: string }>) => {
    const ordered = Object.fromEntries(Object.entries(map).sort(([a], [b]) => a.localeCompare(b)));
    await fs.writeFile(
      persistedSlideTextModule,
      `export const persistedSlideText: Record<string, { title?: string; desc?: string }> = ${JSON.stringify(ordered, null, 2)};\n`,
      'utf8',
    );
  };

  const persistImageSource = async (key: string, source: string) => {
    if (!key || typeof source !== 'string' || !source.trim()) {
      throw new Error('Missing image key or source');
    }

    const trimmedSource = source.trim();
    const dataUrlMatch = trimmedSource.match(/^data:(image\/(?:png|jpeg|jpg|webp|gif|svg\+xml));base64,(.+)$/);
    let url = trimmedSource;

    if (dataUrlMatch) {
      const mimeType = dataUrlMatch[1];
      const ext = mimeType === 'image/jpeg' || mimeType === 'image/jpg'
        ? 'jpg'
        : mimeType === 'image/svg+xml'
          ? 'svg'
          : mimeType.replace('image/', '');
      const bytes = Buffer.from(dataUrlMatch[2], 'base64');
      const hash = crypto.createHash('sha256').update(bytes).digest('hex').slice(0, 12);
      const safeKey = key.replace(/[^a-z0-9_-]+/gi, '-').replace(/^-+|-+$/g, '').toLowerCase();
      const fileName = `${safeKey}-${hash}.${ext}`;

      await fs.mkdir(publicImageDir, { recursive: true });
      await fs.writeFile(path.join(publicImageDir, fileName), bytes);
      url = `/user-images/${fileName}`;
    }

    const map = await readPersistedMap();
    map[key] = url;
    await writePersistedMap(map);
    return url;
  };

  const persistSlideText = async (key: string, title: string, desc: string) => {
    if (!key || typeof title !== 'string' || typeof desc !== 'string') {
      throw new Error('Missing slide text key, title, or description');
    }

    const map = await readPersistedSlideTextMap();
    map[key] = { title: title.trim(), desc: desc.trim() };
    await writePersistedSlideTextMap(map);
    return map[key];
  };

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'persist-local-image-urls',
        configureServer(server) {
          server.middlewares.use('/api/persist-image-source', async (req, res) => {
            if (req.method !== 'POST') {
              res.statusCode = 405;
              res.end('Method not allowed');
              return;
            }

            try {
              const body = await readJsonBody(req);
              const url = await persistImageSource(body.key, body.source);
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ url }));
            } catch (error) {
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({
                error: error instanceof Error ? error.message : 'Failed to persist image source',
              }));
            }
          });

          server.middlewares.use('/api/persist-slide-text', async (req, res) => {
            if (req.method !== 'POST') {
              res.statusCode = 405;
              res.end('Method not allowed');
              return;
            }

            try {
              const body = await readJsonBody(req);
              const value = await persistSlideText(body.key, body.title, body.desc);
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(value));
            } catch (error) {
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({
                error: error instanceof Error ? error.message : 'Failed to persist slide text',
              }));
            }
          });
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
