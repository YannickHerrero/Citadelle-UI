import { View, ScrollView } from "react-native";
import { Stack } from "expo-router";
import {
  Text,
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@citadel/ui";

export default function CardDemo() {
  return (
    <>
      <Stack.Screen options={{ title: "Card" }} />
      <ScrollView className="flex-1 bg-background">
        <View className="gap-8 p-6">
          {/* Basic Card */}
          <View className="gap-3">
            <Text className="text-lg font-semibold">Basic Card</Text>
            <Card>
              <CardHeader>
                <CardTitle>Card Title</CardTitle>
                <CardDescription>Card description goes here.</CardDescription>
              </CardHeader>
              <CardContent>
                <Text>This is the card content area.</Text>
              </CardContent>
            </Card>
          </View>

          {/* Card with Footer */}
          <View className="gap-3">
            <Text className="text-lg font-semibold">Card with Footer</Text>
            <Card>
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>
                  You have 3 unread messages.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Text>Check your inbox for the latest updates.</Text>
              </CardContent>
              <CardFooter>
                <Button variant="outline" size="sm" label="Dismiss" />
                <View className="w-3" />
                <Button size="sm" label="View all" />
              </CardFooter>
            </Card>
          </View>
        </View>
      </ScrollView>
    </>
  );
}
