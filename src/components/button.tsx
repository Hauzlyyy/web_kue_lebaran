import type { ComponentProps } from "react";
export type ButtonProps = ComponentProps<"button"> & {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "icon" | "danger";
  loading?: boolean;
};
/** Native button semantics are retained, including form submit and ref support. */
export function Button({ variant, loading = false, disabled, className = "", children, ...props }: ButtonProps) {
  return <button {...props} className={`control ${variant ? `button button-${variant}` : ""} ${className}`.trim()} disabled={disabled || loading} aria-busy={loading || undefined} data-loading={loading || undefined}><span className="control-label">{children}</span>{loading && <span className="control-spinner" aria-hidden="true"/>}</button>;
}
