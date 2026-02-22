import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useRouter } from "expo-router";

export default function OrderSuccessScreen() {
  const router = useRouter();

  const handleBackHome = () => {
    router.replace("/(tabs)");
  };

  const handleViewOrders = () => {
    router.push("/profile");
  };

  return (
    <ScreenContainer className="bg-background justify-center items-center px-6">
      <View className="items-center gap-6">
        {/* Success Icon */}
        <View className="w-24 h-24 rounded-full bg-success bg-opacity-20 justify-center items-center">
          <Text className="text-6xl">✓</Text>
        </View>

        {/* Success Message */}
        <View className="items-center gap-2">
          <Text className="text-3xl font-bold text-foreground">Order Placed!</Text>
          <Text className="text-muted text-center text-base">
            Your order has been successfully placed and is being prepared.
          </Text>
        </View>

        {/* Order Details */}
        <View className="bg-surface rounded-lg p-6 w-full border border-border gap-4">
          <View className="items-center">
            <Text className="text-muted text-sm mb-1">Order ID</Text>
            <Text className="text-2xl font-bold text-foreground">#ORD-2024-001</Text>
          </View>

          <View className="border-t border-border pt-4">
            <View className="flex-row justify-between mb-3">
              <Text className="text-muted">Estimated Delivery</Text>
              <Text className="text-foreground font-semibold">30-45 mins</Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-muted">Status</Text>
              <Text className="text-success font-semibold">Confirmed</Text>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View className="gap-3 w-full mt-4">
          <TouchableOpacity
            className="bg-primary rounded-lg py-4 items-center"
            onPress={handleViewOrders}
            activeOpacity={0.8}
          >
            <Text className="text-white font-semibold text-base">View Order History</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-surface border border-border rounded-lg py-4 items-center"
            onPress={handleBackHome}
            activeOpacity={0.8}
          >
            <Text className="text-primary font-semibold text-base">Back to Home</Text>
          </TouchableOpacity>
        </View>

        {/* Info Message */}
        <View className="bg-primary bg-opacity-10 rounded-lg p-4 w-full">
          <Text className="text-foreground text-sm">
            💡 You'll receive a notification when your order is on the way. You can track your order
            from the order history.
          </Text>
        </View>
      </View>
    </ScreenContainer>
  );
}
