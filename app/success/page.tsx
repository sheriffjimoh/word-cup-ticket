import { CheckCircle,  Home, Mail } from 'lucide-react';
import { CTA } from '@/components/CTA';
const SuccessPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          {/* Success Icon */}
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="text-green-600" size={48} />
            </div>
          </div>

          {/* Success Message */}
          <h1 className="text-3xl font-black text-gray-900 mb-3">
            Payment Successful!
          </h1>
          <p className="text-gray-600 mb-6">
            Your World Cup 2026 package has been confirmed. We've sent a confirmation email with all the details.
          </p>

          {/* Order Details Box */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 mb-6 text-left">
            <h3 className="font-bold text-emerald-900 mb-2">What's Next?</h3>
            <ul className="text-sm text-emerald-800 space-y-1">
              <li>✓ Check your email for order confirmation</li>
              <li>✓ You'll receive tickets 2 weeks before the event</li>
              <li>✓ Accommodation details will be sent separately</li>
            </ul>
          </div>

          {/* Email Notice */}
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mb-6">
            <Mail size={16} />
            <span>Confirmation sent to your email</span>
          </div>

          {/* CTA Buttons */}
            <CTA onNavigate={onNavigate} type='success' />

          {/* Footer Note */}
          <p className="text-xs text-gray-400 mt-6">
            Order ID: WC2026-{Math.random().toString(36).substr(2, 9).toUpperCase()}
          </p>
        </div>
      </div>
    </div>
  );
};


export default SuccessPage;
