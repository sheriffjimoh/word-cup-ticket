import {  Package } from "@/lib/types"
import { ArrowLeft, Hotel, Ticket, Home, Check } from "lucide-react";
import { packages } from "@/lib/costant";

export const PackagesPage = ({ onNavigate, onSelectPackage }: { 
    onNavigate: (page: string) => void;
    onSelectPackage: (pkg: Package) => void;
  }) => {
   
   
   
    return (
      <div className="min-h-screen bg-slate-50">
        {/* Header */}
        <div className="bg-emerald-900 text-white py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <button 
              onClick={() => onNavigate('hero')}
              className="flex items-center gap-2 mb-6 text-white/80 hover:text-white transition-colors"
            >
              <ArrowLeft size={20} />
              Back to Home
            </button>
            <div className="text-center">
              <h1 className="text-5xl font-black mb-4">Choose Your Package</h1>
              <p className="text-xl text-gray-200">
                Select the perfect World Cup 2026 experience for you
              </p>
            </div>
          </div>
        </div>
  
        {/* Packages Grid */}
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 flex flex-col"
              >
                {/* Package Header */}
                <div className="bg-emerald-800 text-white p-6">
                  <div className="flex items-center justify-between mb-4">
                    {pkg.accommodation === 'Hotel' && <Hotel size={32} />}
                    {pkg.accommodation === 'Luxury Apartment' && <Home size={32} />}
                    {pkg.accommodation === 'None' && <Ticket size={32} />}
                    <span className="bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-bold">
                      {pkg.ticketTier}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold mb-2">{pkg.name}</h2>
                  <div className="text-3xl font-black">
                    ${pkg.price.toLocaleString()}
                    <span className="text-sm font-normal text-gray-300 ml-2">USD</span>
                  </div>
                </div>
  
                {/* Features List */}
                <div className="p-6 flex-grow">
                  <ul className="space-y-3">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check className="text-emerald-600 flex-shrink-0 mt-0.5" size={20} />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
  
                {/* CTA Button */}
                <div className="p-6 pt-0">
                  <button 
                    onClick={() => {
                      onSelectPackage(pkg);
                      onNavigate('checkout');
                    }}
                    className="w-full bg-emerald-900 text-white py-4 rounded-xl font-bold hover:bg-emerald-700 transition-colors"
                  >
                    Select Package
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
  
        {/* Footer Info */}
        <div className="bg-gray-100 py-12 px-4 text-center">
          <p className="text-gray-600 max-w-2xl mx-auto">
            All packages are subject to availability. Final pricing will be confirmed at checkout. 
            Secure payment processed through Stripe.
          </p>
        </div>
      </div>
    );
  };
  