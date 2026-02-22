import React, { createContext, useContext, useState, useCallback } from "react";

export interface CartItem {
  id: number;
  restaurantId: number;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  description?: string;
}

export interface CartContextType {
  items: CartItem[];
  restaurantId: number | null;
  addItem: (item: CartItem) => void;
  removeItem: (itemId: number) => void;
  updateQuantity: (itemId: number, quantity: number) => void;
  clearCart: () => void;
  getSubtotal: () => number;
  getTax: () => number;
  getDeliveryFee: () => number;
  getTotal: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [restaurantId, setRestaurantId] = useState<number | null>(null);

  const addItem = useCallback((item: CartItem) => {
    setItems((prevItems) => {
      // If adding from a different restaurant, clear cart first
      if (restaurantId && restaurantId !== item.restaurantId) {
        setRestaurantId(item.restaurantId);
        return [item];
      }

      if (!restaurantId) {
        setRestaurantId(item.restaurantId);
      }

      // Check if item already exists
      const existingItem = prevItems.find((i) => i.id === item.id);
      if (existingItem) {
        return prevItems.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }

      return [...prevItems, item];
    });
  }, [restaurantId]);

  const removeItem = useCallback((itemId: number) => {
    setItems((prevItems) => prevItems.filter((i) => i.id !== itemId));
  }, []);

  const updateQuantity = useCallback((itemId: number, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }

    setItems((prevItems) =>
      prevItems.map((i) => (i.id === itemId ? { ...i, quantity } : i))
    );
  }, [removeItem]);

  const clearCart = useCallback(() => {
    setItems([]);
    setRestaurantId(null);
  }, []);

  const getSubtotal = useCallback(() => {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [items]);

  const getTax = useCallback(() => {
    const subtotal = getSubtotal();
    return Math.round(subtotal * 0.1); // 10% tax
  }, [getSubtotal]);

  const getDeliveryFee = useCallback(() => {
    return items.length > 0 ? 50 : 0; // Fixed delivery fee
  }, [items.length]);

  const getTotal = useCallback(() => {
    return getSubtotal() + getTax() + getDeliveryFee();
  }, [getSubtotal, getTax, getDeliveryFee]);

  const value: CartContextType = {
    items,
    restaurantId,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getSubtotal,
    getTax,
    getDeliveryFee,
    getTotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextType {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
