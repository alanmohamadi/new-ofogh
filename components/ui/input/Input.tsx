
"use client";
import * as React from "react";
import { cn } from "../../../lib/cn";

export type InputVariant =
  | "default"
  | "outline"
  | "filled"
  | "floating"
  | "minimal"
  | "glass"
  | "modern"
  | "rounded";

export type InputSize = "lg" | "xl";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: InputVariant;
  inputSize?: InputSize;
  BlueLabel?: boolean;
  ref?: any;
  error?: boolean;
  success?: boolean;
  disabled?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  label?: string;
  helperText?: string;
  errorMessage?: string;
  fullWidth?: boolean;
  rounded?: "none" | "sm" | "md" | "lg" | "xl" | "full";
  shadow?: "none" | "sm" | "md" | "lg" | "xl" | "inner";
  focusRing?: boolean;
  transition?: boolean;
  isPrice?: boolean;
  field?: any;
  form?: any;
}

const sizeClasses: Record<InputSize, string> = {
  lg: "h-12 px-4 text-base",
  xl: "h-14 px-4 text-lg",
};

const roundedClasses = {
  none: "rounded-none",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  full: "rounded-full",
};

const shadowClasses = {
  none: "",
  sm: "shadow-sm",
  md: "shadow-md",
  lg: "shadow-lg",
  xl: "shadow-xl",
  inner: "shadow-inner",
};

const toEnglishNumber = (str: string): string => {
  const persianNumbers: any = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  const arabicNumbers: any = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

  let result = str;
  for (let i = 0; i < 10; i++) {
    result = result.replace(new RegExp(persianNumbers[i], 'g'), String(i));
    result = result.replace(new RegExp(arabicNumbers[i], 'g'), String(i));
  }
  return result;
};

const formatPrice = (value: string | number | undefined): string => {
  if (!value && value !== 0) return "";
  const numbers = toEnglishNumber(String(value)).replace(/\D/g, "");
  if (!numbers) return "";

  const num = parseInt(numbers, 10);
  if (isNaN(num)) return "";

  return new Intl.NumberFormat("fa-IR").format(num);
};

export function Input({
  className,
  BlueLabel = false,
  type = "text",
  variant = "outline",
  inputSize = "lg",
  error = false,
  success = false,
  disabled = false,
  loading = false,
  leftIcon,
  rightIcon,
  label,
  helperText,
  errorMessage,
  fullWidth = true,
  rounded = "lg",
  shadow = "none",
  focusRing = false,
  transition = true,
  id,
  value,
  onChange,
  isPrice = false,
  field,
  form,
  ...rest
}: InputProps) {
  const inputId = id || React.useId();

  const actualValue = field?.value ?? value;
  const actualOnChange = field?.onChange ?? onChange;
  const actualOnBlur = field?.onBlur;

  const [displayValue, setDisplayValue] = React.useState<string>(() => {
    if (isPrice && actualValue) {
      return formatPrice(actualValue);
    }
    return String(actualValue || "");
  });

  const isInternalChange = React.useRef(false);

  React.useEffect(() => {
    if (!isInternalChange.current) {
      if (isPrice && actualValue !== undefined && actualValue !== null) {
        setDisplayValue(formatPrice(actualValue));
      } else if (!isPrice) {
        setDisplayValue(String(actualValue || ""));
      }
    }
    isInternalChange.current = false;
  }, [actualValue, isPrice]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let newValue = e.target.value;

    if (isPrice) {
      const englishNumbers = toEnglishNumber(newValue);
      const numbersOnly = englishNumbers.replace(/[^\d]/g, "");

      if (numbersOnly === "") {
        setDisplayValue("");
        isInternalChange.current = true;

        const syntheticEvent = {
          ...e,
          target: { ...e.target, value: "" },
        };

        if (actualOnChange) {
          actualOnChange(syntheticEvent);
        }
        return;
      }

      const formattedValue = formatPrice(numbersOnly);
      setDisplayValue(formattedValue);
      isInternalChange.current = true;

      const syntheticEvent = {
        ...e,
        target: {
          ...e.target,
          name: field?.name || rest.name,
          value: numbersOnly,
        },
      };

      if (actualOnChange) {
        actualOnChange(syntheticEvent);
      }
    } else {
      setDisplayValue(newValue);
      isInternalChange.current = true;

      if (actualOnChange) {
        actualOnChange(e);
      }
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    if (actualOnBlur) {
      actualOnBlur(e);
    }
  };

  const variantClasses: Record<InputVariant, string> = {
    default: "bg-card border border-input-300 text-input-900",
    outline: `bg-transparent border-[.5px] ${disabled ? "border-input-300 text-input-300 cursor-not-allowed" : "border-input-600 text-input-600 hover:border-input-600 hover:bg-input-50 hover:text-input-700 focus:border-input-600 focus:text-input-700"}`,
    filled: "bg-input-50 border border-input-200 text-input-900 hover:bg-input-100",
    floating: ` bg-card border border-input-50  ${disabled ? "border-input-300 text-input-300 cursor-not-allowed" : "border-input-400 text-input-600  focus:border-input-600 focus:text-input-700"} peer`,
    minimal: "bg-transparent border-b-2 border-input-300 text-input-900 rounded-none",
    glass: "bg-card/20 backdrop-blur-sm border border-card/30 text-input-900",
    modern: "bg-card border-l-4 border-primary-500 text-input-900",
    rounded: "bg-card border border-input-300 text-input-900 rounded-full",
  };

  const baseClasses = cn(
    "flex items-center min-w-0 outline-none",
    variantClasses[variant],
    sizeClasses[inputSize],
    roundedClasses[rounded],
    shadowClasses[shadow],
    focusRing && "focus:ring-2 focus:ring-primary-500 focus:border-primary-500",
    transition && "transition-all duration-200",
    error && "border-error focus:border-error focus:ring-error",
    success && "border-success focus:border-success focus:ring-success",
    fullWidth && "w-full",
    loading && "animate-pulse bg-input-200",
    className
  );

  const hasValueState = React.useMemo(() => {
    if (isPrice) {
      return !!displayValue && displayValue !== "";
    }
    return !!actualValue;
  }, [displayValue, actualValue, isPrice]);

  const floatingLabelClasses = cn(
    `absolute ${rightIcon ? "mr-5" : ""} ${disabled ? "text-input-300" : ""} right-4 -top-[8px] text-xs text-input-400 transition-all duration-200 origin-[0] pointer-events-none bg-card px-1 ${error ? "text-error" : ""}`,
    !hasValueState && "peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:bg-transparent peer-placeholder-shown:text-input-500",
    `peer-focus:top-2 peer-focus:-translate-y-4 peer-focus:bg-card peer-focus:text-xs ${BlueLabel ? "peer-focus:text-primary-600" : "peer-focus:text-foreground"}`,
    error && "peer-focus:text-error"
  );

  const renderInput = () => (
    <div className={cn("relative", fullWidth && "w-full")}>
      {variant !== "floating" && label && (
        <label
          htmlFor={inputId}
          className={cn(
            "text-sm font-medium block",
            error ? "text-error" : "text-input-700"
          )}
        >
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        {leftIcon && (
          <div className="absolute left-3 text-input-500 z-20 flex items-center pointer-events-none">
            {leftIcon}
          </div>
        )}

        <input
          id={inputId}
          type={type}
          value={displayValue}
          onChange={handleChange}
          onBlur={handleBlur}
          className={cn(
            baseClasses,
            leftIcon && "pl-10",
            rightIcon && "pr-10",
            variant === "minimal" && "px-0",
          )}
          disabled={disabled || loading}
          placeholder={variant === "floating" ? " " : rest.placeholder}
          {...rest}
        />

        {variant === "floating" && label && (
          <label htmlFor={inputId} className={floatingLabelClasses}>
            {label}
          </label>
        )}

        {rightIcon && (
          <div className="absolute right-3 z-20 flex items-center pointer-events-none">
            {rightIcon}
          </div>
        )}

        {loading && (
          <div className="absolute right-3 z-20">
            <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary-500 border-t-transparent"></div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className={cn("flex flex-col gap-1", fullWidth && "w-full")}>
      {renderInput()}
      {(helperText || errorMessage) && (
        <p className={cn("text-xs mt-1", error ? "text-error" : "text-input-500")}>
          {error ? errorMessage : helperText}
        </p>
      )}
    </div>
  );
}