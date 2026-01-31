// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, unknown>;
  type?: string;
  created_at?: string;
  modified_at?: string;
}

// Image file type from Cosmic
export interface CosmicImage {
  url: string;
  imgix_url: string;
}

// Category type
export interface Category extends CosmicObject {
  metadata: {
    name: string;
    description?: string;
    image?: CosmicImage;
  };
}

// Product type
export interface Product extends CosmicObject {
  metadata: {
    description?: string;
    price: number;
    featured_image?: CosmicImage;
    category?: string | Category;
  };
}

// Testimonial type
export interface Testimonial extends CosmicObject {
  metadata: {
    customer_name: string;
    quote: string;
    rating?: number;
    photo?: CosmicImage;
  };
}

// Cart item type
export interface CartItem {
  product: Product;
  quantity: number;
}

// Cart context type
export interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}