import type { Role } from './readRoles';
import './ColorRoles.css';

type Props = {
  /** The roles to list, as returned by readRoles. */
  roles: Role[];
};

/** Documentation only: lists color roles with a sample in the light and the dark theme. Not part of the design system package. */
export function ColorRoles({ roles }: Props) {
  return (
    <div className="ColorRoles sb-unstyled">
      {roles.map((role) => (
        <div key={role.name} className="ColorRoles-row">
          <div className="ColorRoles-text">
            <code className="ColorRoles-name">{role.property}</code>
            <span className="ColorRoles-description">{role.description}</span>
          </div>
          {(['light', 'dark'] as const).map((theme) => (
            <div key={theme} className="ColorRoles-sample" data-theme={theme}>
              <span className="ColorRoles-chip" style={{ backgroundColor: `var(${role.property})` }} />
              <span className="ColorRoles-value">{role[theme]}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
