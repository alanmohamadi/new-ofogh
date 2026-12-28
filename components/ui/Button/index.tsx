import React from "react";
import { cn } from "../../../lib/cn";

interface ButtonProps {
  children?: React.ReactNode;
  variant?:
    | "text"
    | "solid"
    | "outline"
    | "ghost"
    | "soft"
    | "link"
    | "gradient";
  color?:
    | "primary"
    | "secondary"
    | "success"
    | "warning"
    | "danger"
    | "info"
    | "input";
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";
  rounded?: "none" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "full";
  shadow?: "none" | "sm" | "md" | "lg" | "xl" | "2xl" | "inner";
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  textSize?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";
}

// غیرفعال: دکمه‌های شفاف، حاشیه‌دار و توپر
const OFF = "cursor-not-allowed border-disabled text-foreground-lighter";
const OFF_SOLID =
  "cursor-not-allowed border-disabled bg-disabled text-disabled-text";
const OFF_SOFT = OFF_SOLID;

const getVariantClasses = (
  color: string = "primary",
  variant: string = "solid",
  disabled: boolean = false,
  loading: boolean = false,
): string => {
  const off = disabled || loading;

  const colors: Record<string, Record<string, string>> = {
    // سبز نعنایی (دکمه‌ی اصلی)
    primary: {
      text: `bg-transparent ${off ? OFF : "cursor-pointer text-primary-500 hover:bg-primary-500/10 active:text-primary-600 active:bg-transparent"}`,
      solid: off
        ? OFF_SOLID
        : "cursor-pointer bg-primary-500 text-on-brand hover:bg-primary-400 active:bg-primary-600 shadow-button",
      outline: `bg-transparent border-[.5px] ${off ? OFF : "cursor-pointer border-primary-500 text-primary-500 hover:bg-primary-500/10 hover:border-primary-400 hover:text-primary-400 active:border-primary-600 active:text-primary-600"}`,
      ghost: `bg-transparent ${off ? OFF : "cursor-pointer text-primary-500 hover:bg-primary-500/10 active:bg-primary-500/20"}`,
      soft: off
        ? OFF_SOFT
        : "cursor-pointer bg-primary-500/15 text-primary-400 hover:bg-primary-500/25",
      link: `bg-transparent ${off ? OFF : "cursor-pointer text-link hover:text-link-hover hover:underline"}`,
      gradient: off
        ? OFF_SOLID
        : "cursor-pointer bg-brand-gradient text-foreground hover:brightness-110 active:brightness-90",
    },
    // بنفش برند
    secondary: {
      text: `bg-transparent ${off ? OFF : "cursor-pointer text-secondary-500 hover:bg-secondary-500/10 active:text-secondary-600 active:bg-transparent"}`,
      solid: off
        ? OFF_SOLID
        : "cursor-pointer bg-secondary-500 text-on-brand hover:bg-secondary-400 active:bg-secondary-600",
      outline: `bg-transparent border-[.5px] ${off ? OFF : "cursor-pointer border-secondary-500 text-secondary-500 hover:bg-secondary-500/10 hover:border-secondary-400 hover:text-secondary-400 active:border-secondary-600 active:text-secondary-600"}`,
      ghost: `bg-transparent ${off ? OFF : "cursor-pointer text-secondary-500 hover:bg-secondary-500/10 active:bg-secondary-500/20"}`,
      soft: off
        ? OFF_SOFT
        : "cursor-pointer bg-secondary-500/15 text-secondary-400 hover:bg-secondary-500/25",
      link: `bg-transparent ${off ? OFF : "cursor-pointer text-secondary-500 hover:text-secondary-400 hover:underline"}`,
      gradient: off
        ? OFF_SOLID
        : "cursor-pointer bg-gradient-to-r from-secondary-400 to-secondary-600 text-on-brand hover:brightness-110 active:brightness-90",
    },
    // خنثی (رنگ متن‌ها و حاشیه‌ها)
    input: {
      text: `bg-transparent ${off ? OFF : "cursor-pointer text-input-800 hover:bg-input-200 active:text-input-900 active:bg-transparent"}`,
      solid: off
        ? OFF_SOLID
        : "cursor-pointer bg-input-200 text-foreground hover:bg-input-300 active:bg-input-100",
      outline: `bg-transparent border-[.5px] ${off ? OFF : "cursor-pointer border-input-500 text-input-700 hover:bg-input-200 hover:border-input-700 active:border-input-800 active:bg-transparent"}`,
      ghost: `bg-transparent ${off ? OFF : "cursor-pointer text-input-600 hover:bg-input-200"}`,
      soft: off
        ? OFF_SOFT
        : "cursor-pointer bg-input-100 text-input-700 hover:bg-input-200",
      link: `bg-transparent ${off ? OFF : "cursor-pointer text-input-600 hover:underline"}`,
      gradient: off
        ? OFF_SOLID
        : "cursor-pointer bg-gradient-to-r from-input-200 to-input-300 text-foreground hover:brightness-110",
    },
    // قرمز
    danger: {
      text: `bg-transparent ${off ? OFF : "cursor-pointer text-error hover:bg-error/10 active:bg-transparent"}`,
      solid: off
        ? OFF_SOLID
        : "cursor-pointer bg-error text-on-brand hover:brightness-90 active:brightness-75",
      outline: `bg-transparent border-[.5px] ${off ? OFF : "cursor-pointer border-error text-error hover:bg-error/10 active:bg-transparent active:brightness-75"}`,
      ghost: `bg-transparent ${off ? OFF : "cursor-pointer text-error hover:bg-error/10"}`,
      soft: off
        ? OFF_SOFT
        : "cursor-pointer bg-error/10 text-error hover:bg-error/20",
      link: `bg-transparent ${off ? OFF : "cursor-pointer text-error hover:underline"}`,
      gradient: off
        ? OFF_SOLID
        : "cursor-pointer bg-gradient-to-r from-error to-error/70 text-on-brand hover:brightness-90",
    },
    // سبز
    success: {
      text: `bg-transparent ${off ? OFF : "cursor-pointer text-success hover:bg-success/10 active:bg-transparent"}`,
      solid: off
        ? OFF_SOLID
        : "cursor-pointer bg-success text-on-brand hover:brightness-90 active:brightness-75",
      outline: `bg-transparent border-[.5px] ${off ? OFF : "cursor-pointer border-success text-success hover:bg-success/10 active:bg-transparent active:brightness-75"}`,
      ghost: `bg-transparent ${off ? OFF : "cursor-pointer text-success hover:bg-success/10"}`,
      soft: off
        ? OFF_SOFT
        : "cursor-pointer bg-success/10 text-success hover:bg-success/20",
      link: `bg-transparent ${off ? OFF : "cursor-pointer text-success hover:underline"}`,
      gradient: off
        ? OFF_SOLID
        : "cursor-pointer bg-gradient-to-r from-success to-success/70 text-on-brand hover:brightness-90",
    },
    // کهربایی (متن تیره روی دکمه‌ی توپر)
    warning: {
      text: `bg-transparent ${off ? OFF : "cursor-pointer text-warning hover:bg-warning/10 active:bg-transparent"}`,
      solid: off
        ? OFF_SOLID
        : "cursor-pointer bg-warning text-on-brand hover:brightness-95 active:brightness-90",
      outline: `bg-transparent border-[.5px] ${off ? OFF : "cursor-pointer border-warning text-foreground hover:bg-warning/10 active:bg-transparent"}`,
      ghost: `bg-transparent ${off ? OFF : "cursor-pointer text-foreground hover:bg-warning/10"}`,
      soft: off
        ? OFF_SOFT
        : "cursor-pointer bg-warning/15 text-foreground hover:bg-warning/25",
      link: `bg-transparent ${off ? OFF : "cursor-pointer text-foreground hover:underline"}`,
      gradient: off
        ? OFF_SOLID
        : "cursor-pointer bg-gradient-to-r from-warning to-warning/70 text-on-brand hover:brightness-95",
    },
    // آبی ملایم (Secondary text)
    info: {
      text: `bg-transparent ${off ? OFF : "cursor-pointer text-foreground-light hover:bg-background-100 active:text-foreground active:bg-transparent"}`,
      solid: off
        ? OFF_SOLID
        : "cursor-pointer bg-foreground-light text-on-brand hover:bg-foreground active:bg-foreground",
      outline: `bg-transparent border-[.5px] ${off ? OFF : "cursor-pointer border-foreground-light text-foreground-light hover:bg-background-100 hover:border-foreground active:border-foreground active:bg-transparent"}`,
      ghost: `bg-transparent ${off ? OFF : "cursor-pointer text-foreground-light hover:bg-background-100"}`,
      soft: off
        ? OFF_SOFT
        : "cursor-pointer bg-background-200 text-foreground-light hover:bg-background-300",
      link: `bg-transparent ${off ? OFF : "cursor-pointer text-foreground-light hover:underline"}`,
      gradient: off
        ? OFF_SOLID
        : "cursor-pointer bg-gradient-to-r from-foreground-light to-foreground text-on-brand hover:brightness-90",
    },
  };

  return colors[color]?.[variant] || colors.primary.solid;
};

export const Button = ({
  children,
  variant = "solid",
  color = "primary",
  size = "md",
  textSize = "md",
  rounded = "md",
  shadow = "none",
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  className = "",
  onClick,
  type = "button",
  ...props
}: ButtonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) => {
  const sizeClasses = {
    xs: "px-2.5 py-1.5 gap-1",
    sm: "px-3 py-2 gap-1.5",
    md: "px-4 py-2.5 gap-2",
    lg: "px-4 py-3 gap-2.5",
    xl: "p-4 gap-3",
    "2xl": "px-7 py-4 gap-3.5",
    "3xl": "px-8 py-5 gap-4",
  };
  const textClasses = {
    xs: "text-xs",
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
    xl: "text-xl",
    "2xl": "text-2xl",
    "3xl": "text-3xl",
  };
  const roundedClasses = {
    none: "rounded-none",
    sm: "rounded-sm",
    md: "rounded-md",
    lg: "rounded-lg",
    xl: "rounded-xl",
    "2xl": "rounded-2xl",
    "3xl": "rounded-3xl",
    full: "rounded-full",
  };
  const shadowClasses = {
    none: "",
    sm: "shadow-sm",
    md: "shadow-md",
    lg: "shadow-lg",
    xl: "shadow-xl",
    "2xl": "shadow-2xl",
    inner: "shadow-inner",
  };

  const buttonClasses = cn(
    "inline-flex items-center justify-center font-medium",
    "transition-all duration-200 focus:outline-none",
    "focus-visible:ring-2 focus-visible:ring-primary-300",
    textClasses[textSize],
    sizeClasses[size],
    roundedClasses[rounded],
    shadowClasses[shadow],
    getVariantClasses(color, variant, disabled, loading),
    fullWidth && "w-full",
    loading && "cursor-wait",
    className,
  );

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={buttonClasses}
      {...props}
    >
      {loading && (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
            fill="none"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {!loading && leftIcon}
      <span className="mb-0.5">{children}</span>
      {!loading && rightIcon}
    </button>
  );
};

interface IconButtonProps extends Omit<
  ButtonProps,
  "children" | "leftIcon" | "rightIcon"
> {
  icon: React.ReactNode;
  label: string;
}

export const IconButton = ({
  icon,
  label,
  size = "lg",
  ...props
}: IconButtonProps) => {
  const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
    xs: "p-1.5",
    sm: "p-2",
    md: "p-2.5",
    lg: "p-2",
    xl: "p-3",
    "2xl": "p-4",
    "3xl": "p-5",
  };

  return (
    <Button
      size={size}
      className={`${sizeClasses[size]} aspect-square p-0`}
      aria-label={label}
      {...props}
    >
      <span className="flex items-center justify-center">{icon}</span>
    </Button>
  );
};

interface ButtonGroupProps {
  children: React.ReactNode;
  direction?: "horizontal" | "vertical";
  className?: string;
}

export const ButtonGroup = ({
  children,
  direction = "horizontal",
  className = "",
}: ButtonGroupProps) => {
  const childrenArray = React.Children.toArray(children);

  return (
    <div
      className={`
        flex
        ${direction === "horizontal" ? "flex-row" : "flex-col"}
        divide-x-0
        ${direction === "horizontal" ? "divide-y-0" : "divide-y"}
        divide-card-border
        border border-card-border
        rounded-lg
        overflow-hidden
        ${className}
      `}
    >
      {React.Children.map(children, (child, index) => {
        if (!React.isValidElement<ButtonProps>(child)) return child;

        return React.cloneElement(child, {
          ...child.props,
          rounded: "none" as const,
          shadow: "none" as const,
          className: `
            ${child.props.className || ""}
            ${index === 0 && direction === "horizontal" ? "rounded-l-lg" : ""}
            ${index === 0 && direction === "vertical" ? "rounded-t-lg" : ""}
            ${index === childrenArray.length - 1 && direction === "horizontal" ? "rounded-r-lg" : ""}
            ${index === childrenArray.length - 1 && direction === "vertical" ? "rounded-b-lg" : ""}
          `,
        });
      })}
    </div>
  );
};

interface FabProps extends Omit<
  ButtonProps,
  "children" | "size" | "rounded" | "shadow"
> {
  icon: React.ReactNode;
  label: string;
  position?: "bottom-right" | "bottom-left" | "top-right" | "top-left";
}

export const Fab = ({
  icon,
  label,
  position = "bottom-right",
  ...props
}: FabProps) => {
  const positions: Record<NonNullable<FabProps["position"]>, string> = {
    "bottom-right": "bottom-6 right-6",
    "bottom-left": "bottom-6 left-6",
    "top-right": "top-6 right-6",
    "top-left": "top-6 left-6",
  };

  return (
    <Button
      {...props}
      size="xl"
      rounded="full"
      shadow="xl"
      className={`
        fixed
        ${positions[position]}
        p-0
        w-14 h-14 z-50
        flex items-center justify-center
        ${props.className || ""}
      `}
    >
      {icon}
      <span className="sr-only">{label}</span>
    </Button>
  );
};

interface ButtonToggleProps {
  isTrue: boolean;
  offPrimaryColor?: string;
  onPrimary?: string;
  offSecoundryColor?: string;
  disabled?: boolean;
  onSecoundryColor?: string;
  onToggle: () => void;
}

export const ButtonToggle = ({
  isTrue,
  offPrimaryColor = "bg-disabled",
  onPrimary = "bg-primary-500",
  disabled = false,
  offSecoundryColor = "bg-foreground",
  onSecoundryColor = "bg-on-brand",
  onToggle,
}: ButtonToggleProps) => {
  return (
    <button
      disabled={disabled}
      className={cn(
        isTrue ? onPrimary : offPrimaryColor,
        "relative flex items-center justify-center disabled:cursor-not-allowed disabled:bg-disabled rounded-full h-8 w-14 transition-colors duration-500 ease-in-out",
      )}
      type="button"
      onClick={onToggle}
    >
      <div
        className={cn(
          disabled && "bg-disabled-text!",
          isTrue ? "translate-x-[50%]" : "translate-x-[-50%]",
          isTrue ? onSecoundryColor : offSecoundryColor,
          "rounded-full w-6 h-6 transition-transform duration-500 ease-in-out",
        )}
      ></div>
    </button>
  );
};
