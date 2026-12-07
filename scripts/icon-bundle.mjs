import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { normalizePath } from 'vite';

const entry = normalizePath(fileURLToPath(new URL('../src/lib/icons.js', import.meta.url)));

export function iconBundle() {
  // Vite normally keys its dependency cache on the lockfile. This local
  // entry can gain exports without a lockfile change.
  const version = createHash('sha256').update(readFileSync(entry)).digest('hex').slice(0, 12);
  return {
    name: `lankova-icons-${version}`,
    config() {
      return {
        resolve: { alias: { '@lankova/icons': entry } },
        optimizeDeps: {
          include: ['@lankova/icons'],
          // Respect lucide-react's sideEffects declaration so esbuild drops
          // unused icon factories from its development barrel module.
          esbuildOptions: { ignoreAnnotations: false },
        },
      };
    },
    async handleHotUpdate({ file, server }) {
      if (normalizePath(file) === entry) {
        await server.restart(true);
        return [];
      }
    },
  };
}
