// css
import './styles.css';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'ghost' };

export const Button = ({ variant = 'primary', className = '', type = 'button', ...props }: ButtonProps) => (
	<button type={type} className={`button button--${variant} ${className}`} {...props} />
);
