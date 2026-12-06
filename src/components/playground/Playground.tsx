import { useEffect, useRef, useState } from 'react';
import { ArrowCounterClockwiseIcon, CheckCircleIcon, CodeBlockIcon, TerminalWindowIcon } from '@phosphor-icons/react';
import { bitFlags, controlFlow, conversions, firstProgram, integerArithmetic, structValues, wideBuffers, wideIntegers, writableSlices } from '../workbench/examples';
import { maxSourceLength } from './checker';
import type { CompileMode } from './checker';
import IrOutput from './IrOutput';
import type { CheckResult } from './check.worker';

const examples = [firstProgram, writableSlices, controlFlow, integerArithmetic, bitFlags, conversions, wideIntegers, wideBuffers, structValues] as const;
type ExampleFile = (typeof examples)[number]['file'];
type Status = CheckResult | { kind: 'ready' | 'checking' };

export default function Playground() {
  const [ready, setReady] = useState(false);
  const [file, setFile] = useState<ExampleFile>(firstProgram.file);
  const [source, setSource] = useState<string>(firstProgram.source);
  const [status, setStatus] = useState<Status>({ kind: 'ready' });
  const pending = useRef<(() => void) | null>(null);
  const editor = useRef<HTMLTextAreaElement>(null);
  const busy = status.kind === 'checking';
  const controlsDisabled = !ready || busy;
  const output = status.kind === 'checked' ? status.output : null;
  const diagnostic = output?.diagnostic;

  useEffect(() => {
    setReady(true);
    return () => pending.current?.();
  }, []);

  function loadExample(next: ExampleFile) {
    const example = examples.find((item) => item.file === next);
    if (!example) return;
    setFile(next);
    setSource(example.source);
    setStatus({ kind: 'ready' });
  }

  function runCheck(mode: CompileMode = 'check') {
    if (!ready || pending.current) return;
    setStatus({ kind: 'checking' });
    try {
      const worker = new Worker(new URL('./check.worker.ts', import.meta.url), { type: 'module' });
      function finish(result: CheckResult) {
        pending.current?.();
        setStatus(result);
      }
      const deadline = window.setTimeout(() => finish({ kind: 'unavailable' }), 12_000);
      pending.current = () => {
        window.clearTimeout(deadline);
        worker.terminate();
        pending.current = null;
      };
      worker.onmessage = (event: MessageEvent<CheckResult>) => finish(event.data);
      worker.onerror = () => finish({ kind: 'unavailable' });
      const url = new URL(import.meta.env.BASE_URL.replace(/\/?$/, '/') + 'checker-0.1.16.wasm', window.location.origin);
      worker.postMessage({ source, url: url.href, mode });
    } catch {
      pending.current?.();
      setStatus({ kind: 'unavailable' });
    }
  }

  function selectError() {
    if (!diagnostic?.range) return;
    editor.current?.focus();
    editor.current?.setSelectionRange(diagnostic.range.start, diagnostic.range.end);
  }

  return (
    <section className="playground not-content" aria-label="Kerfettle browser editor">
      <div className="playground-toolbar">
        <label>
          Example
          <select value={file} disabled={controlsDisabled} onChange={(event) => loadExample(event.target.value as ExampleFile)}>
            {examples.map((example) => <option key={example.file} value={example.file}>{example.label}</option>)}
          </select>
        </label>
        <button type="button" className="playground-reset" disabled={controlsDisabled} onClick={() => loadExample(file)}>
          <ArrowCounterClockwiseIcon size={16} aria-hidden="true" /> Reset
        </button>
      </div>
      <label className="playground-editor-label" htmlFor="playground-source">
        <CodeBlockIcon size={16} aria-hidden="true" /> {file}
      </label>
      <textarea
        id="playground-source"
        ref={editor}
        value={source}
        readOnly={controlsDisabled}
        maxLength={maxSourceLength}
        spellCheck={false}
        autoCapitalize="off"
        autoComplete="off"
        aria-label="Kerfettle source"
        aria-describedby="playground-result"
        onChange={(event) => {
          setSource(event.target.value);
          setStatus({ kind: 'ready' });
        }}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
            event.preventDefault();
            runCheck();
          }
        }}
      />
      <div className="playground-actions">
        <button type="button" className="playground-check" disabled={controlsDisabled} onClick={() => runCheck()}>
          <CheckCircleIcon size={17} aria-hidden="true" /> {!ready ? 'Loading editor…' : busy ? 'Checking…' : 'Check code'}
        </button>
        <button type="button" className="playground-reset" disabled={controlsDisabled} onClick={() => runCheck('ir')}>
          <TerminalWindowIcon size={16} aria-hidden="true" /> Show LLVM IR
        </button>
        <kbd>Ctrl / ⌘ + Enter</kbd>
      </div>
      <div className="playground-result" id="playground-result" role="status" data-status={status.kind}>
        {status.kind === 'ready' && 'Kerfettle 0.1.16 · Browser compiler'}
        {status.kind === 'checking' && 'Checking the source…'}
        {output && !diagnostic && (output.ir === null ? 'Check passed. No compiler errors.' : 'LLVM IR generated.')}
        {status.kind === 'unavailable' && 'The browser compiler could not finish. Try again or check a smaller example.'}
        {diagnostic && (
          <>
            {diagnostic.range && <strong>Line {diagnostic.range.line}, column {diagnostic.range.column}: </strong>}
            <span>{diagnostic.message}</span>
            {diagnostic.range && <button type="button" onClick={selectError}>Select error in editor</button>}
          </>
        )}
      </div>
      {output?.ir && <IrOutput ir={output.ir} />}
    </section>
  );
}
