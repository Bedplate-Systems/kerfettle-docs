import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { compileSource, maxSourceLength } from '../src/components/playground/checker.ts';
import { bitFlags, controlFlow, conversions, firstProgram, integerArithmetic, wideBuffers, wideIntegers, writableSlices } from '../src/components/workbench/examples.ts';

const compiler = await WebAssembly.compile(await readFile(new URL('../public/checker-0.1.15.wasm', import.meta.url)));

test('the real browser compiler checks the playground examples', () => {
  assert.equal(compileSource(compiler, firstProgram.source, 'check').diagnostic, null);
  assert.equal(compileSource(compiler, writableSlices.source, 'check').diagnostic, null);
  assert.equal(compileSource(compiler, controlFlow.source, 'check').diagnostic, null);
  assert.equal(compileSource(compiler, integerArithmetic.source, 'check').diagnostic, null);
  assert.equal(compileSource(compiler, bitFlags.source, 'check').diagnostic, null);
  assert.equal(compileSource(compiler, conversions.source, 'check').diagnostic, null);
  assert.equal(compileSource(compiler, wideIntegers.source, 'check').diagnostic, null);
  assert.equal(compileSource(compiler, wideBuffers.source, 'check').diagnostic, null);
});

test('numeric buffers generate element-typed LLVM IR', () => {
  const result = compileSource(compiler, wideBuffers.source, 'ir');
  assert.equal(result.diagnostic, null);
  assert.match(result.ir, /getelementptr(?: inbounds)? i64/);
  assert.match(result.ir, /load double/);
});

test('UTF-8 compiler offsets select the correct UTF-16 range', () => {
  const source = '// 😀\nfn main() -> i32 { return true; }';
  const result = compileSource(compiler, source, 'check').diagnostic;
  assert.match(result.message, /expected Int/);
  assert.equal(result.range.line, 2);
  assert.equal(source.slice(result.range.start, result.range.end), 'true');
});

test('the editor limit prevents oversized submissions to Wasm', () => {
  assert.match(compileSource(compiler, ' '.repeat(maxSourceLength + 1), 'check').diagnostic.message, /source limit/);
});

test('IR follows the supplied source and check-only mode returns no IR', () => {
  const example = 'fn main() -> i32 { return 73; }';
  assert.equal(compileSource(compiler, example, 'check').ir, null);
  const compiled = compileSource(compiler, example, 'ir');
  assert.equal(compiled.diagnostic, null);
  assert.match(compiled.ir, /ret i32 73/);
  const changed = compileSource(compiler, example.replace('73', '91'), 'ir');
  assert.match(changed.ir, /ret i32 91/);
});

test('IR requests return diagnostics and no output for invalid source', () => {
  const result = compileSource(compiler, 'fn main() -> i32 { return false; }', 'ir');
  assert.match(result.diagnostic.message, /expected Int/);
  assert.equal(result.ir, null);
});
