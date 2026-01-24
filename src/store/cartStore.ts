import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Car } from '@/data/cars';
import { CarOptions } from '@/components/CarOptionDialog';

export interface CartItem {
  car: Car;
  quantity: number;
  addedAt: Date;
  options: CarOptions;
}

interface CartStore {
  items: CartItem[];
  addToCart: (car: Car, options: CarOptions) => void;
  removeFromCart: (carId: string) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addToCart: (car: Car, options: CarOptions) => {
        set((state) => {
          const existingItem = state.items.find((item) => item.car.id === car.id);
          if (existingItem) {
            return state; // Car already in cart
          }
          return {
            items: [...state.items, { car, quantity: 1, addedAt: new Date(), options }],
          };
        });
      },
      removeFromCart: (carId: string) => {
        set((state) => ({
          items: state.items.filter((item) => item.car.id !== carId),
        }));
      },
      clearCart: () => {
        set({ items: [] });
      },
      getTotalPrice: () => {
        return get().items.reduce(
          (total, item) => total + (item.car.price + item.options.optionPrice) * item.quantity,
          0
        );
      },
      getItemCount: () => {
        return get().items.length;
      },
    }),
    {
      name: 'hwaseong-car-cart',
    }
  )
);
