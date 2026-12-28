import type { FormikProps } from "formik";
import { cn } from "./cn";

export function getFieldProps<T extends object>(
    formik: FormikProps<T>,
    name: Extract<keyof T, string>,
    className?: string
) {
    const error = formik.errors[name];
    const message =
        formik.touched[name] && typeof error === "string" ? error : undefined;

    return {
        id: name,
        name,
        value: formik.values[name] as string,
        onChange: formik.handleChange,
        onBlur: formik.handleBlur,
        error: Boolean(message),
        errorMessage: message,
        className: cn(
            "text-base! text-neutral-900!",
            message
                ? "border-red-500!"
                : "border-rose-100! focus:border-pink-800! focus:ring-4 focus:ring-pink-800/10",
            className
        ),
    };
}