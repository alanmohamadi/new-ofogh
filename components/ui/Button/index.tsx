import { cn } from "../../../lib/cn";
import React from "react";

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
const getVariantClasses = (
  color: string = "primary",
  variant: string = "solid",
  disabled: boolean = false,
  loading: boolean = false,
): string => {
  const colors: any = {
    primary: {
      text: `bg-transparent ${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer text-primary-800 hover:bg-primary-50 active:text-primary-900"}`,
      solid: `${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300 bg-input-100" : "cursor-pointer bg-primary-600 text-background hover:bg-primary-700 active:bg-primary-800"}`,
      outline: `bg-transparent border ${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer border-primary-600 text-primary-800 hover:bg-primary-50 hover:border-primary-700 active:border-primary-800"}`,
      ghost: `bg-transparent ${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer text-primary-700 hover:bg-primary-50"}`,
      soft: `${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300 bg-input-100" : "cursor-pointer bg-primary-100 text-primary-800 hover:bg-primary-200"}`,
      link: `bg-transparent ${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer text-primary-700 hover:underline"}`,
      gradient: `${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer bg-gradient-to-r from-primary-500 to-primary-700 text-white hover:from-primary-600 hover:to-primary-800"}`,
    },

    secondary: {
      text: `bg-transparent ${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer text-secondary-700 hover:bg-secondary-50 active:text-secondary-800"}`,
      solid: `${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300 bg-input-100" : "cursor-pointer bg-secondary-500 text-white hover:bg-secondary-600 active:bg-secondary-700"}`,
      outline: `bg-transparent border-3 ${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer border-secondary-600 text-secondary-700 hover:bg-secondary-50 hover:border-secondary-700 active:border-secondary-800"}`,
      ghost: `bg-transparent ${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer text-secondary-700 hover:bg-secondary-50"}`,
      soft: `${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300 bg-input-100" : "cursor-pointer bg-secondary-100 text-secondary-800 hover:bg-secondary-200"}`,
      link: `bg-transparent ${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer text-secondary-700 hover:underline"}`,
      gradient: `${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer bg-gradient-to-r from-secondary-500 to-secondary-700 text-white hover:from-secondary-600 hover:to-secondary-800"}`,
    },

    input: {
      text: `bg-transparent ${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer text-input-800 hover:bg-input-100 active:text-input-900"}`,
      solid: `${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300 bg-input-100" : "cursor-pointer bg-input-800 text-white hover:bg-input-900 active:bg-input-950"}`,
      outline: `bg-transparent border ${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer border-input-600 text-input-800 hover:bg-input-100 hover:border-input-700 active:border-input-800"}`,
      ghost: `bg-transparent ${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer text-input-700 hover:bg-input-100"}`,
      soft: `${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300 bg-input-100" : "cursor-pointer bg-input-200 text-input-800 hover:bg-input-300"}`,
      link: `bg-transparent ${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer text-input-800 hover:underline"}`,
      gradient: `${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer bg-gradient-to-r from-input-700 to-input-900 text-white hover:from-input-800 hover:to-input-950"}`,
    },

    danger: {
      text: `bg-transparent ${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer text-error hover:bg-error/10 active:bg-transparent"}`,
      solid: `${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300 bg-input-100" : "cursor-pointer bg-error text-white hover:brightness-90 active:brightness-75"}`,
      outline: `bg-transparent border ${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer border-error text-error hover:bg-error/10 hover:brightness-90 active:bg-transparent"}`,
      ghost: `bg-transparent ${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer text-error hover:bg-error/10"}`,
      soft: `${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300 bg-input-100" : "cursor-pointer bg-error/10 text-error hover:bg-error/20"}`,
      link: `bg-transparent ${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer text-error hover:underline"}`,
      gradient: `${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer bg-gradient-to-r from-error to-red-700 text-white hover:brightness-90"}`,
    },

    success: {
      text: `bg-transparent ${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer text-success hover:bg-success/10 active:bg-transparent"}`,
      solid: `${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300 bg-input-100" : "cursor-pointer bg-success text-white hover:brightness-90 active:brightness-75"}`,
      outline: `bg-transparent border ${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer border-success text-success hover:bg-success/10 active:bg-transparent"}`,
      ghost: `bg-transparent ${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer text-success hover:bg-success/10"}`,
      soft: `${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300 bg-input-100" : "cursor-pointer bg-success/10 text-success hover:bg-success/20"}`,
      link: `bg-transparent ${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer text-success hover:underline"}`,
      gradient: `${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer bg-gradient-to-r from-success to-green-700 text-white hover:brightness-90"}`,
    },

    warning: {
      text: `bg-transparent ${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer text-warning hover:bg-warning/10 active:bg-transparent"}`,
      solid: `${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300 bg-input-100" : "cursor-pointer bg-amber-600 text-white hover:bg-amber-700 active:bg-amber-800"}`,
      outline: `bg-transparent border ${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer border-amber-600 text-amber-700 hover:bg-warning/10 hover:border-amber-700"}`,
      ghost: `bg-transparent ${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer text-amber-700 hover:bg-warning/10"}`,
      soft: `${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300 bg-input-100" : "cursor-pointer bg-warning/10 text-amber-700 hover:bg-warning/20"}`,
      link: `bg-transparent ${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer text-amber-700 hover:underline"}`,
      gradient: `${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer bg-gradient-to-r from-amber-500 to-amber-700 text-white hover:brightness-90"}`,
    },

    info: {
      text: `bg-transparent ${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer text-info hover:bg-info/10 active:bg-transparent"}`,
      solid: `${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300 bg-input-100" : "cursor-pointer bg-teal-700 text-white hover:bg-teal-800 active:bg-teal-900"}`,
      outline: `bg-transparent border ${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer border-info text-info hover:bg-info/10 hover:brightness-90"}`,
      ghost: `bg-transparent ${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer text-info hover:bg-info/10"}`,
      soft: `${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300 bg-input-100" : "cursor-pointer bg-info/10 text-info hover:bg-info/20"}`,
      link: `bg-transparent ${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer text-info hover:underline"}`,
      gradient: `${disabled || loading ? "cursor-not-allowed border-input-300 text-input-300" : "cursor-pointer bg-gradient-to-r from-teal-600 to-teal-800 text-white hover:brightness-90"}`,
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
    md: "xl:px-4 px-2 lg:py-2.5 py-1 xl:gap-2 gap-1",
    lg: "px-4 py-3 gap-2.5",
    xl: "p-4 gap-3",
    "2xl": "px-7 py-4 gap-3.5",
    "3xl": "lg:px-8 px-3 lg:py-5 py-3 lg:gap-4 gap-2",
  };
  const textClasses = {
    xs: " text-xs",
    sm: " text-sm",
    md: " xl:text-base text-xs",
    lg: " text-lg",
    xl: " text-xl",
    "2xl": " text-2xl",
    "3xl": "lg:text-3xl text-xl",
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
    textClasses[textSize],
    sizeClasses[size],
    roundedClasses[rounded],
    shadowClasses[shadow],
    getVariantClasses(color, variant, disabled, loading),
    fullWidth ? "w-full" : "",
    loading ? "cursor-wait" : "",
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
  offPrimaryColor = "bg-secondary-700",
  onPrimary = "bg-primary-500",
  disabled = false,
  offSecoundryColor = "bg-card",
  onSecoundryColor = "bg-card",

  onToggle,
}: ButtonToggleProps) => {
  return (
    <button
      disabled={disabled}
      className={cn(
        isTrue ? onPrimary : offPrimaryColor,
        "relative flex items-center justify-center disabled:cursor-not-allowed disabled:bg-input-300 rounded-full h-8 w-14 transition-colors duration-500 ease-in-out",
      )}
      type="button"
      onClick={onToggle}
    >
      <div
        className={cn(
          disabled && "bg-input-200!",
          isTrue ? "translate-x-[50%]" : "translate-x-[-50%]",
          isTrue ? onSecoundryColor : offSecoundryColor,
          "rounded-full w-6 h-6 transition-transform duration-500 ease-in-out",
        )}
      ></div>
    </button>
  );
};
