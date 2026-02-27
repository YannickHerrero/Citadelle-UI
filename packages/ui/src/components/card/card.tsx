import React from "react";
import { View, type ViewProps } from "react-native";

import { cn } from "../../lib/utils";
import { Text, type TextProps } from "../text";

// ---------------------------------------------------------------------------
// Card
// ---------------------------------------------------------------------------

export interface CardProps extends ViewProps {
  className?: string;
}

const Card = React.forwardRef<React.ComponentRef<typeof View>, CardProps>(
  ({ className, ...props }, ref) => (
    <View
      ref={ref}
      className={cn(
        "rounded-lg border border-border bg-card shadow-sm",
        className
      )}
      {...props}
    />
  )
);
Card.displayName = "Card";

// ---------------------------------------------------------------------------
// CardHeader
// ---------------------------------------------------------------------------

export interface CardHeaderProps extends ViewProps {
  className?: string;
}

const CardHeader = React.forwardRef<
  React.ComponentRef<typeof View>,
  CardHeaderProps
>(({ className, ...props }, ref) => (
  <View
    ref={ref}
    className={cn("flex flex-col gap-1.5 p-6", className)}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

// ---------------------------------------------------------------------------
// CardTitle
// ---------------------------------------------------------------------------

export interface CardTitleProps extends TextProps {}

const CardTitle = React.forwardRef<
  React.ComponentRef<typeof Text>,
  CardTitleProps
>(({ className, ...props }, ref) => (
  <Text
    ref={ref}
    className={cn("text-2xl font-semibold leading-none text-card-foreground", className)}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

// ---------------------------------------------------------------------------
// CardDescription
// ---------------------------------------------------------------------------

export interface CardDescriptionProps extends TextProps {}

const CardDescription = React.forwardRef<
  React.ComponentRef<typeof Text>,
  CardDescriptionProps
>(({ className, ...props }, ref) => (
  <Text
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

// ---------------------------------------------------------------------------
// CardContent
// ---------------------------------------------------------------------------

export interface CardContentProps extends ViewProps {
  className?: string;
}

const CardContent = React.forwardRef<
  React.ComponentRef<typeof View>,
  CardContentProps
>(({ className, ...props }, ref) => (
  <View ref={ref} className={cn("p-6 pt-0", className)} {...props} />
));
CardContent.displayName = "CardContent";

// ---------------------------------------------------------------------------
// CardFooter
// ---------------------------------------------------------------------------

export interface CardFooterProps extends ViewProps {
  className?: string;
}

const CardFooter = React.forwardRef<
  React.ComponentRef<typeof View>,
  CardFooterProps
>(({ className, ...props }, ref) => (
  <View
    ref={ref}
    className={cn("flex flex-row items-center p-6 pt-0", className)}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };
