import { ThemeableProps } from "@/lib/themeUtils";
import { clsx } from "clsx";
import { ButtonHTMLAttributes, DetailedHTMLProps, forwardRef } from "react";

export enum ButtonSizes {
  Small = "Small",
  Large = "Large",
}

export enum ButtonVariants {
  Primary = "Primary",
  Secondary = "Secondary",
  Destructive = "Destructive",
}

export enum ButtonColors {
  Neutral = "Neutral",
  Primary = "Primary",
  Warn = "Warn",
}

export type ButtonProps = DetailedHTMLProps<ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement> & {
  size?: ButtonSizes;
  variant?: ButtonVariants;
  color?: ButtonColors;
} & ThemeableProps;

// Come and Stay's Button: primary is the orange pill, warn is red, everything
// else is the translucent "inverted" variant.
export const getButtonClasses = (_size: ButtonSizes, variant: ButtonVariants, color: ButtonColors) =>
  clsx("cas-button", {
    "cas-button-warning": color === ButtonColors.Warn || variant === ButtonVariants.Destructive,
    "cas-button-primary": variant === ButtonVariants.Primary && color !== ButtonColors.Warn,
  });

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className = "",
      variant = ButtonVariants.Primary,
      size = ButtonSizes.Small,
      color = ButtonColors.Primary,
      // Theme props from upstream; the Come and Stay look doesn't use them.
      roundness: _roundness,
      spacing: _spacing,
      padding: _padding,
      typography: _typography,
      ...props
    },
    ref,
  ) => (
    <button type="button" ref={ref} className={clsx(getButtonClasses(size, variant, color), className)} {...props}>
      {children}
    </button>
  ),
);

Button.displayName = "Button";
