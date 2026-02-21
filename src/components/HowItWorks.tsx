import { Calculator, CalendarCheck, Coffee } from 'lucide-react';

const steps = [
  {
    id: 1,
    name: 'Get an Instant Price',
    description: 'Tell us about your space and get a transparent price instantly. No hidden fees or surprises.',
    icon: Calculator,
  },
  {
    id: 2,
    name: 'Book Your Time',
    description: 'Choose a date and time that works for you. We offer flexible scheduling to fit your busy life.',
    icon: CalendarCheck,
  },
  {
    id: 3,
    name: 'Relax while we clean',
    description: 'Our vetted professionals will arrive on time and leave your space spotless. Enjoy your free time!',
    icon: Coffee,
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 sm:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Clean Home in 3 Simple Steps
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto font-medium">
            We've made it incredibly easy to get your space cleaned.
          </p>
        </div>

        <div className="mt-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            {steps.map((step) => (
              <div key={step.id} className="relative flex flex-col items-center text-center">
                <div className="flex items-center justify-center h-20 w-20 rounded-2xl bg-blue-100 text-blue-600 mb-6 shadow-sm border border-blue-200">
                  <step.icon className="h-10 w-10" aria-hidden="true" />
                </div>
                <div className="absolute top-10 left-1/2 w-full h-0.5 bg-gray-200 -z-10 hidden md:block" style={{ transform: 'translateX(50%)' }}></div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  <span className="text-blue-600 mr-2">{step.id}.</span>
                  {step.name}
                </h3>
                <p className="text-base text-gray-600 font-medium">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
