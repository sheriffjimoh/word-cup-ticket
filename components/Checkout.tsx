import { Package } from "@/lib/types"
import React, { useState } from "react";
import { ArrowLeft, Check, CreditCard } from "lucide-react"
const { loadStripe } = await import('@stripe/stripe-js');

export const CheckoutPage = ({ 
    onNavigate, 
    selectedPackage 
  }: { 
    onNavigate: (page: string) => void;
    selectedPackage: Package | null;
  }) => {
    const [formData, setFormData] = useState({
      name: '',
      email: '',
      phone: '',
    });
    const [loading, setLoading] = useState(false);
  
    // Get Stripe key from environment
    const STRIPE_KEY = 'pk_test_51Ity7IHTPc2IsTFQahKAYv7bfZfKjut9k69jOmtWxtahFuU1FxD1u6DmD1ItUpC9N1Zvx7pt5JnFea5kqapVGnWu00HagaAO35'; // Replace with your actual key
  
    if (!selectedPackage) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">No package selected</h1>
            <button 
              onClick={() => onNavigate('packages')}
              className="text-emerald-600 hover:underline font-semibold"
            >
              Return to packages
            </button>
          </div>
        </div>
      );
    }
  
    const handleSubmit = async () => {
      if (!formData.name || !formData.email || !formData.phone) {
        alert('Please fill in all fields');
        return;
      }
  
      if (!STRIPE_KEY || !STRIPE_KEY.startsWith('pk_')) {
        alert('Stripe key not configured. Please add your publishable key to the code.');
        return;
      }
  
      setLoading(true);
  
      try {
        // Dynamically import Stripe
        const stripe = await loadStripe(STRIPE_KEY);
  
        if (!stripe) {
          alert('Failed to load Stripe. Please check your configuration.');
          setLoading(false);
          return;
        }
  
        const stripePriceIds: { [key: string]: string } = {
          'standard-basic': 'price_1Ski0OHTPc2IsTFQSMa5oRKO',  
          'standard-hotel': 'price_1Ski0tHTPc2IsTFQILF7oqzn',  
          'vip-hotel': 'price_1Ski1RHTPc2IsTFQEcmUsAmD',       
          'premium-apartment': 'price_1Ski49HTPc2IsTFQC9dGERNG', 
          'vip-apartment': 'price_1Ski4sHTPc2IsTFQKcX2TFbs',   
        };
  
        const priceId = stripePriceIds[selectedPackage.id];
  
        if (!priceId || priceId === 'price_XXXXX') {
          alert(
            'Product not configured in Stripe.\n\n' +
            'Steps to complete setup:\n' +
            '1. Go to Stripe Dashboard → Products\n' +
            '2. Create a product for each package\n' +
            '3. Copy the Price IDs (price_xxxxx)\n' +
            '4. Replace price_XXXXX in the code with actual IDs'
          );
          setLoading(false);
          return;
        }
  
        // Redirect to Stripe Checkout
        const response = await fetch('/api/create-checkout-session', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            priceId,
            email: formData.email,
            clientReferenceId: selectedPackage.id,
          }),
        });

        const session = await response.json();

        if (session.url) {
          window.location.href = session.url;
        } else {
          alert('Failed to create checkout session. Please try again.');
          setLoading(false);
        }
  
      } catch (error) {
        console.error('Stripe error:', error);
        alert('Error processing payment. Please try again.');
        setLoading(false);
      }
    };
  
    return (
      <div className="min-h-screen bg-slate-50 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <button 
            onClick={() => onNavigate('packages')}
            className="flex items-center gap-2 mb-8 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Packages
          </button>
  
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-black text-gray-900 mb-2">
              Complete Your Booking
            </h1>
            <p className="text-gray-600">Just one step away from your World Cup experience</p>
          </div>
  
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left: Customer Info Form */}
            <div className="bg-white text-black rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold mb-6">Your Information</h2>
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-600 focus:outline-none"
                    placeholder="John Doe"
                  />
                </div>
  
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-600 focus:outline-none"
                    placeholder="john@example.com"
                  />
                </div>
  
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-600 focus:outline-none"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
  
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="w-full bg-emerald-900 text-white py-4 rounded-xl font-bold hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    'Redirecting to Stripe...'
                  ) : (
                    <>
                      <CreditCard size={20} />
                      Proceed to Payment
                    </>
                  )}
                </button>
  
                <p className="text-xs text-center text-gray-500 mt-4">
                  You will be redirected to Stripe's secure checkout
                </p>
              </div>
            </div>
  
            {/* Right: Order Summary */}
         <div>
              <div className="bg-white  text-black rounded-2xl shadow-lg p-8 sticky top-8">
                <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
                
                {/* Package Details */}
                <div className="mb-6 pb-6 border-b border-gray-200">
                  <h3 className="text-xl font-bold text-emerald-900 mb-4">
                    {selectedPackage.name}
                  </h3>
                  <ul className="space-y-2">
                    {selectedPackage.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                        <Check className="text-emerald-600 flex-shrink-0 mt-0.5" size={16} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
  
                {/* Price Breakdown */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Package Price</span>
                    <span>${selectedPackage.price.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Service Fee</span>
                    <span>$0</span>
                  </div>
                  <div className="border-t border-gray-200 pt-3 flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span className="text-emerald-900">
                      ${selectedPackage.price.toLocaleString()}
                    </span>
                  </div>
                </div>
  
                {/* Security Badge */}
                <div className="bg-slate-50 rounded-xl p-4 text-center">
                  <p className="text-xs text-gray-600">
                    🔒 Secure payment powered by{' '}
                    <span className="font-semibold">Stripe</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  export default CheckoutPage;
  