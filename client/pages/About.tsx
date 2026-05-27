import Navigation from "@/components/Navigation";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-100/50 to-gold-light/10 py-8 sm:py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-black mb-4 sm:mb-6">
            Our Story
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-700 max-w-3xl">
            kejazone was born from frustration. We watched friends and family
            waste countless hours, money, and peace of mind searching for homes
            in Kenya.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-8 sm:py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-4 sm:mb-6">
                The Long Road to a Good House
              </h2>
              <p className="text-gray-700 text-base mb-4 leading-relaxed">
                The traditional house hunt in Kenya is a journey filled with
                endless challenges. From fake agents and hidden costs to
                unverified properties and wasted time, the path to finding a
                home has been unnecessarily complicated.
              </p>
              <p className="text-gray-700 text-base mb-6 leading-relaxed">
                We saw families spending months looking at properties, visiting
                the same locations multiple times, only to be misled by agents
                or find the house was already rented. The inefficiency cost them
                thousands in transport, stress, and missed opportunities.
              </p>
              <p className="text-gray-700 text-base leading-relaxed">
                That's when we decided to build kejazone. A platform that puts
                power back in your hands, connects you directly with verified
                property owners, and makes finding your perfect home simple,
                transparent, and trustworthy.
              </p>
            </div>

            {/* Image */}
            <div className="rounded-lg overflow-hidden">
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2Fa64028c6757d4420a0643ea68518ccb6%2F634b16a8dec94cc1bf0a52d5a08fc499?format=webp&width=800&height=1200"
                alt="The Long Road to Finding Home"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-8 sm:py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-6 sm:mb-8">
            Our Mission
          </h2>
          <p className="text-sm text-gray-700 max-w-3xl mx-auto mb-12">
            To revolutionize house hunting in Kenya by creating a transparent,
            efficient, and trustworthy platform that connects people with
            verified homes and eliminates intermediaries, scams, and wasted time.
          </p>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-8">
            <div className="bg-white p-6 sm:p-8 rounded-lg shadow-sm">
              <div className="text-4xl mb-4">✓</div>
              <h3 className="text-lg sm:text-xl font-bold text-black mb-2 sm:mb-3">
                Transparency
              </h3>
              <p className="text-gray-600 text-sm">
                Clear pricing, verified properties, and honest agent information
              </p>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-lg shadow-sm">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-lg sm:text-xl font-bold text-black mb-2 sm:mb-3">
                Efficiency
              </h3>
              <p className="text-gray-600 text-sm">
                Find your home in days, not months. Smart search and filters
              </p>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-lg shadow-sm">
              <div className="text-4xl mb-4">🛡️</div>
              <h3 className="text-lg sm:text-xl font-bold text-black mb-2 sm:mb-3">
                Safety
              </h3>
              <p className="text-gray-600 text-sm">
                Verified listings and authenticated caretakers you can trust
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-black text-white py-8 sm:py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
            Join Thousands Finding Their Perfect Home
          </h2>
          <p className="text-sm text-gray-300 mb-8">
            Start your search today on kejazone
          </p>
          <Link
            to="/catalogue"
            className="inline-block bg-gold-dark hover:bg-gold-dark/90 text-white font-semibold px-8 py-4 rounded-lg transition-colors"
          >
            Browse Kejas
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-6 sm:py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-600">
          <p>&copy; 2026 kejazone. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
