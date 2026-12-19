import type { TextStyle } from './readTextStyles';
import './TextStyles.css';

type TextStylesProps = {
  styles: TextStyle[];
  /** Text shown in every style. */
  sample: string;
};

export function TextStyles({ styles, sample }: TextStylesProps) {
  return (
    <div className="TextStyles">
      {styles.map((style) => (
        <div className="TextStyles-row" key={style.name}>
          <div className="TextStyles-meta">
            <span className="TextStyles-name">{style.name}</span>
            <span className="TextStyles-spec">
              {parseFloat(style.fontSize)} / {parseFloat(style.lineHeight)} · {style.fontWeight}
            </span>
            <span className="TextStyles-description">{style.description}</span>
          </div>
          <div
            className="TextStyles-sample"
            style={{
              fontFamily: style.fontFamily,
              fontSize: style.fontSize,
              lineHeight: style.lineHeight,
              fontWeight: style.fontWeight,
            }}
          >
            {sample}
          </div>
        </div>
      ))}
    </div>
  );
}
