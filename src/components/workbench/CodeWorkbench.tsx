import { useState } from 'react';
import { BracketsCurlyIcon, CheckIcon, CopyIcon } from '@phosphor-icons/react';
import { examples } from './examples';

const keywords = /^(?:fn|let|var|for|in|if|return|extern|const|int|include)$/;
const types = /^(?:i32|f64|int32_t|bool)$/;

function tokenClass(token: string) {
  if (keywords.test(token)) return 'token-keyword';
  if (types.test(token)) return 'token-type';
  if (/^(?:\d|")/.test(token)) return 'token-literal';
  if (/^(?:main|add_pairs)$/.test(token)) return 'token-function';
  return undefined;
}

export default function CodeWorkbench() {
  const [selected, setSelected] = useState(0);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');
  const example = examples[selected];

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(example.source);
      setCopyState('copied');
    } catch {
      setCopyState('error');
    }
  }

  return (
    <section className="workbench" aria-label="Code examples">
      <div className="workbench-tabs" role="group" aria-label="Choose a code example">
        {examples.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={selected === index}
            onClick={() => { setSelected(index); setCopyState('idle'); }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="workbench-file">
        <span><BracketsCurlyIcon size={16} aria-hidden="true" /> {example.file}</span>
        <button type="button" onClick={copyCode}>
          {copyState === 'copied' ? <CheckIcon size={15} aria-hidden="true" /> : <CopyIcon size={15} aria-hidden="true" />}
          {copyState === 'copied' ? 'Copied' : copyState === 'error' ? 'Retry copy' : 'Copy code'}
        </button>
      </div>
      <pre className="workbench-code" tabIndex={0} aria-label={example.file}>
        <code>
          {example.source.split('\n').map((line, index) => (
            <span className="code-line" key={index}>
              <span className="line-number" aria-hidden="true">{index + 1}</span>
              <span>{line.split(/("[^"]*"|\b\w+\b)/).map((token, part) => (
                <span key={part} className={tokenClass(token)}>{token}</span>
              ))}</span>
            </span>
          ))}
        </code>
      </pre>
      <p className="workbench-note">
        {example.summary}
        <span aria-live="polite" className="sr-only">
          {copyState === 'copied' && 'Code copied.'}
          {copyState === 'error' && 'Copy unavailable. Select the code to copy it manually.'}
        </span>
      </p>
    </section>
  );
}
