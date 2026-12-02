import { compileSource } from './checker';
import type { Compilation, CompileMode } from './checker';

export type CheckResult =
  | { kind: 'checked'; output: Compilation }
  | { kind: 'unavailable' };

self.addEventListener('message', async (event: MessageEvent<{ source: string; url: string; mode: CompileMode }>) => {
  const { source, url, mode } = event.data;
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Compiler download failed');
    const module = await WebAssembly.compile(await response.arrayBuffer());
    self.postMessage({ kind: 'checked', output: compileSource(module, source, mode) } satisfies CheckResult);
  } catch {
    self.postMessage({ kind: 'unavailable' } satisfies CheckResult);
  }
});
