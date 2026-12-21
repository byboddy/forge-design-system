import type { IconComponent, IconSize } from '../../icons';
import './IconGallery.css';

type IconSizesProps = {
  icons: IconComponent[];
};

const SIZES: IconSize[] = [24, 20, 18, 16];

// The line is 2 units on the 24-unit grid, so its width in px follows the icon size.
const line = (size: IconSize) => Number(((2 * size) / 24).toFixed(2));

export function IconSizes({ icons }: IconSizesProps) {
  return (
    <div className="IconSizes">
      {SIZES.map((size) => (
        <div className="IconSizes-row" key={size}>
          <span className="IconSizes-label">
            {size}px · line {line(size)}px
          </span>
          <div className="IconSizes-icons">
            {icons.map((Icon, index) => (
              <Icon size={size} key={index} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
