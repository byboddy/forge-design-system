import type { IconComponent } from '../../icons';
import './IconGallery.css';

type IconUsageData = {
  groups: Record<string, { title: string; description: string }>;
  /** Icon file name to its meaning in Forge. */
  icons: Record<string, { group: string; purpose: string; use: string; notFor: string }>;
};

type IconUsageProps = {
  /** Pairs of an import name and its icon. */
  icons: [name: string, Icon: IconComponent][];
  /** Contents of src/icons/usage.json. */
  usage: IconUsageData;
};

const PURPOSE: Record<string, string> = {
  single: 'Single purpose',
  multi: 'Multi purpose',
};

export function IconUsage({ icons, usage }: IconUsageProps) {
  const byFile = new Map(icons.map((pair) => [pair[1].displayName ?? '', pair]));

  return (
    <div className="IconUsage">
      {Object.entries(usage.groups).map(([id, group]) => (
        <section className="IconUsage-group" key={id}>
          <h2 className="IconUsage-title">{group.title}</h2>
          <p className="IconUsage-description">{group.description}</p>
          <div className="IconUsage-list">
            {Object.entries(usage.icons)
              .filter(([, entry]) => entry.group === id)
              .map(([file, entry]) => {
                const pair = byFile.get(file);
                if (!pair) return null;
                const [name, Icon] = pair;
                return (
                  <div className="IconUsage-row" key={file}>
                    <Icon size={24} />
                    <span className="IconUsage-name">{name}</span>
                    <span className="IconUsage-use">
                      {entry.use}
                      {entry.notFor ? <span className="IconUsage-notFor">Not for: {entry.notFor}</span> : null}
                    </span>
                    <span className="IconUsage-purpose">{PURPOSE[entry.purpose] ?? entry.purpose}</span>
                  </div>
                );
              })}
          </div>
        </section>
      ))}
    </div>
  );
}
