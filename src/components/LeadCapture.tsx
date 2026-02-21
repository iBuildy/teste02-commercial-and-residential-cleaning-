export default function LeadCapture() {
  return (
    <section className="py-16 sm:py-24 bg-blue-900 relative overflow-hidden" id="quote">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-8 md:p-12 bg-blue-50 flex flex-col justify-center">
              <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
                Ready for a Cleaner Space?
              </h2>
              <p className="text-lg text-gray-600 font-medium mb-8">
                Fill out the form to get your instant, no-obligation quote. We usually respond within 15 minutes during business hours.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center text-gray-700 font-medium">
                  <span className="h-6 w-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center mr-3 font-bold text-sm">✓</span>
                  No credit card required
                </li>
                <li className="flex items-center text-gray-700 font-medium">
                  <span className="h-6 w-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center mr-3 font-bold text-sm">✓</span>
                  Secure & confidential
                </li>
                <li className="flex items-center text-gray-700 font-medium">
                  <span className="h-6 w-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center mr-3 font-bold text-sm">✓</span>
                  Accurate upfront pricing
                </li>
              </ul>
            </div>
            
            <div className="p-8 md:p-12">
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-1">Full Name</label>
                  <input type="text" id="name" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-colors bg-gray-50 focus:bg-white font-medium" placeholder="John Doe" />
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-bold text-gray-700 mb-1">Phone Number</label>
                    <input type="tel" id="phone" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-colors bg-gray-50 focus:bg-white font-medium" placeholder="(555) 000-0000" />
                  </div>
                  <div>
                    <label htmlFor="zip" className="block text-sm font-bold text-gray-700 mb-1">Zip Code</label>
                    <input type="text" id="zip" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-colors bg-gray-50 focus:bg-white font-medium" placeholder="98101" />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-1">Email Address</label>
                  <input type="email" id="email" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-colors bg-gray-50 focus:bg-white font-medium" placeholder="john@example.com" />
                </div>
                
                <div>
                  <label htmlFor="service" className="block text-sm font-bold text-gray-700 mb-1">Service Needed</label>
                  <select id="service" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-colors bg-gray-50 focus:bg-white font-medium text-gray-900">
                    <option value="">Select a service...</option>
                    <option value="standard">Standard Clean</option>
                    <option value="deep">Deep Clean</option>
                    <option value="move">Move-In / Move-Out</option>
                    <option value="office">Office / Commercial</option>
                  </select>
                </div>
                
                <button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 text-lg mt-4">
                  Send My Quote
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
