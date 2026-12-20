import { contrast } from './contrast';
import './ColorScale.css';

type AlphaToken = { $value: string; alpha: number };

type Props = {
  /** Token path shown before each step, for example "color.alpha". */
  name: string;
  /** The alpha scale as stored in the token file. Keys that start with "$" hold metadata, not steps. */
  steps: Record<string, AlphaToken | string>;
  /** Opaque colors the steps are shown on, by the first part of the step name: "light-10" is shown on surfaces.light. */
  surfaces: Record<string, string>;
};

function channels(hex: string): number[] {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
}

/** The opaque color a person sees when the transparent color lies on the surface. */
function blend(color: string, alpha: number, surface: string): string {
  const top = channels(color);
  const bottom = channels(surface);
  const mixed = top.map((c, i) => Math.round(c * alpha + bottom[i] * (1 - alpha)));
  return `#${mixed.map((c) => c.toString(16).padStart(2, '0')).join('').toUpperCase()}`;
}

/** Documentation only: shows the transparent colors on the surface they are made for. Not part of the design system package. */
export function AlphaScale({ name, steps, surfaces }: Props) {
  const rows = Object.entries(steps).filter(
    (entry): entry is [string, AlphaToken] => typeof entry[1] !== 'string',
  );

  return (
    <div className="ColorScale sb-unstyled">
      {rows.map(([step, token]) => {
        const surface = surfaces[step.split('-')[0]] ?? '#FFFFFF';
        const [r, g, b] = channels(token.$value);
        const onWhite = contrast(surface, '#FFFFFF');
        const onBlack = contrast(surface, '#000000');
        const ink = Number(onBlack) >= Number(onWhite) ? '#000000' : '#FFFFFF';

        return (
          <div key={step} className="ColorScale-row" style={{ backgroundColor: surface, color: ink }}>
            <span className="ColorScale-name">
              {name}.{step}
            </span>
            <span
              className="ColorScale-swatch"
              style={{ backgroundColor: `rgb(${r} ${g} ${b} / ${token.alpha})` }}
            />
            <span className="ColorScale-contrast">
              {blend(token.$value, token.alpha, surface)} on {surface}
            </span>
            <span className="ColorScale-hex">
              {token.$value} · {Math.round(token.alpha * 100)}%
            </span>
          </div>
        );
      })}
    </div>
  );
}
