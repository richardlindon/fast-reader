import { DevLabel } from '../../DevLabel/DevLabel';
import styles from './Button.module.css';

type Variant = 'primary' | 'ghost' | 'danger';
type Size = 'sm' | 'md';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export function Button({ variant = 'primary', size = 'md', className = '', children, ...props }: ButtonProps) {
  const cls = [styles.btn, styles[variant], styles[size], className].filter(Boolean).join(' ');
  return (
    <DevLabel name="Button" style={{ display: 'inline-flex' }}>
      <button className={cls} {...props}>
        {children}
      </button>
    </DevLabel>
  );
}
