"use client";

import { cn } from "../../../lib/cn";
import { useState } from "react";

interface SwitchButtonProps {
  id: string;
  firstValueCheck?: boolean;
  size?: "lg" | "xl";
  disabled?: boolean;
  label?: string;
  error?: boolean;
  errorMessage?: string;
  onChange?: (checked: boolean) => void;
}

const inputSizeClasses = {
  lg: "w-10",
  xl: "w-14",
};

const keySizeClasses = {
  lg: "w-4 h-4",
  xl: "w-6 h-6",
};

function SwitchButton({
  id,
  firstValueCheck = false,
  size = "lg",
  disabled = false,
  error,
  errorMessage,
  onChange,
  ...rest
}: SwitchButtonProps) {
  const [value, setValue] = useState<boolean>(firstValueCheck);

  const handleChange = (checked: boolean) => {
    setValue(checked);
    onChange?.(checked);
  };

  const inputClasses = cn(
    "flex transition-all duration-200 items-center rounded-full cursor-pointer p-1",
    value ? "bg-input-700 justify-start" : "bg-neutral-500 justify-end",
    inputSizeClasses[size],
    disabled
      ? "bg-input-400 cursor-not-allowed opacity-60"
      : "hover:bg-neutral-700",
    error && "border border-red-500",
  );

  const keyClasses = cn(
    "block rounded-full transition-transform duration-200",
    keySizeClasses[size],
    disabled ? "bg-neutral-200" : "bg-white",
  );

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2">
        <label htmlFor={id} className={inputClasses}>
          <span className={keyClasses} />
        </label>

        <input
          id={id}
          type="checkbox"
          className="sr-only"
          checked={value}
          onChange={(e) => handleChange(e.target.checked)}
          disabled={disabled}
          {...rest}
        />
      </div>

      {error && errorMessage && (
        <span className="text-xs text-red-500">{errorMessage}</span>
      )}
    </div>
  );
}

export default SwitchButton;