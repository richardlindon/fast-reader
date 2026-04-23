import { useDevMode } from '../../context/DevContext';
import styles from './DevLabel.module.css';

const PALETTE = [
  '#ff6b6b', '#ff922b', '#fcc419', '#69db7c',
  '#4dabf7', '#9775fa', '#f783ac', '#3bc9db',
];

function colorFor(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = name.charCodeAt(i) + ((h << 5) - h);
  return PALETTE[Math.abs(h) % PALETTE.length];
}

interface DevLabelProps {
  name: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export function DevLabel({ name, children, style }: DevLabelProps) {
  const { devMode } = useDevMode();
  if (!devMode) return <>{children}</>;

  const color = colorFor(name);
  return (
    <div className={styles.wrapper} style={{ ...style, '--dev-color': color } as React.CSSProperties}>
      <span className={styles.badge}>{name}</span>
      {children}
    </div>
  );
}
