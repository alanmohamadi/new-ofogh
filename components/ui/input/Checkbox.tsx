"use client";;
import { cn } from "../../../lib/cn";

interface CustomCheckboxProps {
  checked?: boolean;
  indeterminate?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  LableClassName?: string;
  className?: string;
}

export function CustomCheckbox({
  checked = false,
  indeterminate = false,
  onChange,
  label,
  disabled = false,
  LableClassName,
  className,
}: CustomCheckboxProps) {
  // ✅ بدون state داخلی - کاملاً controlled
  const handleChange = () => {
    if (!disabled) {
      onChange?.(!checked);
    }
  };

  const showAsActive = checked || indeterminate;

  return (
    <label
      className={cn(
        "inline-flex items-center gap-3 cursor-pointer select-none",
        disabled && "opacity-80 cursor-not-allowed",
        className
      )}
    >
      <div
        onClick={handleChange}
        className={cn(
          "w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-200",
          showAsActive
            ? "bg-input-500 border-input-600"
            : "bg-white border-gray-400 hover:border-input-500",
          disabled && "bg-gray-200 border-gray-400"
        )}
      >
        {checked && !indeterminate && (
          <svg
            className="w-3.5 h-3.5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        )}

        {indeterminate && (
          <span className="w-2.5 h-0.5 bg-white rounded-full" />
        )}
      </div>

      {label && (
        <span
          className={cn(
            "text-base font-medium transition-colors duration-200",
            showAsActive ? "text-input-600" : "text-gray-800",
            disabled && "text-gray-400",
            LableClassName
          )}
        >
          {label}
        </span>
      )}
    </label>
  );
}