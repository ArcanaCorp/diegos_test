import { useId, useState } from 'react';
import { AlertCircle, CheckCircle2, Eye, EyeOff, Info, Search, AlertTriangle } from 'lucide-react';

const STATUS_ICONS = {
    error: AlertCircle,
    success: CheckCircle2,
    warning: AlertTriangle,
    info: Info,
};

export default function Input({
    id,
    label,
    type = 'text',
    variant = 'default',
    size = 'md',
    status,
    error,
    helperText,
    hint,
    value,
    onChange,
    successMessage,
    required = false,
    optional = false,
    disabled = false,
    readOnly = false,
    fullWidth = true,
    leftIcon,
    rightIcon,
    rightAction,
    prefix,
    suffix,
    className = '',
    inputClassName = '',
    wrapperClassName = '',
    labelClassName = '',
    showPasswordToggle = true,
    rows = 4,
    ...props
}) {
    const generatedId = useId();
    const inputId = id || `input-${generatedId}`;
    const helperId = `${inputId}-helper`;
    const errorId = `${inputId}-error`;

    const isTextarea = type === 'textarea';
    const isPassword = type === 'password';

    const [passwordVisible, setPasswordVisible] = useState(false);

    // An explicit error takes precedence over the generic status.
    const currentStatus = error ? 'error' : status;

    const statusMessage = error || (
        currentStatus === 'success'
            ? successMessage
            : currentStatus === 'error'
                ? helperText
                : null
    );

    const supportingText = statusMessage || helperText || hint;
    const describedBy = [
        supportingText ? (currentStatus === 'error' ? errorId : helperId) : null,
        props['aria-describedby'],
    ].filter(Boolean).join(' ') || undefined;

    const StatusIcon = currentStatus ? STATUS_ICONS[currentStatus] : null;
    const actualType = isPassword
        ? (passwordVisible ? 'text' : 'password')
        : type;

    const classes = [
        'input-field',
        `input-field--${variant}`,
        `input-field--${size}`,
        currentStatus && `input-field--${currentStatus}`,
        disabled && 'input-field--disabled',
        readOnly && 'input-field--readonly',
        fullWidth && 'input-field--full',
        isTextarea && 'input-field--textarea',
        className,
    ].filter(Boolean).join(' ');

    const controlClasses = [
        'input-control',
        leftIcon && 'input-control--has-left-icon',
        (rightIcon || rightAction || StatusIcon || (isPassword && showPasswordToggle)) && 'input-control--has-right-content',
        prefix && 'input-control--has-prefix',
        suffix && 'input-control--has-suffix',
        inputClassName,
    ].filter(Boolean).join(' ');

    const controlProps = {
        id: inputId,
        className: controlClasses,
        disabled,
        readOnly,
        required,
        'aria-invalid': currentStatus === 'error' || undefined,
        'aria-describedby': describedBy,
        ...props,
    };

    return (
        <div className={classes}>
            {label && (
                <label
                    className={`input-label ${labelClassName}`}
                    htmlFor={inputId}
                >
                    <span>{label}</span>
                    {required && <span className="input-required" aria-hidden="true">*</span>}
                    {optional && !required && (
                        <span className="input-optional">Opcional</span>
                    )}
                </label>
            )}

            <div className={`input-wrapper ${wrapperClassName}`}>
                {prefix && (
                    <span className="input-affix input-affix--prefix">
                        {prefix}
                    </span>
                )}

                {leftIcon && (
                    <span className="input-adornment input-adornment--left" aria-hidden="true">
                        {leftIcon}
                    </span>
                )}

                {isTextarea ? (
                    <textarea {...controlProps} value={value} rows={rows} onChange={(e) => onChange(e.target.value)}/>
                ) : (
                    <input {...controlProps} value={value} type={actualType} onChange={(e) => onChange(e.target.value)}/>
                )}

                {suffix && (
                    <span className="input-affix input-affix--suffix">
                        {suffix}
                    </span>
                )}

                {rightIcon && (
                    <span className="input-adornment input-adornment--right" aria-hidden="true">
                        {rightIcon}
                    </span>
                )}

                {StatusIcon && (
                    <span
                        className="input-status-icon"
                        aria-hidden="true"
                    >
                        <StatusIcon />
                    </span>
                )}

                {isPassword && showPasswordToggle && (
                    <button
                        type="button"
                        className="input-action input-password-toggle"
                        onClick={() => setPasswordVisible((visible) => !visible)}
                        disabled={disabled}
                        aria-label={passwordVisible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                        aria-pressed={passwordVisible}
                        tabIndex={disabled ? -1 : 0}
                    >
                        {passwordVisible ? <EyeOff /> : <Eye />}
                    </button>
                )}

                {rightAction && (
                    <span className="input-action-slot">
                        {rightAction}
                    </span>
                )}
            </div>

            {supportingText && (
                <div
                    id={currentStatus === 'error' ? errorId : helperId}
                    className={[
                        'input-supporting-text',
                        currentStatus && `input-supporting-text--${currentStatus}`,
                    ].filter(Boolean).join(' ')}
                    role={currentStatus === 'error' ? 'alert' : undefined}
                >
                    {currentStatus === 'error' && (
                        <AlertCircle aria-hidden="true" />
                    )}
                    {currentStatus === 'success' && (
                        <CheckCircle2 aria-hidden="true" />
                    )}
                    {currentStatus === 'warning' && (
                        <AlertTriangle aria-hidden="true" />
                    )}
                    {currentStatus === 'info' && (
                        <Info aria-hidden="true" />
                    )}
                    <span>{supportingText}</span>
                </div>
            )}
        </div>
    );
}

/**
 * Convenience search field.
 * Keeps the same API and styling as Input.
 */
export function SearchInput({
    placeholder = 'Buscar...',
    leftIcon = <Search />,
    ...props
}) {
    return (
        <Input
            type="search"
            placeholder={placeholder}
            leftIcon={leftIcon}
            {...props}
        />
    );
}