import { useState } from 'react';

import type { IconComponent } from '../../icons';
import './IconGallery.css';

type IconGalleryProps = {
  /** Pairs of an import name and its icon. */
  icons: [name: string, Icon: IconComponent][];
};

export function IconGallery({ icons }: IconGalleryProps) {
  const [query, setQuery] = useState('');
  const text = query.trim().toLowerCase();
  const found = text ? icons.filter(([name]) => name.toLowerCase().includes(text)) : icons;
  const total = icons.length.toLocaleString('en-US');

  return (
    <div className="IconGallery">
      <label className="IconGallery-search">
        <span>Search icons</span>
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <p className="IconGallery-count">
        {text ? `${found.length.toLocaleString('en-US')} of ${total} icons` : `${total} icons`}
      </p>
      <div className="IconGallery-grid">
        {found.map(([name, Icon]) => (
          <div className="IconGallery-item" key={name}>
            <Icon size={24} />
            <span className="IconGallery-name">{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
