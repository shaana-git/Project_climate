/**
 * Button — the one chunky, bouncy button used everywhere.
 * Renders <a> when href is given, otherwise <button>.
 */
export default function Button({
  href,
  onClick,
  children,
  color = 'yellow',
  size = 'md',
  className = '',
  ...rest
}) {
  const cls = `btn btn--${color} btn--${size} ${className}`.trim();
  if (href) {
    return (
      <a className={cls} href={href} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={cls} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
