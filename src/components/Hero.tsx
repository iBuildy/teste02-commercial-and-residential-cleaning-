import { Star, ArrowRight, Phone } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32 pt-10 sm:pt-16 lg:pt-20 px-4 sm:px-6 lg:px-8">
          <main className="mx-auto max-w-7xl">
            <div className="sm:text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-6">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <span className="text-sm font-semibold text-blue-900">4.9/5 based on 580+ Local Reviews</span>
              </div>
              
              <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl leading-tight">
                <span className="block xl:inline">Your Seattle Space,</span>{' '}
                <span className="block text-blue-600 xl:inline">Spotlessly Cleaned. Guaranteed.</span>
              </h1>
              
              <p className="mt-3 text-base text-gray-600 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0 font-medium">
                Top-rated local cleaners. Upfront pricing. No hidden fees. We bring the shine back to your home or office so you can focus on what matters.
              </p>
              
              <div className="mt-8 sm:mt-12 sm:flex sm:justify-center lg:justify-start gap-4">
                <div className="rounded-md shadow w-full sm:w-auto">
                  <a href="#quote" className="w-full flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-xl text-white bg-orange-500 hover:bg-orange-600 md:py-4 md:text-lg md:px-10 transition-all shadow-lg hover:shadow-xl">
                    Get Your Free Quote Instantly
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </div>
                <div className="mt-3 sm:mt-0 sm:ml-3 w-full sm:w-auto">
                  <a href="tel:5551234567" className="w-full flex items-center justify-center px-8 py-4 border-2 border-gray-200 text-base font-bold rounded-xl text-gray-700 bg-white hover:bg-gray-50 hover:border-gray-300 md:py-4 md:text-lg md:px-10 transition-all">
                    <Phone className="mr-2 h-5 w-5 text-blue-600" />
                    Call: (555) 123-4567
                  </a>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
        <img
          className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full"
          src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=2070&auto=format&fit=crop"
          alt="Professional cleaner in uniform wiping a counter"
          referrerPolicy="no-referrer"
        />
        {/* Gradient overlay for blending on mobile */}
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent lg:hidden"></div>
      </div>
    </section>
  );
}
