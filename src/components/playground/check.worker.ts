import { checkSource } from './checker';
import type { Diagnostic } from './checker';

export type CheckResult =
  | { kind: 'checked'; diagnostic: Diagnostic | null }
  | { kind: 'unavailable' };

self.addEventListener('message', async (event: MessageEvent<{ source: string; url: string }>) => {
  const { source, url } = event.data;
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Compiler download failed');
    const module = await WebAssembly.compile(await response.arrayBuffer());
    self.postMessage({ kind: 'checked', diagnostic: checkSource(module, source) } satisfies CheckResult);
  } catch {
    self.postMessage({ kind: 'unavailable' } satisfies CheckResult);
  }
});
