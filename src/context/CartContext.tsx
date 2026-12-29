"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";

export interface CartProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  features: string[];
  seller: string;
}

export interface CartItem {
  product: CartProduct;
  quantity: number;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: CartProduct) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  const hasClearedCartToast = useRef(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("pixelmart-cart");

      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);

        if (Array.isArray(parsedCart)) {
          const validCart = parsedCart.filter(
            (item): item is CartItem =>
              typeof item?.product?.id === "string" &&
              item.product.id.length > 0 &&
              typeof item.quantity === "number" &&
              item.quantity > 0,
          );

          setCartItems(validCart);
        }
      }
    } catch (error) {
      console.error("Failed to load cart:", error);
      localStorage.removeItem("pixelmart-cart");
    } finally {
      setIsInitialized(true);
    }
  }, []);

  useEffect(() => {
    if (!isInitialized) return;

    localStorage.setItem("pixelmart-cart", JSON.stringify(cartItems));
  }, [cartItems, isInitialized]);

  const addToCart = useCallback((product: CartProduct) => {
    hasClearedCartToast.current = false;

    setCartItems((previousItems) => {
      const existingItem = previousItems.find(
        (item) => item.product.id === product.id,
      );

      if (existingItem) {
        toast.success(`${product.name} quantity updated!`);

        return previousItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      toast.success(`${product.name} added to cart!`);

      return [...previousItems, { product, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCartItems((previousItems) => {
      const removedItem = previousItems.find(
        (item) => item.product.id === productId,
      );

      if (removedItem) {
        toast.success(`${removedItem.product.name} removed from cart!`);
      }

      return previousItems.filter(
        (item) => item.product.id !== productId,
      );
    });
  }, []);

  const updateQuantity = useCallback(
    (productId: string, quantity: number) => {
      if (quantity < 1) return;

      setCartItems((previousItems) =>
        previousItems.map((item) =>
          item.product.id === productId
            ? { ...item, quantity }
            : item,
        ),
      );
    },
    [],
  );

  const clearCart = useCallback(() => {
    if (hasClearedCartToast.current) return;

    hasClearedCartToast.current = true;

    setCartItems((previousItems) => {
      if (previousItems.length === 0) {
        return previousItems;
      }

      toast.success("Your cart has been cleared!");

      return [];
    });
  }, []);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
}