export default function Button ({ 
    children, type = 'button',
    variant = 'primary',
    size = 'md',
    radius,
    fullWidth = false,
    iconOnly = false,
    iconLeft,
    iconRight,
    loading = false,
    disabled = false,
    className = '',
    ...props 
}) {

    const classes = [
        'button',
        `button--${variant}`,
        `button--${size}`,
        radius && `button--radius-${radius}`,
        fullWidth && 'button--full',
        iconOnly && 'button--icon-only',
        loading && 'button--loading',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <button
            type={type}
            className={classes}
            disabled={disabled || loading}
            aria-busy={loading || undefined}
            {...props}
        >
            {loading && <span className="button__spinner" aria-hidden="true" />}

            <span className="button__content">
                {iconOnly ? (
                    <span className="button__icon" aria-hidden="true">{children}</span>
                ) : (
                    <>
                        {iconLeft && <span className="button__icon" aria-hidden="true">{iconLeft}</span>}
                        {children}
                        {iconRight && <span className="button__icon" aria-hidden="true">{iconRight}</span>}
                    </>
                )}
            </span>
        </button>
    )
}