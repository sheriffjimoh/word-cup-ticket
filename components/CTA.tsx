'use client';
import { Home } from 'lucide-react';
export function CTA({
    onNavigate,
    type
}: {
    onNavigate: (destination: string) => void;
    type?: 'success' | 'error';
}) {

    if (type === 'error') {
        return (<div className="space-y-3">
            <button
              onClick={() => onNavigate('checkout')}
              className="w-full bg-emerald-900 text-white py-3 pointer  rounded-xl font-bold hover:bg-emerald-700 transition-colors"
            >
              Try Again
            </button>
            <button
              onClick={() => onNavigate('packages')}
              className="w-full bg-white border-2 border-gray-200 text-gray-700 py-3 pointer rounded-xl font-bold hover:border-gray-300 transition-colors"
            >
              Choose Different Package
            </button>
            <button
              onClick={() => onNavigate('hero')}
              className="w-full text-gray-600 py-2 hover:text-gray-900 transition-colors pointer flex items-center justify-center gap-2"
            >
              <Home size={18} />
              Back to Home
            </button>
          </div>
          
        );
    }

    return (
        <div className="space-y-3">
        <button
        onClick={() => onNavigate('hero')}
          className="w-full bg-emerald-900 text-white py-3 rounded-xl font-bold pointer hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
        >
          <Home size={20} />
          Back to Home
        </button>
        <button
        onClick={() => onNavigate('packages')}
          className="w-full bg-white border-2 border-gray-200 text-gray-700 py-3  pointer rounded-xl font-bold hover:border-emerald-600 hover:text-emerald-900 transition-colors"
        >
          Browse More Packages
        </button>
      </div>
    );
  }
