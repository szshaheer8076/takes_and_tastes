import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, ActivityIndicator } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useRouter } from "expo-router";
import { useCart } from "@/app/context/CartContext";
import { trpc } from "@/lib/trpc";

export default function CheckoutScreen() {
  const router = useRouter();
  const { items, restaurantId, getSubtotal, getTax, getDeliveryFee, getTotal, clearCart } =
    useCart();
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const createOrderMutation = trpc.orders.create.useMutation();

  const handlePlaceOrder = async () => {
    if (!deliveryAddress.trim()) {
      setError("Please enter delivery address");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      if (!restaurantId) {
        throw new Error("Restaurant ID is missing");
      }

      const itemsJson = JSON.stringify(
        items.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
        }))
      );

      await createOrderMutation.mutateAsync({
        restaurantId,
        items: itemsJson,
        subtotal: getSubtotal(),
        deliveryFee: getDeliveryFee(),
        tax: getTax(),
        totalPrice: getTotal(),
        deliveryAddress,
        specialInstructions,
      });

      clearCart();
      router.replace("/order-success");
    } catch (err: any) {
      setError(err.message || "Failed to place order. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <ScreenContainer className="justify-center items-center">
        <Text className="text-foreground">No items in cart</Text>
        <TouchableOpacity
          className="bg-primary rounded-lg px-6 py-3 mt-4"
          onPress={() => router.back()}
        >
          <Text className="text-white font-semibold">Go Back</Text>
        </TouchableOpacity>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="pb-4 border-b border-border mb-4">
          <TouchableOpacity onPress={() => router.back()} className="mb-4">
            <Text className="text-primary text-lg">← Back</Text>
          </TouchableOpacity>
          <Text className="text-3xl font-bold text-foreground">Order Summary</Text>
        </View>

        {/* Order Items */}
        <View className="bg-surface rounded-lg p-4 mb-4 border border-border">
          <Text className="text-lg font-semibold text-foreground mb-3">Items</Text>
          {items.map((item) => (
            <View key={item.id} className="flex-row justify-between mb-2">
              <Text className="text-muted">
                {item.name} x{item.quantity}
              </Text>
              <Text className="text-foreground font-semibold">Rs. {item.price * item.quantity}</Text>
            </View>
          ))}
        </View>

        {/* Price Summary */}
        <View className="bg-surface rounded-lg p-4 mb-4 border border-border gap-3">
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

        {/* Delivery Address */}
        <View className="mb-4">
          <Text className="text-sm font-semibold text-foreground mb-2">Delivery Address</Text>
          <TextInput
            className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground"
            placeholder="Enter your delivery address"
            placeholderTextColor="#95A5A6"
            value={deliveryAddress}
            onChangeText={setDeliveryAddress}
            editable={!isLoading}
            multiline
            numberOfLines={3}
          />
        </View>

        {/* Special Instructions */}
        <View className="mb-4">
          <Text className="text-sm font-semibold text-foreground mb-2">Special Instructions</Text>
          <TextInput
            className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground"
            placeholder="Any special requests? (optional)"
            placeholderTextColor="#95A5A6"
            value={specialInstructions}
            onChangeText={setSpecialInstructions}
            editable={!isLoading}
            multiline
            numberOfLines={2}
          />
        </View>

        {/* Error Message */}
        {error && <Text className="text-error text-sm mb-4">{error}</Text>}

        {/* Place Order Button */}
        <TouchableOpacity
          className="bg-primary rounded-lg py-4 items-center mb-4"
          onPress={handlePlaceOrder}
          disabled={isLoading}
          activeOpacity={0.8}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text className="text-white font-semibold text-base">Place Order</Text>
          )}
        </TouchableOpacity>

        {/* Payment Method Info */}
        <View className="bg-surface rounded-lg p-4 border border-border">
          <Text className="text-sm font-semibold text-foreground mb-2">Payment Method</Text>
          <Text className="text-muted text-sm">💵 Cash on Delivery</Text>
          <Text className="text-muted text-sm mt-2">
            Pay when your order arrives at your doorstep.
          </Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
