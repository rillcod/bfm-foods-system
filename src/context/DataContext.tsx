import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  inStock: boolean;
}

interface CartItem extends Product {
  quantity: number;
}

interface AffiliateActivity {
  id: string;
  description: string;
  amount: number;
  date: string;
}

interface EarningsHistory {
  id: string;
  date: string;
  productName: string;
  commission: number;
  status: 'paid' | 'pending';
}

interface AffiliateData {
  totalEarnings: number;
  monthlyEarnings: number;
  totalReferrals: number;
  conversionRate: number;
  recentActivity: AffiliateActivity[];
  earningsHistory: EarningsHistory[];
}

interface DataContextType {
  products: Product[];
  cart: CartItem[];
  affiliateData: AffiliateData;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

interface DataProviderProps {
  children: ReactNode;
}

export const DataProvider: React.FC<DataProviderProps> = ({ children }) => {
  const [products] = useState<Product[]>([
    {
      id: '1',
      name: 'Premium Rice 50kg',
      description: 'High-quality premium rice, perfect for families and events',
      price: 50000,
      image: '🌾',
      category: 'grains',
      inStock: true
    },
    {
      id: '2',
      name: 'Fresh Tomatoes 25kg',
      description: 'Fresh, ripe tomatoes sourced from local farms',
      price: 25000,
      image: '🍅',
      category: 'vegetables',
      inStock: true
    },
    {
      id: '3',
      name: 'Premium Beans 50kg',
      description: 'High-protein beans, excellent for soups and stews',
      price: 60000,
      image: '🫘',
      category: 'legumes',
      inStock: true
    },
    {
      id: '4',
      name: 'Palm Oil 25L',
      description: 'Pure palm oil extracted from fresh palm fruits',
      price: 35000,
      image: '🛢️',
      category: 'oils',
      inStock: true
    },
    {
      id: '5',
      name: 'Fresh Fish 10kg',
      description: 'Fresh frozen fish, rich in omega-3 and proteins',
      price: 45000,
      image: '🐟',
      category: 'proteins',
      inStock: true
    },
    {
      id: '6',
      name: 'Yam Tubers 50kg',
      description: 'Fresh yam tubers, perfect for pounding and frying',
      price: 30000,
      image: '🍠',
      category: 'tubers',
      inStock: true
    },
    {
      id: '7',
      name: 'Premium Garri 20kg',
      description: 'High-quality garri made from fresh cassava',
      price: 15000,
      image: '🥣',
      category: 'processed',
      inStock: true
    },
    {
      id: '8',
      name: 'Fresh Plantain 25pcs',
      description: 'Sweet plantains perfect for frying and boiling',
      price: 8000,
      image: '🍌',
      category: 'fruits',
      inStock: true
    }
  ]);

  const [cart, setCart] = useState<CartItem[]>([]);

  const [affiliateData] = useState<AffiliateData>({
    totalEarnings: 125000,
    monthlyEarnings: 25000,
    totalReferrals: 45,
    conversionRate: 12.5,
    recentActivity: [
      {
        id: '1',
        description: 'Commission from Premium Rice 50kg sale',
        amount: 7500,
        date: '2024-01-20'
      },
      {
        id: '2',
        description: 'Commission from Palm Oil 25L sale',
        amount: 5250,
        date: '2024-01-19'
      },
      {
        id: '3',
        description: 'Commission from Premium Beans 50kg sale',
        amount: 9000,
        date: '2024-01-18'
      }
    ],
    earningsHistory: [
      {
        id: '1',
        date: '2024-01-20',
        productName: 'Premium Rice 50kg',
        commission: 7500,
        status: 'paid'
      },
      {
        id: '2',
        date: '2024-01-19',
        productName: 'Palm Oil 25L',
        commission: 5250,
        status: 'paid'
      },
      {
        id: '3',
        date: '2024-01-18',
        productName: 'Premium Beans 50kg',
        commission: 9000,
        status: 'pending'
      },
      {
        id: '4',
        date: '2024-01-17',
        productName: 'Fresh Fish 10kg',
        commission: 6750,
        status: 'paid'
      }
    ]
  });

  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <DataContext.Provider value={{
      products,
      cart,
      affiliateData,
      addToCart,
      removeFromCart,
      clearCart
    }}>
      {children}
    </DataContext.Provider>
  );
};