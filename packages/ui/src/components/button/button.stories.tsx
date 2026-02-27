import type { Meta, StoryObj } from "@storybook/react-native";
import { fn } from "storybook/test";

import { Button } from "./button";

const meta = {
  title: "Components/Button",
  component: Button,
  args: {
    label: "Button",
    onPress: fn(),
  },
  argTypes: {
    variant: {
      options: [
        "default",
        "secondary",
        "destructive",
        "outline",
        "ghost",
        "link",
      ],
      control: { type: "select" },
    },
    size: {
      options: ["default", "sm", "lg", "icon"],
      control: { type: "select" },
    },
    disabled: {
      control: { type: "boolean" },
    },
  },
  parameters: {
    notes: `
# Button

A pressable button component with multiple style variants and sizes.

## Usage

\`\`\`tsx
import { Button } from "@citadel/ui";

<Button variant="default" label="Press me" onPress={() => {}} />
\`\`\`

## Variants
- **default** — Primary action
- **secondary** — Secondary action
- **destructive** — Dangerous/delete actions
- **outline** — Bordered, transparent background
- **ghost** — No background or border
- **link** — Styled as a text link
    `,
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: "default",
    label: "Default",
  },
};

export const Secondary: Story = {
  args: {
    variant: "secondary",
    label: "Secondary",
  },
};

export const Destructive: Story = {
  args: {
    variant: "destructive",
    label: "Destructive",
  },
};

export const Outline: Story = {
  args: {
    variant: "outline",
    label: "Outline",
  },
};

export const Ghost: Story = {
  args: {
    variant: "ghost",
    label: "Ghost",
  },
};

export const Link: Story = {
  args: {
    variant: "link",
    label: "Link",
  },
};

export const Small: Story = {
  args: {
    size: "sm",
    label: "Small",
  },
};

export const Large: Story = {
  args: {
    size: "lg",
    label: "Large",
  },
};

export const Disabled: Story = {
  args: {
    label: "Disabled",
    disabled: true,
  },
};
