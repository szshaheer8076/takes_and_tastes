import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useRouter } from "expo-router";
import { useAuth } from "@/hooks/use-auth";
import { trpc } from "@/lib/trpc";

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout, loading } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Fetch user orders
  const { data: orders = [], isLoading: ordersLoading } = trpc.orders.list.useQuery();

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
      router.replace("/");
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  const handleEditProfile = () => {
    router.push("/edit-profile");
  };

  if (loading) {
    return (
      <ScreenContainer className="justify-center items-center">
        <ActivityIndicator size="large" color="#FF6B35" />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        {/* User Info Card */}
        <View className="bg-primary rounded-lg p-6 mb-6 gap-4">
          <View className="items-center">
            <View className="w-16 h-16 rounded-full bg-white bg-opacity-20 justify-center items-center mb-3">
              <Text className="text-4xl">👤</Text>
            </View>
            <Text className="text-2xl font-bold text-white">{user?.name || "User"}</Text>
            <Text className="text-white text-opacity-80">{user?.email || "No email"}</Text>
          </View>

          <TouchableOpacity
            className="bg-white rounded-lg py-3 items-center"
            onPress={handleEditProfile}
            activeOpacity={0.8}
          >
            <Text className="text-primary font-semibold">Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Order History Section */}
        <View className="mb-6">
          <Text className="text-2xl font-bold text-foreground mb-4">Order History</Text>

          {ordersLoading ? (
            <View className="justify-center items-center py-8">
              <ActivityIndicator size="large" color="#FF6B35" />
            </View>
          ) : orders.length > 0 ? (
            <View className="gap-3">
              {orders.map((order: any) => (
                <TouchableOpacity
                  key={order.id}
                  className="bg-surface rounded-lg p-4 border border-border"
                  activeOpacity={0.7}
                >
                  <View className="flex-row justify-between items-start mb-2">
                    <View>
                      <Text className="text-foreground font-semibold">Order #{order.id}</Text>
                      <Text className="text-muted text-sm mt-1">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </Text>
                    </View>
                    <View className="items-end">
                      <Text className="text-primary font-bold">Rs. {order.totalPrice}</Text>
                      <Text className="text-success text-sm font-semibold capitalize mt-1">
                        {order.status}
                      </Text>
                    </View>
                  </View>
                  <View className="border-t border-border pt-2 mt-2">
                    <Text className="text-muted text-sm">{order.items}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            <View className="bg-surface rounded-lg p-6 border border-border items-center">
              <Text className="text-5xl mb-2">📋</Text>
              <Text className="text-foreground font-semibold">No Orders Yet</Text>
              <Text className="text-muted text-center text-sm mt-2">
                Start ordering from your favorite restaurants!
              </Text>
              <TouchableOpacity
                className="bg-primary rounded-lg px-6 py-2 mt-4"
                onPress={() => router.push("/(tabs)")}
                activeOpacity={0.8}
              >
                <Text className="text-white font-semibold">Browse Restaurants</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Account Settings */}
        <View className="gap-2 mb-6">
          <Text className="text-lg font-semibold text-foreground mb-3">Account</Text>

          <TouchableOpacity
            className="bg-surface rounded-lg p-4 border border-border flex-row justify-between items-center"
            activeOpacity={0.7}
          >
            <Text className="text-foreground font-semibold">Notifications</Text>
            <Text className="text-muted">🔔</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-surface rounded-lg p-4 border border-border flex-row justify-between items-center"
            activeOpacity={0.7}
          >
            <Text className="text-foreground font-semibold">Help & Support</Text>
            <Text className="text-muted">❓</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-surface rounded-lg p-4 border border-border flex-row justify-between items-center"
            activeOpacity={0.7}
          >
            <Text className="text-foreground font-semibold">About</Text>
            <Text className="text-muted">ℹ️</Text>
          </TouchableOpacity>
        </View>

        {/* Logout Button */}
        <TouchableOpacity
          className="bg-error rounded-lg py-4 items-center mb-4"
          onPress={handleLogout}
          disabled={isLoggingOut}
          activeOpacity={0.8}
        >
          {isLoggingOut ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text className="text-white font-semibold text-base">Logout</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </ScreenContainer>
  );
}
