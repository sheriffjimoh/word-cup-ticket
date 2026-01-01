
// import { XCircle, Home } from 'lucide-react';
import { CTA } from '@/components/CTA';

const ErrorPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            {/* Error Icon */}
            <div className="mb-6 flex justify-center">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
                {/* <XCircle className="text-red-600" size={48} /> */}
              </div>
            </div>
  
            {/* Error Message */}
            <h1 className="text-3xl font-black text-gray-900 mb-3">
              Payment Canceled
            </h1>
            <p className="text-gray-600 mb-6">
              Your payment was not completed. Don't worry, no charges were made to your account.
            </p>
  
            {/* Info Box */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6 text-left">
              <h3 className="font-bold text-yellow-900 mb-2">Common Issues:</h3>
              <ul className="text-sm text-yellow-800 space-y-1">
                <li>• Payment window was closed</li>
                <li>• Session timed out</li>
                <li>• Payment method declined</li>
              </ul>
            </div>
  
            {/* CTA Buttons */}
            
            <CTA onNavigate={onNavigate} type='error' />
            {/* Help Text */}
            <p className="text-xs text-gray-500 mt-6">
              Need help? Contact our support team
            </p>
          </div>
        </div>
      </div>
    );
  };

  export default ErrorPage;