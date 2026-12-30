import { createContext, useContext, useReducer, type ReactNode } from 'react';

export type ShopCategory = 'Women' | 'Men' | 'Kids' | 'Girls' | 'Shoes' | 'Accessories';

export type Product = {
  id: string;
  name: string;
  brand: string;
  category: ShopCategory;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  badge?: string;
  colors: { name: string; value: string }[];
  sizes: string[];
  images: string[];
};

const photo = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;

export const products: Product[] = [
  {
    id: 'linen-day-dress',
    name: 'Linen day dress',
    brand: 'Studio Form',
    category: 'Women',
    price: 89,
    originalPrice: 120,
    rating: 4.9,
    reviews: 128,
    badge: 'BESTSELLER',
    colors: [
      { name: 'Pistachio', value: '#a7ad78' },
      { name: 'Oat', value: '#ded5c4' },
      { name: 'Terracotta', value: '#c77d5d' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    images: [
      photo('photo-1539109136881-3be0616acf4b'),
      photo('photo-1529139574466-a303027c1d8b'),
      photo('photo-1515886657613-9f3515b0c78f'),
    ],
  },
  {
    id: 'everyday-runner',
    name: 'Everyday runner',
    brand: 'Northline',
    category: 'Shoes',
    price: 112,
    originalPrice: 140,
    rating: 4.8,
    reviews: 86,
    badge: 'NEW DROP',
    colors: [
      { name: 'Chalk', value: '#eee9df' },
      { name: 'Forest', value: '#526650' },
      { name: 'Coral', value: '#d7785b' },
    ],
    sizes: ['36', '37', '38', '39', '40', '41'],
    images: [
      photo('photo-1542291026-7eec264c27ff'),
      photo('photo-1542291026-7eec264c27ff'),
      photo('photo-1460353581641-37baddab0fa2'),
    ],
  },
  {
    id: 'relaxed-overshirt',
    name: 'Relaxed cotton overshirt',
    brand: 'Common Goods',
    category: 'Men',
    price: 74,
    originalPrice: 98,
    rating: 4.7,
    reviews: 54,
    colors: [
      { name: 'Olive', value: '#777c53' },
      { name: 'Ink', value: '#303634' },
      { name: 'Stone', value: '#c4baaa' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [
      photo('photo-1523398002811-999ca8dec234'),
      photo('photo-1515886657613-9f3515b0c78f'),
      photo('photo-1521572163474-6864f9cf17ab'),
    ],
  },
  {
    id: 'mini-weekender',
    name: 'Mini weekend bag',
    brand: 'Atelier Eight',
    category: 'Accessories',
    price: 68,
    originalPrice: 85,
    rating: 4.9,
    reviews: 42,
    badge: 'FEW LEFT',
    colors: [
      { name: 'Cocoa', value: '#78523e' },
      { name: 'Moss', value: '#747b58' },
      { name: 'Cream', value: '#e2d7c2' },
    ],
    sizes: ['ONE SIZE'],
    images: [
      photo('photo-1584917865442-de89df76afd3'),
      photo('photo-1553062407-98eeb64c6a62'),
      photo('photo-1548036328-c9fa89d128fa'),
    ],
  },
  {
    id: 'weekend-knit',
    name: 'Weekend knit polo',
    brand: 'Common Goods',
    category: 'Men',
    price: 64,
    originalPrice: 82,
    rating: 4.6,
    reviews: 31,
    colors: [
      { name: 'Ecru', value: '#e5dfd2' },
      { name: 'Sage', value: '#8d9374' },
      { name: 'Navy', value: '#303f47' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      photo('photo-1576566588028-4147f3842f27'),
      photo('photo-1521572163474-6864f9cf17ab'),
      photo('photo-1523398002811-999ca8dec234'),
    ],
  },
  {
    id: 'little-explorer-set',
    name: 'Little explorer set',
    brand: 'Sunday Club',
    category: 'Kids',
    price: 48,
    originalPrice: 60,
    rating: 4.9,
    reviews: 63,
    badge: 'SOFT COTTON',
    colors: [
      { name: 'Marigold', value: '#dcaa58' },
      { name: 'Pine', value: '#71816d' },
      { name: 'Cloud', value: '#ddd9ce' },
    ],
    sizes: ['2Y', '3Y', '4Y', '5Y', '6Y'],
    images: [
      photo('photo-1519238263530-99bdd11df2ea'),
      photo('photo-1503919005314-30d93d07d823'),
      photo('photo-1503454537195-1dcabb73ffb9'),
    ],
  },
  {
    id: 'garden-party-dress',
    name: 'Garden party dress',
    brand: 'Sunday Club',
    category: 'Girls',
    price: 52,
    originalPrice: 66,
    rating: 4.9,
    reviews: 24,
    badge: 'JUST ADDED',
    colors: [
      { name: 'Petal', value: '#d9aaa1' },
      { name: 'Meadow', value: '#909b73' },
      { name: 'Lemon', value: '#e6d895' },
    ],
    sizes: ['4Y', '5Y', '6Y', '8Y', '10Y', '12Y'],
    images: [
      photo('photo-1503919005314-30d93d07d823'),
      photo('photo-1519238263530-99bdd11df2ea'),
      photo('photo-1503454537195-1dcabb73ffb9'),
    ],
  },
  {
    id: 'city-slingback',
    name: 'City slingback heel',
    brand: 'Linea Studio',
    category: 'Shoes',
    price: 96,
    originalPrice: 128,
    rating: 4.8,
    reviews: 27,
    colors: [
      { name: 'Cherry', value: '#a63f3a' },
      { name: 'Butter', value: '#e3cc9c' },
      { name: 'Black', value: '#292a28' },
    ],
    sizes: ['36', '37', '38', '39', '40'],
    images: [
      photo('photo-1543163521-1bf539c55dd2'),
      photo('photo-1515347619252-60a4bf4fff4f'),
      photo('photo-1539109136881-3be0616acf4b'),
    ],
  },
  {
    id: 'everyday-tote',
    name: 'Everyday canvas tote',
    brand: 'Atelier Eight',
    category: 'Accessories',
    price: 42,
    originalPrice: 56,
    rating: 4.7,
    reviews: 39,
    colors: [
      { name: 'Natural', value: '#d8ceb9' },
      { name: 'Fern', value: '#737b5d' },
      { name: 'Rose', value: '#c98978' },
    ],
    sizes: ['ONE SIZE'],
    images: [
      photo('photo-1590874103328-eac38a683ce7'),
      photo('photo-1584917865442-de89df76afd3'),
      photo('photo-1553062407-98eeb64c6a62'),
    ],
  },
];

export type CartLine = {
  productId: string;
  size: string;
  color: string;
  quantity: number;
};

export type OrderSnapshot = {
  lines: CartLine[];
  subtotal: number;
  delivery: number;
  total: number;
  paymentMethod: string;
  orderNumber: string;
};

type ShopState = {
  cart: CartLine[];
  wishlist: string[];
  paymentMethod: string;
  lastOrder: OrderSnapshot | null;
};

type ShopAction =
  | { type: 'add'; line: Omit<CartLine, 'quantity'> }
  | { type: 'quantity'; line: CartLine; delta: number }
  | { type: 'favorite'; productId: string }
  | { type: 'payment'; method: string }
  | { type: 'checkout'; order: OrderSnapshot }
  | { type: 'clear-cart' };

const initialState: ShopState = {
  cart: [],
  wishlist: ['everyday-runner'],
  paymentMethod: 'Card ending in 4242',
  lastOrder: null,
};

function shopReducer(state: ShopState, action: ShopAction): ShopState {
  switch (action.type) {
    case 'add': {
      const existing = state.cart.find(
        (line) =>
          line.productId === action.line.productId &&
          line.size === action.line.size &&
          line.color === action.line.color
      );
      if (existing) {
        return {
          ...state,
          cart: state.cart.map((line) =>
            line === existing ? { ...line, quantity: line.quantity + 1 } : line
          ),
        };
      }
      return { ...state, cart: [...state.cart, { ...action.line, quantity: 1 }] };
    }
    case 'quantity': {
      const quantity = action.line.quantity + action.delta;
      return {
        ...state,
        cart:
          quantity < 1
            ? state.cart.filter((line) => line !== action.line)
            : state.cart.map((line) =>
                line === action.line ? { ...line, quantity } : line
              ),
      };
    }
    case 'favorite':
      return {
        ...state,
        wishlist: state.wishlist.includes(action.productId)
          ? state.wishlist.filter((id) => id !== action.productId)
          : [...state.wishlist, action.productId],
      };
    case 'payment':
      return { ...state, paymentMethod: action.method };
    case 'checkout':
      return { ...state, cart: [], lastOrder: action.order };
    case 'clear-cart':
      return { ...state, cart: [] };
  }
}

type ShopContextValue = ShopState & {
  addToCart: (productId: string, size: string, color: string) => void;
  changeQuantity: (line: CartLine, delta: number) => void;
  toggleFavorite: (productId: string) => void;
  setPaymentMethod: (method: string) => void;
  placeOrder: (delivery: number) => void;
  clearCart: () => void;
  cartCount: number;
  subtotal: number;
};

const ShopContext = createContext<ShopContextValue | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(shopReducer, initialState);
  const cartCount = state.cart.reduce((total, line) => total + line.quantity, 0);
  const subtotal = state.cart.reduce((total, line) => {
    const product = products.find((item) => item.id === line.productId);
    return total + (product?.price ?? 0) * line.quantity;
  }, 0);

  return (
    <ShopContext.Provider
      value={{
        ...state,
        cartCount,
        subtotal,
        addToCart: (productId, size, color) =>
          dispatch({ type: 'add', line: { productId, size, color } }),
        changeQuantity: (line, delta) => dispatch({ type: 'quantity', line, delta }),
        toggleFavorite: (productId) => dispatch({ type: 'favorite', productId }),
        setPaymentMethod: (method) => dispatch({ type: 'payment', method }),
        placeOrder: (delivery) =>
          dispatch({
            type: 'checkout',
            order: {
              lines: state.cart.map((line) => ({ ...line })),
              subtotal,
              delivery,
              total: subtotal + delivery,
              paymentMethod: state.paymentMethod,
              orderNumber: `MS-${Date.now().toString().slice(-7)}`,
            },
          }),
        clearCart: () => dispatch({ type: 'clear-cart' }),
      }}>
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used inside ShopProvider');
  }
  return context;
}

export function formatPrice(value: number) {
  return `$${value.toFixed(2)}`;
}