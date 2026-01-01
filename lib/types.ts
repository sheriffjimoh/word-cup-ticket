
// lib/types.ts

export interface Package {
    id: string;
    name: string;
    price: number;
    ticketTier: 'Standard' | 'VIP' | 'Premium';
    accommodation: 'Hotel' | 'Luxury Apartment' | 'None';
    features: string[];
    stripePriceId?: string; // You'll add this from Stripe Dashboard
  }
  
  export interface CheckoutData {
    package: Package;
    customerInfo: {
      name: string;
      email: string;
      phone: string;
    };
  }

  