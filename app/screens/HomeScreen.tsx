import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, ActivityIndicator, RefreshControl } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useRouter } from "expo-router";
import { trpc } from "@/lib/trpc";

interface Restaurant {
  id: number;
  name: string;
  description: string | null;
  logo: string | null;
  rating: number | null;
  deliveryTime: number | null;
  deliveryFee: number | null;
}

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  // Fetch restaurants using tRPC
  const { data: restaurants = [], isLoading, refetch } = trpc.restaurants.list.useQuery();

  const filteredRestaurants = restaurants.filter((restaurant: Restaurant) =>
    restaurant.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  const handleRestaurantPress = (restaurantId: number) => {
    router.push({
      pathname: "/restaurant-details",
      params: { id: restaurantId },
    });
  };

  const renderRestaurantCard = ({ item }: { item: Restaurant }) => (
    <TouchableOpacity
      className="bg-surface rounded-lg p-4 mb-4 border border-border"
      onPress={() => handleRestaurantPress(item.id)}
      activeOpacity={0.7}
    >
      {/* Restaurant Logo */}
      {item.logo && (
        <View className="w-full h-32 bg-gray-200 rounded-lg mb-3 justify-center items-center">
          <Text className="text-gray-500">🍔</Text>
        </View>
      )}

      {/* Restaurant Info */}
      <View className="gap-2">
        <Text className="text-lg font-semibold text-foreground">{item.name}</Text>
        {item.description && (
          <Text className="text-sm text-muted" numberOfLines={2}>
            {item.description}
          </Text>
        )}

        {/* Rating and Delivery Info */}
        <View className="flex-row justify-between items-center mt-2">
          <View className="flex-row items-center gap-2">
            <Text className="text-yellow-500">⭐</Text>
            <Text className="text-foreground font-semibold">{item.rating || "4.5"}</Text>
          </View>
          <View className="flex-row items-center gap-2">
            <Text className="text-muted text-sm">⏱ {item.deliveryTime} mins</Text>
          </View>
        </View>

        {/* Delivery Fee */}
        <Text className="text-sm text-muted">
          Delivery: Rs. {item.deliveryFee}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScreenContainer className="bg-background">
      {/* Header */}
      <View className="pb-4 border-b border-border">
        <Text className="text-3xl font-bold text-foreground mb-4">Takes & Tastes</Text>

        {/* Search Bar */}
        <View className="flex-row items-center bg-surface border border-border rounded-lg px-4 py-3">
          <Text className="text-muted mr-2">🔍</Text>
          <TextInput
            className="flex-1 text-foreground"
            placeholder="Search restaurants..."
            placeholderTextColor="#95A5A6"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Restaurants List */}
      {isLoading ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#FF6B35" />
        </View>
      ) : (
        <FlatList
          data={filteredRestaurants}
          renderItem={renderRestaurantCard}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{ paddingVertical: 16 }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor="#FF6B35" />
          }
          ListEmptyComponent={
            <View className="flex-1 justify-center items-center py-8">
              <Text className="text-muted text-center">
                {searchQuery ? "No restaurants found" : "No restaurants available"}
              </Text>
            </View>
          }
        />
      )}
    </ScreenContainer>
  );
}
