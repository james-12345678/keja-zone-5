import Navigation from "@/components/Navigation";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

export default function Index() {
  const backgroundImages = [
    "https://cdn.builder.io/api/v1/image/assets%2F46d38b5da69c4cf2922f155fb8ca5864%2F283ac98023d44c159bebd26134fe2e24?format=webp&width=1920&height=1080",
    "https://cdn.builder.io/api/v1/image/assets%2F46d38b5da69c4cf2922f155fb8ca5864%2F71d2b7e7b50446f2b1b1809469e1e639?format=webp&width=1920&height=1080",
    "https://cdn.builder.io/api/v1/image/assets%2F46d38b5da69c4cf2922f155fb8ca5864%2F3a16f815304b4461bd29a7215c82483e?format=webp&width=1920&height=1080",
    "https://cdn.builder.io/api/v1/image/assets%2F46d38b5da69c4cf2922f155fb8ca5864%2Fbf3a211391774c79b92b989085518fad?format=webp&width=1920&height=1080",
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const cities = ["Nairobi", "Eldoret", "Mombasa", "Kisumu", "Nakuru"];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [backgroundImages.length]);

  return (
    <>
      <Navigation />

      {/* Hero Section - Minimal with Subtle Background Image */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url('${backgroundImages[currentImageIndex]}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Sliding overlay for right-to-left effect */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundColor: 'white',
            transform: `translateX(100%)`,
            animation: `slideOverlay 5s ease-in-out forwards`,
          }}
        ></div>
        <style>{`
          @keyframes slideOverlay {
            0% {
              transform: translateX(100%);
            }
            100% {
              transform: translateX(-100%);
            }
          }
        `}</style>
        {/* Strong gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/40"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-40 pb-20">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-light text-white mb-6 tracking-tight drop-shadow-lg">
            Find Your Perfect Home, Faster
          </h1>
          <p className="text-lg sm:text-xl text-white mb-12 font-light max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            kejazone simplifies house hunting by reducing time, cutting costs, and eliminating the risk of fake agents. Discover verified properties across Kenya with confidence.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/catalogue"
              className="inline-flex items-center justify-center gap-2 bg-black hover:bg-black/80 text-white font-light px-8 py-4 rounded transition-all duration-300"
            >
              Browse Properties
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Section - Minimal */}
      <section className="py-16 sm:py-24 md:py-32 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-center text-black mb-16 sm:mb-20 tracking-tight">
            Why kejazone
          </h2>

          <div className="grid md:grid-cols-3 gap-12 sm:gap-8">
            <div className="space-y-4">
              <h3 className="text-lg font-light text-black">Faster Search</h3>
              <p className="text-gray-600 font-light leading-relaxed">
                Verified properties aggregated in one place. Find your home in minutes, not weeks.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-light text-black">Transparent Pricing</h3>
              <p className="text-gray-600 font-light leading-relaxed">
                No hidden fees. No broker commissions. Direct connections with property owners.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-light text-black">Verified Trust</h3>
              <p className="text-gray-600 font-light leading-relaxed">
                Every property authenticated. Every agent verified. Say goodbye to fake listings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal CTA Section */}
      <section className="py-16 sm:py-24 md:py-32 bg-black text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light mb-6 sm:mb-8 tracking-tight">
            Ready to find your home?
          </h2>
          <p className="text-gray-300 font-light mb-10 text-lg">
            Hundreds of verified properties. One platform.
          </p>
          <Link
            to="/catalogue"
            className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-black font-light px-8 py-4 rounded transition-all duration-300"
          >
            View Properties
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="bg-white border-t border-gray-100 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 sm:gap-12 mb-12">
            <div>
              <Link to="/" className="flex items-center gap-2 mb-6">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2F46d38b5da69c4cf2922f155fb8ca5864%2F7c87543a995b49799ee7d0cb44861d7c?format=webp&width=800&height=1200"
                  alt="KejaZone"
                  className="h-10 w-auto"
                />
              </Link>
              <p className="text-gray-600 font-light text-sm">
                Verified homes across Kenya
              </p>
            </div>

            <div>
              <h4 className="font-light text-black mb-4 text-sm uppercase tracking-wide">Navigation</h4>
              <ul className="space-y-3">
                <li><Link to="/" className="text-gray-600 hover:text-black font-light text-sm transition">Home</Link></li>
                <li><Link to="/about" className="text-gray-600 hover:text-black font-light text-sm transition">About</Link></li>
                <li><Link to="/catalogue" className="text-gray-600 hover:text-black font-light text-sm transition">Browse</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-light text-black mb-4 text-sm uppercase tracking-wide">Cities</h4>
              <ul className="space-y-3">
                {cities.map((city) => (
                  <li key={city} className="text-gray-600 font-light text-sm">{city}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-light text-black mb-4 text-sm uppercase tracking-wide">Contact</h4>
              <ul className="space-y-3">
                <li><Link to="/contact" className="text-gray-600 hover:text-black font-light text-sm transition">Email Us</Link></li>
                <li><a href="https://wa.me/254712345678" className="text-gray-600 hover:text-black font-light text-sm transition" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-8 text-center">
            <p className="text-gray-500 font-light text-sm">
              &copy; 2026 kejazone. Verified properties. Real connections.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
