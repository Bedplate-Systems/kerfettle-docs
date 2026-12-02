import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { checkSource, maxSourceLength } from '../src/components/playground/checker.ts';
import { firstProgram, writableSlices } from '../src/components/workbench/examples.ts';

const compiler = await WebAssembly.compile(await readFile(new URL('../public/checker.wasm', import.meta.url)));

test('the real browser compiler checks both playground examples', () => {
  assert.equal(checkSource(compiler, firstProgram.source), null);
  assert.equal(checkSource(compiler, writableSlices.source), null);
});

test('UTF-8 compiler offsets select the correct UTF-16 range', () => {
  const source = '// 😀\nfn main() -> i32 { return true; }';
  const result = checkSource(compiler, source);
  assert.match(result.message, /expected Int/);
  assert.equal(result.range.line, 2);
  assert.equal(source.slice(result.range.start, result.range.end), 'true');
});

test('the editor limit prevents oversized submissions to Wasm', () => {
  assert.match(checkSource(compiler, ' '.repeat(maxSourceLength + 1)).message, /source limit/);
});
