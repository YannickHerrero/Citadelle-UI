import { View, ScrollView } from "react-native";
import { Link } from "expo-router";
import { Text, Button } from "@citadel/ui";

export default function HomeScreen() {
  return (
    <ScrollView className="flex-1 bg-background">
      <View className="flex-1 items-center justify-center gap-6 p-6 pt-12">
        <Text className="text-3xl font-bold text-foreground">
          Citadel UI
        </Text>
        <Text className="text-base text-muted-foreground text-center">
          A component library for React Native / Expo with the Tailwind + shadcn
          philosophy.
        </Text>

        <View className="w-full gap-3 mt-6">
          <Text className="text-lg font-semibold text-foreground">
            Components
          </Text>

          <Link href="/components/button" asChild>
            <Button variant="outline" label="Button" />
          </Link>

          <Link href="/components/card" asChild>
            <Button variant="outline" label="Card" />
          </Link>

          <Link href="/components/text" asChild>
            <Button variant="outline" label="Text" />
          </Link>
        </View>

        <View className="w-full gap-3 mt-6">
          <Text className="text-lg font-semibold text-foreground">
            Tools
          </Text>
          <Link href="/storybook" asChild>
            <Button variant="secondary" label="Open Storybook" />
          </Link>
        </View>
      </View>
    </ScrollView>
  );
}
