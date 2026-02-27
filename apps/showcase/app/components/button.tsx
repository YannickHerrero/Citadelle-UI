import { View, ScrollView, Alert } from "react-native";
import { Stack } from "expo-router";
import { Text, Button } from "@citadel/ui";

export default function ButtonDemo() {
  return (
    <>
      <Stack.Screen options={{ title: "Button" }} />
      <ScrollView className="flex-1 bg-background">
        <View className="gap-8 p-6">
          {/* Variants */}
          <View className="gap-3">
            <Text className="text-lg font-semibold">Variants</Text>
            <Button
              variant="default"
              label="Default"
              onPress={() => Alert.alert("Pressed")}
            />
            <Button variant="secondary" label="Secondary" />
            <Button variant="destructive" label="Destructive" />
            <Button variant="outline" label="Outline" />
            <Button variant="ghost" label="Ghost" />
            <Button variant="link" label="Link" />
          </View>

          {/* Sizes */}
          <View className="gap-3">
            <Text className="text-lg font-semibold">Sizes</Text>
            <Button size="sm" label="Small" />
            <Button size="default" label="Default" />
            <Button size="lg" label="Large" />
          </View>

          {/* States */}
          <View className="gap-3">
            <Text className="text-lg font-semibold">States</Text>
            <Button label="Disabled" disabled />
            <Button variant="outline" label="Disabled Outline" disabled />
          </View>
        </View>
      </ScrollView>
    </>
  );
}
