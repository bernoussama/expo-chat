import { Link } from "expo-router";
import React from "react";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Page() {
  return (
    <SafeAreaView className="flex flex-1 items-center justify-center">
      <Text className="text-5xl text-black">Hello Expo</Text>
    </SafeAreaView>
  );
}

