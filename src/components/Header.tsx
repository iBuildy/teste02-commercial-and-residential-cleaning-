import { Phone, Sparkles } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-8 w-8 text-blue-600" />
          <span className="font-bold text-2xl tracking-tight text-gray-900">Spotless<span className="text-blue-600">Pro</span></span>
        </div>
        
        <div className="hidden md:flex items-center gap-6">
          <a href="tel:5551234567" className="flex items-center gap-2 text-gray-700 hover:text-blue-600 font-semibold transition-colors">
            <Phone className="h-5 w-5" />
            (555) 123-4567
          </a>
          <a href="#quote" className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-bold shadow-md transition-all transform hover:-translate-y-0.5">
            Get a Quote
          </a>
        </div>

        {/* Mobile CTA */}
        <div className="md:hidden flex items-center gap-4">
          <a href="tel:5551234567" className="p-2 bg-blue-100 text-blue-600 rounded-full">
            <Phone className="h-5 w-5" />
          </a>
          <a href="#quote" className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-bold shadow-md text-sm">
            Quote
          </a>
        </div>
      </div>
    </header>
  );
}
