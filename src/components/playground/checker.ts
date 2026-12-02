type Exports = {
  memory: WebAssembly.Memory;
  prepare(size: number): number;
  check(): number;
  message(): number;
};

export const maxSourceLength = 16_000;

export type Diagnostic = {
  message: string;
  range?: { start: number; end: number; line: number; column: number };
};

export function checkSource(module: WebAssembly.Module, source: string): Diagnostic | null {
  if (source.length > maxSourceLength) {
    return { message: 'This example exceeds the playground source limit.' };
  }

  const bytes = new TextEncoder().encode(source);
  const decoder = new TextDecoder();
  const api = new WebAssembly.Instance(module).exports as Exports;
  const offset = api.prepare(bytes.length);
  new Uint8Array(api.memory.buffer, offset, bytes.length).set(bytes);
  const size = api.check();
  if (size === 0) return null;

  const error = decoder.decode(new Uint8Array(api.memory.buffer, api.message(), size));
  const located = /^bytes? (\d+)(?:\.\.(\d+))?: (.*)$/s.exec(error);
  if (!located) return { message: error };

  const position = (byte: string) => decoder.decode(bytes.subarray(0, Number(byte))).length;
  const start = position(located[1]);
  const end = located[2] ? position(located[2]) : Math.min(start + 1, source.length);
  const preceding = source.slice(0, start);
  const line = preceding.split('\n').length;
  const column = start - preceding.lastIndexOf('\n');
  return { message: located[3], range: { start, end, line, column } };
}
