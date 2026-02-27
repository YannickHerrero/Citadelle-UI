import { View, ScrollView } from "react-native";
import { Stack } from "expo-router";
import { Text } from "@citadel/ui";

export default function TextDemo() {
  return (
    <>
      <Stack.Screen options={{ title: "Text" }} />
      <ScrollView className="flex-1 bg-background">
        <View className="gap-6 p-6">
          <View className="gap-2">
            <Text className="text-xs text-muted-foreground">Extra Small</Text>
            <Text className="text-sm">Small</Text>
            <Text className="text-base">Base (default)</Text>
            <Text className="text-lg">Large</Text>
            <Text className="text-xl">Extra Large</Text>
            <Text className="text-2xl">2XL</Text>
            <Text className="text-3xl font-bold">3XL Bold</Text>
          </View>

          <View className="gap-2">
            <Text className="text-lg font-semibold">Weights</Text>
            <Text className="font-light">Light</Text>
            <Text>Regular</Text>
            <Text className="font-medium">Medium</Text>
            <Text className="font-semibold">Semibold</Text>
            <Text className="font-bold">Bold</Text>
          </View>

          <View className="gap-2">
            <Text className="text-lg font-semibold">Colors</Text>
            <Text className="text-foreground">Foreground</Text>
            <Text className="text-muted-foreground">Muted Foreground</Text>
            <Text className="text-primary">Primary</Text>
            <Text className="text-destructive">Destructive</Text>
          </View>
        </View>
      </ScrollView>
    </>
  );
}
