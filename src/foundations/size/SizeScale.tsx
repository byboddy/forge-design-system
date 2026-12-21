import type { CSSProperties } from 'react';

import type { SizeToken } from './readSizes';
import './SizeScale.css';

type Props = {
  /** The tokens to list, as returned by readSizes. */
  tokens: SizeToken[];
  /** What the sample in each row shows. */
  kind: 'space' | 'radius' | 'border-width';
};

function sampleStyle(kind: Props['kind'], property: string): CSSProperties {
  if (kind === 'space') return { width: `var(${property})` };
  if (kind === 'radius') return { borderRadius: `var(${property})` };
  return { borderTopWidth: `var(${property})` };
}

/** Documentation only: lists size tokens with a sample drawn from the generated CSS variable. Not part of the design system package. */
export function SizeScale({ tokens, kind }: Props) {
  return (
    <div className="SizeScale sb-unstyled">
      {tokens.map((token) => (
        <div key={token.name} className="SizeScale-row">
          <div className="SizeScale-sampleBox">
            <span className={`SizeScale-sample SizeScale-sample--${kind}`} style={sampleStyle(kind, token.property)} />
          </div>
          <div className="SizeScale-text">
            <code className="SizeScale-name">{token.property}</code>
            {token.description ? <span className="SizeScale-description">{token.description}</span> : null}
          </div>
          <span className="SizeScale-value">{token.value}</span>
        </div>
      ))}
    </div>
  );
}
