import { ShieldCheck, ThumbsUp, MapPin, Dog } from 'lucide-react';

const features = [
  { name: 'Fully Insured & Bonded', icon: ShieldCheck },
  { name: '100% Satisfaction Guarantee', icon: ThumbsUp },
  { name: 'Locally Owned & Operated', icon: MapPin },
  { name: 'Pet Friendly Cleaners', icon: Dog },
];

export default function TrustBar() {
  return (
    <div className="bg-blue-900 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.name} className="flex flex-col items-center text-center">
              <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-800 text-white mb-4">
                <feature.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white tracking-wide">{feature.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
