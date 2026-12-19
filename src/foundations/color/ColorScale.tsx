import { contrast } from './contrast';
import './ColorScale.css';

type Token = { $value: string };

type Props = {
  /** Token path shown before each step, for example "color.neutral". */
  name: string;
  /** One scale as stored in the token file. Keys that start with "$" hold metadata, not steps. */
  steps: Record<string, Token | string>;
};

/** Documentation only: shows one raw color scale as a stack of rows. Not part of the design system package. */
export function ColorScale({ name, steps }: Props) {
  const rows = Object.entries(steps).filter(
    (entry): entry is [string, Token] => typeof entry[1] !== 'string',
  );

  return (
    <div className="ColorScale sb-unstyled">
      {rows.map(([step, token]) => {
        const onWhite = contrast(token.$value, '#FFFFFF');
        const onBlack = contrast(token.$value, '#000000');
        const ink = Number(onBlack) >= Number(onWhite) ? '#000000' : '#FFFFFF';

        return (
          <div key={step} className="ColorScale-row" style={{ backgroundColor: token.$value, color: ink }}>
            <span className="ColorScale-name">
              {name}.{step}
            </span>
            <span className="ColorScale-contrast">{onWhite} on white</span>
            <span className="ColorScale-contrast">{onBlack} on black</span>
            <span className="ColorScale-hex">{token.$value}</span>
          </div>
        );
      })}
    </div>
  );
}
