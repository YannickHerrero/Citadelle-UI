import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";

import { Text } from "./text";

const meta = {
  title: "Components/Text",
  component: Text,
  args: {
    children: "The quick brown fox jumps over the lazy dog.",
  },
  argTypes: {
    className: {
      control: { type: "text" },
      description: "NativeWind class names",
    },
  },
  parameters: {
    notes: `
# Text

A styled text component that integrates with NativeWind. Applies base foreground color automatically.

## Usage

\`\`\`tsx
import { Text } from "@citadel/ui";

<Text className="text-lg font-bold">Hello</Text>
<Text className="text-muted-foreground">Subtle text</Text>
\`\`\`
    `,
  },
} satisfies Meta<typeof Text>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: () => (
    <View style={{ gap: 8 }}>
      <Text className="text-xs">Extra Small (xs)</Text>
      <Text className="text-sm">Small (sm)</Text>
      <Text className="text-base">Base (default)</Text>
      <Text className="text-lg">Large (lg)</Text>
      <Text className="text-xl">Extra Large (xl)</Text>
      <Text className="text-2xl">2XL</Text>
      <Text className="text-3xl">3XL</Text>
    </View>
  ),
};

export const Weights: Story = {
  render: () => (
    <View style={{ gap: 8 }}>
      <Text className="font-light">Light</Text>
      <Text>Regular</Text>
      <Text className="font-medium">Medium</Text>
      <Text className="font-semibold">Semibold</Text>
      <Text className="font-bold">Bold</Text>
    </View>
  ),
};

export const Colors: Story = {
  render: () => (
    <View style={{ gap: 8 }}>
      <Text className="text-foreground">Foreground</Text>
      <Text className="text-muted-foreground">Muted Foreground</Text>
      <Text className="text-primary">Primary</Text>
      <Text className="text-destructive">Destructive</Text>
    </View>
  ),
};
