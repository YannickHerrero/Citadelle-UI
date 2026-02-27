import React from "react";
import { Text as RNText, type TextProps as RNTextProps } from "react-native";

import { cn } from "../../lib/utils";

export interface TextProps extends RNTextProps {
  /** Additional NativeWind class names */
  className?: string;
}

/**
 * Styled Text component that integrates with NativeWind.
 * Applies base foreground color and font settings.
 *
 * @example
 * ```tsx
 * <Text className="text-lg font-bold">Hello</Text>
 * ```
 */
const Text = React.forwardRef<React.ComponentRef<typeof RNText>, TextProps>(
  ({ className, ...props }, ref) => {
    return (
      <RNText
        ref={ref}
        className={cn("text-base text-foreground", className)}
        {...props}
      />
    );
  }
);

Text.displayName = "Text";

export { Text };
