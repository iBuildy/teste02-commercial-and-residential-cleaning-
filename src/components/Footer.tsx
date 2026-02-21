import { Sparkles, MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="h-8 w-8 text-blue-400" />
              <span className="font-bold text-2xl tracking-tight">Spotless<span className="text-blue-400">Pro</span></span>
            </div>
            <p className="text-gray-400 font-medium mb-6">
              Seattle's most trusted residential and commercial cleaning service. We don't cut corners, we clean them.
            </p>
            <div className="flex space-x-4">
              {/* Social icons could go here */}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-gray-100">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <Phone className="h-5 w-5 text-blue-400 mr-3 mt-0.5 shrink-0" />
                <span className="text-gray-300 font-medium">(555) 123-4567</span>
              </li>
              <li className="flex items-start">
                <Mail className="h-5 w-5 text-blue-400 mr-3 mt-0.5 shrink-0" />
                <span className="text-gray-300 font-medium">hello@spotlesspro.com</span>
              </li>
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-blue-400 mr-3 mt-0.5 shrink-0" />
                <span className="text-gray-300 font-medium">123 Cleaning Ave, Suite 100<br />Seattle, WA 98101</span>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-gray-100">Business Hours</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <Clock className="h-5 w-5 text-blue-400 mr-3 mt-0.5 shrink-0" />
                <div className="text-gray-300 font-medium">
                  <p className="flex justify-between w-40"><span className="text-gray-400">Mon - Fri:</span> 8am - 6pm</p>
                  <p className="flex justify-between w-40 mt-2"><span className="text-gray-400">Saturday:</span> 9am - 4pm</p>
                  <p className="flex justify-between w-40 mt-2"><span className="text-gray-400">Sunday:</span> Closed</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-gray-100">Service Areas</h4>
            <ul className="space-y-2 text-gray-300 font-medium">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Downtown Seattle</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Capitol Hill</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Ballard</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Queen Anne</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Bellevue</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Kirkland</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm font-medium">
            &copy; {new Date().getFullYear()} SpotlessPro Cleaning Services. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm font-medium text-gray-500">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
