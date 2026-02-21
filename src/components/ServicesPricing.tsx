import { CheckCircle2 } from 'lucide-react';

const packages = [
  {
    name: 'Standard Clean',
    price: '129',
    description: 'Perfect for regular maintenance of your home.',
    features: [
      'Dust all accessible surfaces',
      'Wipe down exterior of appliances',
      'Clean microwave interior & exterior',
      'Wipe down countertops & cabinets',
      'Clean and sanitize sinks',
      'Vacuum and mop all floors',
      'Clean toilets, tubs, and showers',
      'Empty all trash bins',
      'Make beds (linens left out)',
      'Wipe mirrors and glass fixtures',
    ],
    popular: false,
  },
  {
    name: 'Deep Clean',
    price: '249',
    description: 'Thorough top-to-bottom cleaning for a fresh start.',
    features: [
      'Everything in Standard Clean',
      'Dust baseboards & door frames',
      'Wipe down interior windows',
      'Clean window sills & blinds',
      'Detail clean of grout in showers',
      'Clean inside oven & fridge (add-on)',
      'Spot clean walls and doors',
      'Dust ceiling fans & vents',
      'Move light furniture to clean under',
      'Polish wood furniture',
    ],
    popular: true,
  },
  {
    name: 'Move-In / Move-Out',
    price: '349',
    description: 'Ensure you get your deposit back or start fresh.',
    features: [
      'Everything in Deep Clean',
      'Clean inside all empty cabinets',
      'Clean inside all empty drawers',
      'Clean inside closets',
      'Remove minor scuff marks',
      'Sweep garage or patio area',
      'Deep clean all appliances inside/out',
      'Remove cobwebs from high corners',
      'Sanitize all light switches & knobs',
      'Final walkthrough guarantee',
    ],
    popular: false,
  },
];

export default function ServicesPricing() {
  return (
    <section className="py-16 sm:py-24 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Transparent Pricing. No Surprises.
          </h2>
          <p className="mt-4 text-xl text-gray-600 font-medium">
            Choose the package that fits your needs. All packages include our 100% satisfaction guarantee.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-8">
          {packages.map((pkg) => (
            <div key={pkg.name} className={`relative flex flex-col rounded-2xl border-2 ${pkg.popular ? 'border-blue-600 shadow-xl scale-105 z-10 bg-white' : 'border-gray-200 shadow-sm bg-gray-50'} p-8`}>
              {pkg.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold tracking-wide uppercase">
                    Most Popular
                  </span>
                </div>
              )}
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-900">{pkg.name}</h3>
                <p className="mt-2 text-gray-600 font-medium h-12">{pkg.description}</p>
                <div className="mt-6 flex items-baseline text-5xl font-extrabold text-gray-900">
                  <span className="text-3xl text-gray-500 mr-1">$</span>
                  {pkg.price}
                  <span className="ml-2 text-xl font-medium text-gray-500">starting at</span>
                </div>
              </div>
              
              <ul className="flex-1 space-y-4 mb-8">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <CheckCircle2 className="h-6 w-6 text-green-500 shrink-0 mr-3" />
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <a href="#quote" className={`w-full block text-center px-6 py-4 rounded-xl font-bold text-lg transition-colors ${pkg.popular ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md' : 'bg-gray-200 text-gray-900 hover:bg-gray-300'}`}>
                Book {pkg.name}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
