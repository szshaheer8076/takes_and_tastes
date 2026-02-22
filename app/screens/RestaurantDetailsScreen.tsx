import React, { useState } from "react";
import { View, Text, TouchableOpacity, FlatList, ActivityIndicator, ScrollView } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useLocalSearchParams, useRouter } from "expo-router";
import { trpc } from "@/lib/trpc";
import { useCart } from "@/app/context/CartContext";

interface MenuItem {
  id: number;
  restaurantId: number;
  name: string;
  description: string | null;
  price: number;
  image: string | null;
  category: string | null;
  isAvailable: number | null;
  createdAt: Date;
  updatedAt: Date;
}

export default function RestaurantDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const restaurantId = parseInt(id as string);
  const { addItem, items, getTotal } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Fetch restaurant details
  const { data: restaurant, isLoading: restaurantLoading } = trpc.restaurants.getById.useQuery({
    id: restaurantId,
  });

  // Fetch menu items
  const { data: menuItems = [], isLoading: menuLoading } = trpc.menuItems.getByRestaurant.useQuery({
    restaurantId,
  });

  const categories = Array.from(new Set(menuItems.map((item: MenuItem) => item.category || "Other")));

  const filteredItems = selectedCategory
    ? menuItems.filter((item: MenuItem) => (item.category || "Other") === selectedCategory)
    : menuItems;

  const handleAddToCart = (item: MenuItem) => {
    addItem({
      id: item.id,
      restaurantId: item.restaurantId,
      name: item.name,
      price: item.price,
      quantity: 1,
      image: item.image,
      description: item.description,
    });
  };

  const handleCheckout = () => {
    if (items.length > 0) {
      router.push("/checkout");
    }
  };

  const renderMenuItem = ({ item }: { item: MenuItem }) => (
    <View className="bg-surface rounded-lg p-4 mb-4 border border-border">
      <View className="flex-row justify-between items-start gap-3">
        <View className="flex-1">
          <Text className="text-lg font-semibold text-foreground">{item.name}</Text>
          {item.description && (
            <Text className="text-sm text-muted mt-1" numberOfLines={2}>
              {item.description}
            </Text>
          )}
          <View className="flex-row justify-between items-center mt-3">
            <Text className="text-lg font-bold text-primary">Rs. {item.price}</Text>
            <TouchableOpacity
              className="bg-primary rounded-lg px-4 py-2"
              onPress={() => handleAddToCart(item)}
              activeOpacity={0.8}
            >
              <Text className="text-white font-semibold">Add</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );

  if (restaurantLoading) {
    return (
      <ScreenContainer className="justify-center items-center">
        <ActivityIndicator size="large" color="#FF6B35" />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Restaurant Header */}
        <View className="pb-4 border-b border-border mb-4">
          <TouchableOpacity onPress={() => router.back()} className="mb-4">
            <Text className="text-primary text-lg">← Back</Text>
          </TouchableOpacity>

          {restaurant && (
            <View className="gap-2">
              <Text className="text-3xl font-bold text-foreground">{restaurant.name}</Text>
              {restaurant.description && (
                <Text className="text-muted text-sm">{restaurant.description}</Text>
              )}
              <View className="flex-row justify-between items-center mt-2">
                <View className="flex-row items-center gap-2">
                  <Text className="text-yellow-500">⭐</Text>
                  <Text className="text-foreground font-semibold">{restaurant.rating || "4.5"}</Text>
                </View>
                <Text className="text-muted text-sm">⏱ {restaurant.deliveryTime} mins</Text>
              </View>
            </View>
          )}
        </View>

        {/* Category Tabs */}
        {categories.length > 0 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="mb-4"
            contentContainerStyle={{ gap: 8 }}
          >
            <TouchableOpacity
              className={`px-4 py-2 rounded-full ${
                selectedCategory === null ? "bg-primary" : "bg-surface border border-border"
              }`}
              onPress={() => setSelectedCategory(null)}
            >
              <Text
                className={selectedCategory === null ? "text-white font-semibold" : "text-foreground"}
              >
                All
              </Text>
            </TouchableOpacity>
            {categories.map((category) => (
              <TouchableOpacity
                key={category}
                className={`px-4 py-2 rounded-full ${
                  selectedCategory === category ? "bg-primary" : "bg-surface border border-border"
                }`}
                onPress={() => setSelectedCategory(category)}
              >
                <Text
                  className={
                    selectedCategory === category ? "text-white font-semibold" : "text-foreground"
                  }
                >
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        {/* Menu Items */}
        {menuLoading ? (
          <View className="flex-1 justify-center items-center">
            <ActivityIndicator size="large" color="#FF6B35" />
          </View>
        ) : (
          <FlatList
            data={filteredItems}
            renderItem={renderMenuItem}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
            ListEmptyComponent={
              <View className="py-8 items-center">
                <Text className="text-muted">No items available</Text>
              </View>
            }
          />
        )}
      </ScrollView>

      {/* Sticky Cart Button */}
      {items.length > 0 && (
        <View className="border-t border-border bg-background pt-3 pb-3">
          <TouchableOpacity
            className="bg-primary rounded-lg py-4 items-center"
            onPress={handleCheckout}
            activeOpacity={0.8}
          >
            <Text className="text-white font-semibold text-base">
              View Cart ({items.length}) - Rs. {getTotal()}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </ScreenContainer>
  );
}
