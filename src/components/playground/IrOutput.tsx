import { useState } from 'react';
import { CopyIcon } from '@phosphor-icons/react';

export default function IrOutput({ ir }: { ir: string }) {
  const [copyStatus, setCopyStatus] = useState('');

  async function copyIr() {
    try {
      await navigator.clipboard.writeText(ir);
      setCopyStatus('LLVM IR copied.');
    } catch {
      setCopyStatus('Select the output to copy it manually.');
    }
  }

  return (
    <section className="playground-ir" aria-labelledby="llvm-output-heading">
      <div className="playground-toolbar">
        <h2 id="llvm-output-heading">LLVM IR</h2>
        <button type="button" className="playground-reset" onClick={copyIr}>
          <CopyIcon size={16} aria-hidden="true" /> Copy LLVM IR
        </button>
      </div>
      <pre tabIndex={0} aria-label="Generated LLVM IR"><code>{ir}</code></pre>
      <span className="ir-copy-status" role="status">{copyStatus}</span>
    </section>
  );
}
