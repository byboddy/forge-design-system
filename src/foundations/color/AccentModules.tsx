import type { Role } from './readRoles';
import './ColorRoles.css';

type Props = {
  /** Module name and the color scale its accent points to. */
  modules: [string, string][];
  /** The roles that follow the accent. */
  roles: Role[];
  /** The module that applies when data-accent is not set. */
  defaultModule: string;
};

/** Documentation only: shows the accent roles for every module in both themes. Not part of the design system package. */
export function AccentModules({ modules, roles, defaultModule }: Props) {
  return (
    <div className="AccentModules sb-unstyled">
      {modules.map(([module, scale]) => (
        <section key={module} className="AccentModules-module" data-accent={module}>
          <h3 className="AccentModules-title">
            <code>data-accent="{module}"</code>
            <span>
              color.{scale}
              {module === defaultModule ? ', also used when data-accent is not set' : ''}
            </span>
          </h3>
          <div className="AccentModules-themes">
            {(['light', 'dark'] as const).map((theme) => (
              <div key={theme} className="AccentModules-theme" data-theme={theme}>
                {roles.map((role) => (
                  <div key={role.name} className="AccentModules-role">
                    <span className="ColorRoles-chip" style={{ backgroundColor: `var(${role.property})` }} />
                    <span className="AccentModules-label">{role.property.replace('--fds-', '')}</span>
                    <span className="ColorRoles-value">{role[theme]}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
