export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'Bagels' | 'Sandwiches' | 'Coffee' | 'Sides';
  image: string;
}

export interface CartItem extends MenuItem {
  cartId: string;
  modifiers?: {
    toasted: boolean;
    scooped: boolean;
    spread: string;
  };
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  groundingSources?: Array<{
    title: string;
    uri: string;
    sourceType: 'search' | 'maps';
  }>;
  isLoading?: boolean;
}

// Global declaration for AI Studio key selection
declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }
}

export enum GeminiModel {
  CHAT_THINKING = 'gemini-3-pro-preview',
  SEARCH = 'gemini-3-flash-preview',
  MAPS = 'gemini-2.5-flash',
  // Switched to Nano Banana (Flash Image) as requested
  IMAGE_GEN = 'gemini-2.5-flash-image', 
  // Keep Pro for High Res if needed specifically, but default GEN is now Flash
  IMAGE_GEN_PRO = 'gemini-3-pro-image-preview',
  IMAGE_EDIT = 'gemini-2.5-flash-image',
  VIDEO_VEO = 'veo-3.1-fast-generate-preview',
  VIDEO_VEO_GEN = 'veo-3.1-generate-preview',
}