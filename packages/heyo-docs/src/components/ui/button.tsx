import {
  Button as HeyoButton,
  type ButtonProps,
} from "@heyo-sh/heyo-ui/components/button";
import type { ButtonVariant } from "./button-variants";

/** Preserve the public MDX/header button API over heyo-ui's size and shape. */
export function Button({
  variant = "primary",
  size = "default",
  ...props
}: Omit<ButtonProps, "size" | "variant"> & {
  size?: "default" | "xs" | "sm" | "lg";
  variant?: ButtonVariant;
}) {
  return (
    <HeyoButton
      {...props}
      shape={variant === "icon" ? "square" : props.shape}
      size={size === "default" ? "base" : size}
      variant={variant === "icon" ? "ghost" : variant}
    />
  );
}
