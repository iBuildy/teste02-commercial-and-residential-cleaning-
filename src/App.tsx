/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import HowItWorks from './components/HowItWorks';
import ServicesPricing from './components/ServicesPricing';
import SocialProof from './components/SocialProof';
import LeadCapture from './components/LeadCapture';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Header />
      <main className="flex-grow">
        <Hero />
        <TrustBar />
        <HowItWorks />
        <ServicesPricing />
        <SocialProof />
        <LeadCapture />
      </main>
      <Footer />
    </div>
  );
}
