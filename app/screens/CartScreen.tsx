import React from "react";
import { View, Text, TouchableOpacity, FlatList, ScrollView } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useRouter } from "expo-router";
import { useCart } from "@/app/context/CartContext";

export default function CartScreen() {
  const router = useRouter();
  const { items, removeItem, updateQuantity, getSubtotal, getTax, getDeliveryFee, getTotal } =
    useCart();

  const handleCheckout = () => {
    if (items.length > 0) {
      router.push("/checkout");
    }
  };

  const renderCartItem = ({ item }: { item: any }) => (
    <View className="bg-surface rounded-lg p-4 mb-3 border border-border">
      <View className="flex-row justify-between items-start mb-3">
        <View className="flex-1">
          <Text className="text-lg font-semibold text-foreground">{item.name}</Text>
          <Text className="text-sm text-muted mt-1">Rs. {item.price}</Text>
        </View>
        <TouchableOpacity
          onPress={() => removeItem(item.id)}
          className="px-2 py-1"
          activeOpacity={0.7}
        >
          <Text className="text-error font-semibold">✕</Text>
        </TouchableOpacity>
      </View>

      {/* Quantity Controls */}
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center border border-border rounded-lg">
          <TouchableOpacity
            className="px-3 py-2"
            onPress={() => updateQuantity(item.id, item.quantity - 1)}
            activeOpacity={0.7}
          >
            <Text className="text-foreground font-semibold">−</Text>
          </TouchableOpacity>
          <Text className="px-4 py-2 text-foreground font-semibold">{item.quantity}</Text>
          <TouchableOpacity
            className="px-3 py-2"
            onPress={() => updateQuantity(item.id, item.quantity + 1)}
            activeOpacity={0.7}
          >
            <Text className="text-foreground font-semibold">+</Text>
          </TouchableOpacity>
        </View>
        <Text className="text-lg font-bold text-primary">Rs. {item.price * item.quantity}</Text>
      </View>
    </View>
  );

  if (items.length === 0) {
    return (
      <ScreenContainer className="bg-background justify-center items-center">
        <View className="items-center gap-4">
          <Text className="text-5xl">🛒</Text>
          <Text className="text-2xl font-bold text-foreground">Your Cart is Empty</Text>
          <Text className="text-muted text-center">
            Add some delicious items from your favorite restaurants
          </Text>
          <TouchableOpacity
            className="bg-primary rounded-lg px-8 py-3 mt-4"
            onPress={() => router.push("/(tabs)")}
            activeOpacity={0.8}
          >
            <Text className="text-white font-semibold">Continue Shopping</Text>
          </TouchableOpacity>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="pb-4 border-b border-border mb-4">
          <Text className="text-3xl font-bold text-foreground">Your Cart</Text>
        </View>

        {/* Cart Items */}
        <FlatList
          data={items}
          renderItem={renderCartItem}
          keyExtractor={(item) => item.id.toString()}
          scrollEnabled={false}
        />

        {/* Price Summary */}
        <View className="bg-surface rounded-lg p-4 mt-6 border border-border gap-3">
          <View className="flex-row justify-between">
            <Text className="text-muted">Subtotal</Text>
            <Text className="text-foreground font-semibold">Rs. {getSubtotal()}</Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="text-muted">Tax (10%)</Text>
            <Text className="text-foreground font-semibold">Rs. {getTax()}</Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="text-muted">Delivery Fee</Text>
            <Text className="text-foreground font-semibold">Rs. {getDeliveryFee()}</Text>
          </View>
          <View className="border-t border-border pt-3 flex-row justify-between">
            <Text className="text-lg font-bold text-foreground">Total</Text>
            <Text className="text-lg font-bold text-primary">Rs. {getTotal()}</Text>
          </View>
        </View>

        {/* Checkout Button */}
        <TouchableOpacity
          className="bg-primary rounded-lg py-4 items-center mt-6 mb-4"
          onPress={handleCheckout}
          activeOpacity={0.8}
        >
          <Text className="text-white font-semibold text-base">Proceed to Checkout</Text>
        </TouchableOpacity>
      </ScrollView>
    </ScreenContainer>
  );
}
