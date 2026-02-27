import React from "react";
import {
  Pressable,
  type PressableProps,
  type ViewStyle,
  type TextStyle,
} from "react-native";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";
import { Text } from "../text";

const buttonVariants = cva(
  "flex-row items-center justify-center rounded-md",
  {
    variants: {
      variant: {
        default: "bg-primary",
        destructive: "bg-destructive",
        outline: "border border-input bg-background",
        secondary: "bg-secondary",
        ghost: "",
        link: "",
      },
      size: {
        default: "h-12 px-5 py-3",
        sm: "h-9 px-3",
        lg: "h-14 px-8",
        icon: "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const buttonTextVariants = cva("text-base font-medium text-center", {
  variants: {
    variant: {
      default: "text-primary-foreground",
      destructive: "text-destructive-foreground",
      outline: "text-foreground",
      secondary: "text-secondary-foreground",
      ghost: "text-foreground",
      link: "text-primary underline",
    },
    size: {
      default: "text-base",
      sm: "text-sm",
      lg: "text-lg",
      icon: "text-base",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

export interface ButtonProps
  extends Omit<PressableProps, "style">,
    VariantProps<typeof buttonVariants> {
  /** Optional custom style override */
  style?: ViewStyle;
  /** Optional custom text style override */
  textStyle?: TextStyle;
  /** Button label text. Alternatively, pass children. */
  label?: string;
  /** Children nodes (takes precedence over label) */
  children?: React.ReactNode;
}

/**
 * A pressable button component with multiple variants and sizes.
 *
 * @example
 * ```tsx
 * <Button variant="default" size="default" label="Press me" />
 * <Button variant="outline" size="sm">
 *   <Text>Custom content</Text>
 * </Button>
 * ```
 */
const Button = React.forwardRef<React.ComponentRef<typeof Pressable>, ButtonProps>(
  ({ className, variant, size, label, children, disabled, ...props }, ref) => {
    return (
      <Pressable
        ref={ref}
        className={cn(
          buttonVariants({ variant, size }),
          disabled && "opacity-50",
          className
        )}
        disabled={disabled}
        role="button"
        {...props}
      >
        {children ??
          (label ? (
            <Text
              className={cn(buttonTextVariants({ variant, size }))}
            >
              {label}
            </Text>
          ) : null)}
      </Pressable>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants, buttonTextVariants };
