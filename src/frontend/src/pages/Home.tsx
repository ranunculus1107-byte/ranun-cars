import { useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  ChevronRight,
  CreditCard,
  Headphones,
  Search,
  Shield,
  Star,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const HERO_SLIDES = [
  {
    url: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1600&q=80",
    alt: "BMW luxury car",
  },
  {
    url: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1600&q=80",
    alt: "Luxury car front view",
  },
  {
    url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80",
    alt: "Porsche sports car",
  },
  {
    url: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1600&q=80",
    alt: "Sports car side view",
  },
  {
    url: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=1600&q=80",
    alt: "Premium motorcycle",
  },
];

const FEATURED_VEHICLES = [
  {
    id: "f1",
    name: "BMW M5",
    type: "car",
    price: "\u20b995,00,000",
    imageUrl:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80",
  },
  {
    id: "f2",
    name: "Ferrari 488",
    type: "car",
    price: "\u20b93,50,00,000",
    imageUrl:
      "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=600&q=80",
  },
  {
    id: "f3",
    name: "Kawasaki Ninja ZX-10R",
    type: "bike",
    price: "\u20b915,99,000",
    imageUrl:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  },
  {
    id: "f4",
    name: "Royal Enfield Bullet 350",
    type: "bike",
    price: "\u20b91,74,000",
    imageUrl:
      "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=600&q=80",
  },
  {
    id: "f5",
    name: "Volvo FH16",
    type: "heavy",
    price: "\u20b91,20,00,000",
    imageUrl:
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&q=80",
  },
  {
    id: "f6",
    name: "TATA Starbus",
    type: "heavy",
    price: "\u20b935,00,000",
    imageUrl:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=600&q=80",
  },
];

const STATS = [
  { value: "10+", label: "Premium Cars" },
  { value: "10+", label: "Sport Bikes" },
  { value: "10+", label: "Heavy Vehicles" },
  { value: "100%", label: "Genuine Listings" },
];

const WHY_CARDS = [
  {
    icon: Shield,
    title: "Verified Owners",
    description:
      "Every vehicle listing is thoroughly verified with complete documentation, ownership history, and authentication certificates.",
  },
  {
    icon: CreditCard,
    title: "Easy Financing",
    description:
      "Flexible EMI options starting from 0% interest with top Indian banks. Get instant approval and drive home today.",
  },
  {
    icon: Headphones,
    title: "Expert Support",
    description:
      "24/7 dedicated support from our certified automotive specialists to help you at every step of your purchase journey.",
  },
];

const TYPE_BADGE_COLORS: Record<string, string> = {
  car: "bg-blue-900/60 text-blue-300 border border-blue-700/40",
  bike: "bg-purple-900/60 text-purple-300 border border-purple-700/40",
  heavy: "bg-green-900/60 text-green-300 border border-green-700/40",
};

export default function Home() {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleStats, setVisibleStats] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  const goToSlide = useCallback((idx: number) => {
    setCurrentSlide(idx);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisibleStats(true);
      },
      { threshold: 0.3 },
    );
    const el = statsRef.current;
    if (el) observer.observe(el);
    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate({
        to: "/vehicles",
        search: { search: searchQuery.trim() } as never,
      });
    } else {
      navigate({ to: "/vehicles" });
    }
  };

  const scrollToStats = () => {
    statsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-dark" data-ocid="home.page">
      {/* HERO SECTION */}
      <section
        className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
        data-ocid="home.hero.section"
      >
        {/* Background slides */}
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.url}
            className="absolute inset-0 transition-opacity duration-1000"
            style={{ opacity: idx === currentSlide ? 1 : 0 }}
            aria-hidden={idx !== currentSlide}
          >
            <img
              src={slide.url}
              alt={slide.alt}
              className="w-full h-full object-cover"
              loading={idx === 0 ? "eager" : "lazy"}
            />
          </div>
        ))}

        {/* Dark overlay */}
        <div
          className="absolute inset-0 z-10"
          style={{ background: "rgba(0,0,0,0.55)" }}
        />
        {/* Bottom fade to bg */}
        <div className="absolute bottom-0 left-0 right-0 h-32 z-10 pointer-events-none hero-gradient" />

        {/* Center content */}
        <div className="relative z-20 text-center px-4 max-w-3xl mx-auto">
          <span
            className="inline-block text-xs font-semibold tracking-[0.4em] uppercase mb-4 px-4 py-2 rounded-full"
            style={{
              color: "#FFD700",
              background: "rgba(255,215,0,0.1)",
              border: "1px solid rgba(255,215,0,0.3)",
            }}
          >
            RANUN CARS
          </span>

          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-4 leading-tight"
            style={{ color: "#f5f5f5", fontFamily: "var(--font-display)" }}
          >
            Drive Your
            <span className="block gold-text-gradient">Dream</span>
          </h1>

          <p
            className="text-base sm:text-lg mb-8 max-w-xl mx-auto leading-relaxed"
            style={{ color: "rgba(245,245,245,0.75)" }}
          >
            Premium Vehicles. Unmatched Quality. Your Journey Starts Here.
          </p>

          {/* Search Bar */}
          <div
            className="flex items-center gap-0 mb-8 mx-auto max-w-lg rounded-full overflow-hidden smooth-transition"
            style={{
              background: "rgba(15,15,30,0.85)",
              border: "1.5px solid rgba(255,215,0,0.3)",
              backdropFilter: "blur(12px)",
            }}
          >
            <Search
              className="ml-4 shrink-0"
              size={18}
              style={{ color: "#FFD700" }}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Search by vehicle name, type..."
              className="flex-1 bg-transparent px-3 py-4 text-sm outline-none min-w-0"
              style={{ color: "#f5f5f5" }}
              data-ocid="home.search_input"
              aria-label="Search vehicles"
            />
            <button
              type="button"
              onClick={handleSearch}
              className="px-5 py-4 text-sm font-semibold tracking-wide shrink-0 smooth-transition hover:brightness-110"
              style={{ background: "#FFD700", color: "#0f0f1e" }}
              data-ocid="home.search.submit_button"
            >
              Search
            </button>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              type="button"
              onClick={() => navigate({ to: "/vehicles" })}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-sm tracking-wide smooth-transition hover:brightness-110 hover:scale-105"
              style={{ background: "#FFD700", color: "#0f0f1e" }}
              data-ocid="home.explore_vehicles.primary_button"
            >
              Explore Vehicles <ChevronRight size={16} />
            </button>
            <button
              type="button"
              onClick={scrollToStats}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-sm tracking-wide smooth-transition hover:scale-105"
              style={{
                color: "#FFD700",
                border: "1.5px solid #FFD700",
                background: "transparent",
              }}
              data-ocid="home.learn_more.secondary_button"
            >
              Learn More <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Dot indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.url}
              type="button"
              onClick={() => goToSlide(idx)}
              className="rounded-full smooth-transition"
              style={{
                width: idx === currentSlide ? "24px" : "8px",
                height: "8px",
                background:
                  idx === currentSlide ? "#FFD700" : "rgba(255,215,0,0.35)",
              }}
              aria-label={`Go to slide ${idx + 1}`}
              data-ocid={`home.carousel.dot.${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* STATS BAR */}
      <section
        ref={statsRef}
        id="stats"
        className="bg-navy py-12 border-y"
        style={{ borderColor: "rgba(255,215,0,0.12)" }}
        data-ocid="home.stats.section"
      >
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className="flex flex-col items-center smooth-transition"
              style={{
                opacity: visibleStats ? 1 : 0,
                transform: visibleStats ? "translateY(0)" : "translateY(20px)",
                transitionDelay: `${i * 100}ms`,
              }}
            >
              <span
                className="text-4xl font-bold mb-1"
                style={{ color: "#FFD700", fontFamily: "var(--font-display)" }}
              >
                {stat.value}
              </span>
              <span
                className="text-sm tracking-wide uppercase"
                style={{ color: "rgba(245,245,245,0.7)" }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED VEHICLES */}
      <section
        className="section-gradient py-20 px-4"
        data-ocid="home.featured.section"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-3xl sm:text-4xl font-bold mb-3"
              style={{ color: "#f5f5f5", fontFamily: "var(--font-display)" }}
            >
              Featured Vehicles
            </h2>
            <div
              className="mx-auto mt-2 mb-4 rounded-full"
              style={{ width: "64px", height: "3px", background: "#FFD700" }}
            />
            <p
              className="text-sm max-w-md mx-auto"
              style={{ color: "rgba(245,245,245,0.55)" }}
            >
              Handpicked premium vehicles from verified owners across India
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
            {FEATURED_VEHICLES.map((v, idx) => (
              <div
                key={v.id}
                className="card-luxury rounded-2xl overflow-hidden cursor-pointer group"
                style={{ width: "280px" }}
                data-ocid={`home.featured.item.${idx + 1}`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={v.imageUrl}
                    alt={v.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 50%, rgba(10,10,20,0.8) 100%)",
                    }}
                  />
                  <span
                    className={`absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${TYPE_BADGE_COLORS[v.type]}`}
                  >
                    {v.type}
                  </span>
                </div>
                <div className="p-4">
                  <h3
                    className="font-bold text-base mb-1 truncate"
                    style={{
                      color: "#f5f5f5",
                      fontFamily: "var(--font-display)",
                    }}
                  >
                    {v.name}
                  </h3>
                  <p
                    className="text-sm font-semibold mb-4"
                    style={{ color: "#FFD700" }}
                  >
                    {v.price}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate({ to: "/vehicles" })}
                    className="w-full py-2 rounded-lg text-xs font-semibold tracking-wide smooth-transition hover:brightness-110"
                    style={{
                      background: "rgba(255,215,0,0.1)",
                      color: "#FFD700",
                      border: "1px solid rgba(255,215,0,0.3)",
                    }}
                    data-ocid={`home.featured.view_details.${idx + 1}`}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-navy py-20 px-4" data-ocid="home.why_us.section">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-3xl sm:text-4xl font-bold mb-3"
              style={{ color: "#f5f5f5", fontFamily: "var(--font-display)" }}
            >
              Why Choose Us
            </h2>
            <div
              className="mx-auto mt-2 mb-4 rounded-full"
              style={{ width: "64px", height: "3px", background: "#FFD700" }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {WHY_CARDS.map((card, idx) => (
              <div
                key={card.title}
                className="card-luxury rounded-2xl p-8 text-center group smooth-transition"
                data-ocid={`home.why_us.card.${idx + 1}`}
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5 smooth-transition group-hover:scale-110"
                  style={{
                    background: "rgba(255,215,0,0.1)",
                    border: "1px solid rgba(255,215,0,0.3)",
                  }}
                >
                  <card.icon size={24} style={{ color: "#FFD700" }} />
                </div>
                <h3
                  className="font-bold text-lg mb-3"
                  style={{
                    color: "#f5f5f5",
                    fontFamily: "var(--font-display)",
                  }}
                >
                  {card.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "rgba(245,245,245,0.6)" }}
                >
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL STRIP */}
      <section
        className="py-10 px-4 border-y"
        style={{
          borderColor: "rgba(255,215,0,0.08)",
          background: "rgba(255,215,0,0.03)",
        }}
      >
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-8 text-center">
          {[
            {
              stars: 5,
              quote: '"Found my dream BMW in just 2 days!"',
              name: "Arjun Sharma, Delhi",
            },
            {
              stars: 5,
              quote: '"Smooth financing & zero hassle process."',
              name: "Priya Nair, Bangalore",
            },
            {
              stars: 5,
              quote: '"Genuine listing, verified seller \u2014 10/10."',
              name: "Karan Mehta, Mumbai",
            },
          ].map((t) => (
            <div key={t.name} className="flex-1">
              <div className="flex justify-center gap-0.5 mb-2">
                {["star-1", "star-2", "star-3", "star-4", "star-5"]
                  .slice(0, t.stars)
                  .map((starKey) => (
                    <Star
                      key={starKey}
                      size={13}
                      fill="#FFD700"
                      style={{ color: "#FFD700" }}
                    />
                  ))}
              </div>
              <p
                className="text-sm italic mb-1"
                style={{ color: "rgba(245,245,245,0.7)" }}
              >
                {t.quote}
              </p>
              <p className="text-xs" style={{ color: "rgba(255,215,0,0.6)" }}>
                {t.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section
        className="py-24 px-4 text-center bg-dark"
        data-ocid="home.cta.section"
      >
        <div className="max-w-2xl mx-auto">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 gold-text-gradient"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Find Your Perfect Vehicle Today
          </h2>
          <p
            className="text-base mb-8"
            style={{ color: "rgba(245,245,245,0.6)" }}
          >
            Browse over 30+ handpicked premium vehicles. Cars, bikes, and heavy
            vehicles \u2014 all verified.
          </p>
          <button
            type="button"
            onClick={() => navigate({ to: "/vehicles" })}
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full font-semibold text-sm tracking-wide smooth-transition hover:brightness-110 hover:scale-105"
            style={{ background: "#FFD700", color: "#0f0f1e" }}
            data-ocid="home.cta.browse_all.primary_button"
          >
            Browse All Vehicles <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
}
