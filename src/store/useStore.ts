import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '@/data/products';

// ─── Cart Item ───────────────────────────────────────────────
export interface CartItem {
  product: Product;
  quantity: number;
}

// ─── Enquiry Item ────────────────────────────────────────────
export interface EnquiryItem {
  product: Product;
  quantity: number;
  note?: string;
}

// ─── Store State ─────────────────────────────────────────────
interface StoreState {
  // Cart
  cartItems: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: () => number;

  // Enquiry
  enquiryItems: EnquiryItem[];
  addToEnquiry: (product: Product, quantity?: number, note?: string) => void;
  removeFromEnquiry: (productId: string) => void;
  clearEnquiry: () => void;

  // UI state
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  enquiryOpen: boolean;
  setEnquiryOpen: (open: boolean) => void;

  // Search
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  // Filters
  selectedCategory: string | null;
  setSelectedCategory: (category: string | null) => void;
  selectedBrand: string | null;
  setSelectedBrand: (brand: string | null) => void;
  sortBy: 'name' | 'brand' | 'availability';
  setSortBy: (sort: 'name' | 'brand' | 'availability') => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // ── Cart ──
      cartItems: [],
      addToCart: (product, quantity = 1) => {
        set((state) => {
          const existing = state.cartItems.find((i) => i.product.id === product.id);
          if (existing) {
            return {
              cartItems: state.cartItems.map((i) =>
                i.product.id === product.id
                  ? { ...i, quantity: i.quantity + quantity }
                  : i
              ),
            };
          }
          return { cartItems: [...state.cartItems, { product, quantity }] };
        });
      },
      removeFromCart: (productId) =>
        set((state) => ({
          cartItems: state.cartItems.filter((i) => i.product.id !== productId),
        })),
      updateCartQuantity: (productId, quantity) =>
        set((state) => ({
          cartItems:
            quantity <= 0
              ? state.cartItems.filter((i) => i.product.id !== productId)
              : state.cartItems.map((i) =>
                  i.product.id === productId ? { ...i, quantity } : i
                ),
        })),
      clearCart: () => set({ cartItems: [] }),
      cartTotal: () => {
        const { cartItems } = get();
        return cartItems.reduce((total, item) => {
          return total + (item.product.price ?? 0) * item.quantity;
        }, 0);
      },

      // ── Enquiry ──
      enquiryItems: [],
      addToEnquiry: (product, quantity = 1, note) => {
        set((state) => {
          const existing = state.enquiryItems.find((i) => i.product.id === product.id);
          if (existing) {
            return {
              enquiryItems: state.enquiryItems.map((i) =>
                i.product.id === product.id
                  ? { ...i, quantity: i.quantity + quantity }
                  : i
              ),
            };
          }
          return {
            enquiryItems: [...state.enquiryItems, { product, quantity, note }],
          };
        });
      },
      removeFromEnquiry: (productId) =>
        set((state) => ({
          enquiryItems: state.enquiryItems.filter((i) => i.product.id !== productId),
        })),
      clearEnquiry: () => set({ enquiryItems: [] }),

      // ── UI ──
      cartOpen: false,
      setCartOpen: (open) => set({ cartOpen: open }),
      enquiryOpen: false,
      setEnquiryOpen: (open) => set({ enquiryOpen: open }),

      // ── Search & Filters ──
      searchQuery: '',
      setSearchQuery: (query) => set({ searchQuery: query }),
      selectedCategory: null,
      setSelectedCategory: (category) => set({ selectedCategory: category }),
      selectedBrand: null,
      setSelectedBrand: (brand) => set({ selectedBrand: brand }),
      sortBy: 'name',
      setSortBy: (sort) => set({ sortBy: sort }),
    }),
    {
      name: 'prakash-electric-store',
      partialize: (state) => ({
        cartItems: state.cartItems,
        enquiryItems: state.enquiryItems,
      }),
    }
  )
);
