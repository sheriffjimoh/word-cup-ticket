import { Package } from './types';

export const packages: Package[] = [
    {
      id: 'standard-basic',
      name: 'Standard Experience',
      price: 1299,
      ticketTier: 'Standard',
      accommodation: 'None',
      features: [
        'Category 3 Match Ticket',
        'Official World Cup Merchandise',
        'Digital Match Guide',
        'Priority Customer Support'
      ]
    },
    {
      id: 'standard-hotel',
      name: 'Standard + Hotel',
      price: 2499,
      ticketTier: 'Standard',
      accommodation: 'Hotel',
      features: [
        'Category 3 Match Ticket',
        '3-Star Hotel (3 Nights)',
        'Daily Breakfast Included',
        'Airport Transfer',
        'Official World Cup Merchandise',
        'Digital Match Guide'
      ]
    },
    {
      id: 'vip-hotel',
      name: 'VIP + Hotel',
      price: 4999,
      ticketTier: 'VIP',
      accommodation: 'Hotel',
      features: [
        'Category 1 VIP Match Ticket',
        '4-Star Hotel (3 Nights)',
        'All Meals Included',
        'Private Airport Transfer',
        'VIP Lounge Access',
        'Exclusive Merchandise Package',
        'Meet & Greet Opportunity'
      ]
    },
    {
      id: 'premium-apartment',
      name: 'Premium + Luxury Apartment',
      price: 8999,
      ticketTier: 'Premium',
      accommodation: 'Luxury Apartment',
      features: [
        'Premium Pitch-Side Ticket',
        'Luxury Apartment (5 Nights)',
        'Private Chef Service',
        'Luxury Car Service',
        'VIP Lounge & Hospitality Suite',
        'Signed Merchandise Collection',
        'Exclusive Stadium Tour',
        'Post-Match Player Access'
      ]
    },
    {
      id: 'vip-apartment',
      name: 'VIP + Luxury Apartment',
      price: 6999,
      ticketTier: 'VIP',
      accommodation: 'Luxury Apartment',
      features: [
        'Category 1 VIP Match Ticket',
        'Luxury Apartment (4 Nights)',
        'Daily Meal Allowance',
        'Private Airport Transfer',
        'VIP Lounge Access',
        'Premium Merchandise Package',
        'Stadium Tour'
      ]
    }
  ];
  