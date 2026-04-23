import { DevLabel } from '../../DevLabel/DevLabel';
import styles from './IconButton.module.css';

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'accent' | 'danger';
}

export function IconButton({ label, size = 'md', variant = 'default', className = '', children, ...props }: IconButtonProps) {
  const cls = [styles.btn, styles[size], styles[variant], className].filter(Boolean).join(' ');
  return (
    <DevLabel name="IconButton" style={{ display: 'inline-flex' }}>
      <button className={cls} aria-label={label} title={label} {...props}>
        {children}
      </button>
    </DevLabel>
  );
}
