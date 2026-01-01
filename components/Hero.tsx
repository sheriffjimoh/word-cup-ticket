import { ChevronDown } from 'lucide-react';

export const HeroPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
    return (
      <div className="relative min-h-screen w-full overflow-hidden">
        {/* Football-themed CSS Background */}
        <div className="absolute inset-0 bg-emerald-900">
          {/* Football field pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] border-4 border-white rounded-full" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-4 border-white rounded-full" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-full bg-white" />
            <div className="absolute top-1/2 left-0 w-full h-1 bg-white" />
          </div>
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-black opacity-40" />
        </div>
  
        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center text-white">
          {/* Badge/Logo */}
          <div className="mb-8 w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-2xl">
            <div className="text-4xl">⚽</div>
          </div>
  
          {/* Main Heading */}
          <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tight">
            WORLD CUP
            <span className="block text-5xl md:text-7xl mt-2 text-yellow-400">
              2026
            </span>
          </h1>
  
          {/* Subheading */}
          <p className="text-xl md:text-2xl mb-4 max-w-2xl font-light">
            Official Ticket & Accommodation Packages
          </p>
          
          <p className="text-lg md:text-xl mb-12 max-w-xl text-gray-200">
            Experience the greatest show on earth with exclusive access to matches, 
            premium stays, and unforgettable moments
          </p>
  
          {/* CTA Button */}
          <button 
            onClick={() => onNavigate('packages')}
            className="group bg-white text-emerald-900 px-10 py-5 rounded-full text-xl font-bold hover:bg-yellow-400 hover:text-black transition-all duration-300 shadow-2xl hover:shadow-yellow-400/50 flex items-center gap-3"
          >
            Get Your Tickets
            <ChevronDown className="group-hover:translate-y-1 transition-transform" size={24} />
          </button>
  
          {/* Bottom indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <ChevronDown className="text-white opacity-60" size={32} />
          </div>
        </div>
  
        {/* Decorative football icons */}
        <div className="absolute top-20 left-20 text-6xl opacity-10">⚽</div>
        <div className="absolute bottom-20 right-20 text-6xl opacity-10">⚽</div>
        <div className="absolute top-1/3 right-10 text-4xl opacity-10">⚽</div>
      </div>
    );
  };
  