import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "./card";
import { Text } from "../text";
import { Button } from "../button";

const meta = {
  title: "Components/Card",
  component: Card,
  decorators: [
    (Story) => (
      <View style={{ padding: 16 }}>
        <Story />
      </View>
    ),
  ],
  parameters: {
    notes: `
# Card

A container component for grouping related content with a header, body, and footer.

## Usage

\`\`\`tsx
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@citadel/ui";

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>
    <Text>Content goes here</Text>
  </CardContent>
  <CardFooter>
    <Button label="Action" />
  </CardFooter>
</Card>
\`\`\`
    `,
  },
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Card>
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Card description goes here.</CardDescription>
      </CardHeader>
      <CardContent>
        <Text>This is the card content area.</Text>
      </CardContent>
    </Card>
  ),
};

export const WithFooter: Story = {
  name: "With Footer",
  render: () => (
    <Card>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>You have 3 unread messages.</CardDescription>
      </CardHeader>
      <CardContent>
        <Text>Check your inbox for the latest updates.</Text>
      </CardContent>
      <CardFooter>
        <Button variant="outline" size="sm" label="Dismiss" />
        <View style={{ width: 12 }} />
        <Button size="sm" label="View all" />
      </CardFooter>
    </Card>
  ),
};

export const Minimal: Story = {
  render: () => (
    <Card>
      <CardContent>
        <Text>A simple card with just content.</Text>
      </CardContent>
    </Card>
  ),
};
