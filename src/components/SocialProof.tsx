import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    content: "They arrived exactly on time and did an incredible job. My house hasn't looked this clean since the day we moved in. The upfront pricing was exactly what I paid.",
    author: "Sarah Jenkins",
    role: "Homeowner",
    image: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    id: 2,
    content: "As an office manager, finding reliable cleaners is tough. SpotlessPro has been consistent, thorough, and their team is always professional. Highly recommend.",
    author: "Marcus Chen",
    role: "Office Manager",
    image: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    id: 3,
    content: "I booked a deep clean before hosting family for the holidays. They got stains out of the carpet I thought were permanent. Worth every single penny!",
    author: "Emily Rodriguez",
    role: "Homeowner",
    image: "https://randomuser.me/api/portraits/women/68.jpg"
  }
];

export default function SocialProof() {
  return (
    <section className="py-16 sm:py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Founder Letter */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12 mb-16 max-w-4xl mx-auto flex flex-col md:flex-row gap-8 items-center">
          <img 
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&auto=format&fit=crop" 
            alt="Founder" 
            className="w-32 h-32 rounded-full object-cover border-4 border-blue-100 shrink-0"
            referrerPolicy="no-referrer"
          />
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">A Note from the Owner</h3>
            <p className="text-gray-600 font-medium text-lg italic mb-4">
              "I started this business because I couldn't find a cleaning service in Seattle that was both reliable and transparent about pricing. We treat your home with the same respect we treat our own, and we don't leave until the job is done right. That's my personal promise to you."
            </p>
            <p className="font-bold text-gray-900">— David Miller, Founder of SpotlessPro</p>
          </div>
        </div>

        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Loved by 500+ Locals
          </h2>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 relative">
              <Quote className="absolute top-6 right-6 h-8 w-8 text-blue-100" />
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
              </div>
              <p className="text-gray-700 font-medium mb-6 relative z-10">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4">
                <img src={testimonial.image} alt={testimonial.author} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="font-bold text-gray-900">{testimonial.author}</p>
                  <p className="text-sm text-gray-500 font-medium">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Before & After */}
        <div className="mt-20">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">The Spotless Difference</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            <div className="relative rounded-xl overflow-hidden shadow-md">
              <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1000&auto=format&fit=crop" alt="Before cleaning" className="w-full h-64 object-cover grayscale opacity-80" referrerPolicy="no-referrer" />
              <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded font-bold text-sm backdrop-blur-sm">BEFORE</div>
            </div>
            <div className="relative rounded-xl overflow-hidden shadow-md">
              <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1000&auto=format&fit=crop" alt="After cleaning" className="w-full h-64 object-cover" referrerPolicy="no-referrer" />
              <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded font-bold text-sm shadow-lg">AFTER</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
