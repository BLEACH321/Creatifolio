"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Template } from "../utils/mockTemplates";

interface CartItem {
  template: Template;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (template: Template) => void;
  removeFromCart: (templateId: string) => void;
  clearCart: () => void;
  totalItems: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const savedCart = localStorage.getItem("ss_creatives_cart");
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to parse cart session", e);
      }
    }
  }, []);

  const saveItems = (newItems: CartItem[]) => {
    setItems(newItems);
    localStorage.setItem("ss_creatives_cart", JSON.stringify(newItems));
  };

  const addToCart = (template: Template) => {
    const existing = items.find((item) => item.template.id === template.id);
    if (existing) {
      // If it exists, we just increase quantity (though for templates usually you only buy one)
      const newItems = items.map((item) =>
        item.template.id === template.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      saveItems(newItems);
    } else {
      saveItems([...items, { template, quantity: 1 }]);
    }
  };

  const removeFromCart = (templateId: string) => {
    const newItems = items.filter((item) => item.template.id !== templateId);
    saveItems(newItems);
  };

  const clearCart = () => {
    saveItems([]);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, clearCart, totalItems }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
