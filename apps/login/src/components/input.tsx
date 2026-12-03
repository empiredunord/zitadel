"use client";

import { clsx } from "clsx";
import { ChangeEvent, DetailedHTMLProps, forwardRef, InputHTMLAttributes, ReactNode } from "react";

export type TextInputProps = DetailedHTMLProps<InputHTMLAttributes<HTMLInputElement>, HTMLInputElement> & {
  label: string;
  icon?: ReactNode;
  suffix?: string;
  placeholder?: string;
  defaultValue?: string;
  error?: string | ReactNode;
  success?: string | ReactNode;
  disabled?: boolean;
  onChange?: (value: ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (value: ChangeEvent<HTMLInputElement>) => void;
  roundness?: string; // From upstream; the Come and Stay look doesn't use it.
};

// Come and Stay's Input (inverted variant): no visible label, the label is the
// placeholder and the accessible name, with an optional icon in front.
export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  (
    {
      label,
      icon,
      placeholder,
      defaultValue,
      suffix,
      required = false,
      error,
      disabled,
      success,
      onChange,
      onBlur,
      roundness: _roundness,
      className,
      ...props
    },
    ref,
  ) => (
    <div className="cas-field">
      <label
        className={clsx("cas-input", {
          "cas-input-error": !!error,
          "cas-input-disabled": !!disabled,
        })}
      >
        {icon && <span className="cas-input-icon">{icon}</span>}
        <input
          suppressHydrationWarning
          ref={ref}
          className={clsx("cas-input-field", className)}
          aria-label={label}
          aria-invalid={!!error || undefined}
          defaultValue={defaultValue}
          required={required}
          disabled={disabled}
          placeholder={placeholder ?? label}
          autoComplete={props.autoComplete ?? "off"}
          onChange={(e) => onChange && onChange(e)}
          onBlur={(e) => onBlur && onBlur(e)}
          {...props}
        />
        {suffix && <span className="cas-input-suffix">@{suffix}</span>}
      </label>

      {error && <div className="cas-field-message">{error}</div>}
      {success && <div className="cas-field-success">{success}</div>}
    </div>
  ),
);

TextInput.displayName = "TextInput";
