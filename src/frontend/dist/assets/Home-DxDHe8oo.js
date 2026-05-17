import { c as createLucideIcon, u as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-Bf3S7Ma-.js";
import { S as Search } from "./search-BebDFseb.js";
import { S as Shield, a as Star } from "./star-QLOQp9Ji.js";
import { C as CreditCard } from "./credit-card-QRqrP7E8.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
      key: "1xhozi"
    }
  ]
];
const Headphones = createLucideIcon("headphones", __iconNode);
const HERO_SLIDES = [
  {
    url: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1600&q=80",
    alt: "BMW luxury car"
  },
  {
    url: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1600&q=80",
    alt: "Luxury car front view"
  },
  {
    url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80",
    alt: "Porsche sports car"
  },
  {
    url: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1600&q=80",
    alt: "Sports car side view"
  },
  {
    url: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=1600&q=80",
    alt: "Premium motorcycle"
  }
];
const FEATURED_VEHICLES = [
  {
    id: "f1",
    name: "BMW M5",
    type: "car",
    price: "₹95,00,000",
    imageUrl: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80"
  },
  {
    id: "f2",
    name: "Ferrari 488",
    type: "car",
    price: "₹3,50,00,000",
    imageUrl: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=600&q=80"
  },
  {
    id: "f3",
    name: "Kawasaki Ninja ZX-10R",
    type: "bike",
    price: "₹15,99,000",
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80"
  },
  {
    id: "f4",
    name: "Royal Enfield Bullet 350",
    type: "bike",
    price: "₹1,74,000",
    imageUrl: "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=600&q=80"
  },
  {
    id: "f5",
    name: "Volvo FH16",
    type: "heavy",
    price: "₹1,20,00,000",
    imageUrl: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&q=80"
  },
  {
    id: "f6",
    name: "TATA Starbus",
    type: "heavy",
    price: "₹35,00,000",
    imageUrl: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=600&q=80"
  }
];
const STATS = [
  { value: "10+", label: "Premium Cars" },
  { value: "10+", label: "Sport Bikes" },
  { value: "10+", label: "Heavy Vehicles" },
  { value: "100%", label: "Genuine Listings" }
];
const WHY_CARDS = [
  {
    icon: Shield,
    title: "Verified Owners",
    description: "Every vehicle listing is thoroughly verified with complete documentation, ownership history, and authentication certificates."
  },
  {
    icon: CreditCard,
    title: "Easy Financing",
    description: "Flexible EMI options starting from 0% interest with top Indian banks. Get instant approval and drive home today."
  },
  {
    icon: Headphones,
    title: "Expert Support",
    description: "24/7 dedicated support from our certified automotive specialists to help you at every step of your purchase journey."
  }
];
const TYPE_BADGE_COLORS = {
  car: "bg-blue-900/60 text-blue-300 border border-blue-700/40",
  bike: "bg-purple-900/60 text-purple-300 border border-purple-700/40",
  heavy: "bg-green-900/60 text-green-300 border border-green-700/40"
};
function Home() {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = reactExports.useState(0);
  const [searchQuery, setSearchQuery] = reactExports.useState("");
  const [visibleStats, setVisibleStats] = reactExports.useState(false);
  const statsRef = reactExports.useRef(null);
  const goToSlide = reactExports.useCallback((idx) => {
    setCurrentSlide(idx);
  }, []);
  reactExports.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3e3);
    return () => clearInterval(timer);
  }, []);
  reactExports.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisibleStats(true);
      },
      { threshold: 0.3 }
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
        search: { search: searchQuery.trim() }
      });
    } else {
      navigate({ to: "/vehicles" });
    }
  };
  const scrollToStats = () => {
    var _a;
    (_a = statsRef.current) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-dark", "data-ocid": "home.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative min-h-[90vh] flex items-center justify-center overflow-hidden",
        "data-ocid": "home.hero.section",
        children: [
          HERO_SLIDES.map((slide, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 transition-opacity duration-1000",
              style: { opacity: idx === currentSlide ? 1 : 0 },
              "aria-hidden": idx !== currentSlide,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: slide.url,
                  alt: slide.alt,
                  className: "w-full h-full object-cover",
                  loading: idx === 0 ? "eager" : "lazy"
                }
              )
            },
            slide.url
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 z-10",
              style: { background: "rgba(0,0,0,0.55)" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 right-0 h-32 z-10 pointer-events-none hero-gradient" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-20 text-center px-4 max-w-3xl mx-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "inline-block text-xs font-semibold tracking-[0.4em] uppercase mb-4 px-4 py-2 rounded-full",
                style: {
                  color: "#FFD700",
                  background: "rgba(255,215,0,0.1)",
                  border: "1px solid rgba(255,215,0,0.3)"
                },
                children: "RANUN CARS"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "h1",
              {
                className: "text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-4 leading-tight",
                style: { color: "#f5f5f5", fontFamily: "var(--font-display)" },
                children: [
                  "Drive Your",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block gold-text-gradient", children: "Dream" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-base sm:text-lg mb-8 max-w-xl mx-auto leading-relaxed",
                style: { color: "rgba(245,245,245,0.75)" },
                children: "Premium Vehicles. Unmatched Quality. Your Journey Starts Here."
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center gap-0 mb-8 mx-auto max-w-lg rounded-full overflow-hidden smooth-transition",
                style: {
                  background: "rgba(15,15,30,0.85)",
                  border: "1.5px solid rgba(255,215,0,0.3)",
                  backdropFilter: "blur(12px)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Search,
                    {
                      className: "ml-4 shrink-0",
                      size: 18,
                      style: { color: "#FFD700" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      type: "text",
                      value: searchQuery,
                      onChange: (e) => setSearchQuery(e.target.value),
                      onKeyDown: (e) => e.key === "Enter" && handleSearch(),
                      placeholder: "Search by vehicle name, type...",
                      className: "flex-1 bg-transparent px-3 py-4 text-sm outline-none min-w-0",
                      style: { color: "#f5f5f5" },
                      "data-ocid": "home.search_input",
                      "aria-label": "Search vehicles"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: handleSearch,
                      className: "px-5 py-4 text-sm font-semibold tracking-wide shrink-0 smooth-transition hover:brightness-110",
                      style: { background: "#FFD700", color: "#0f0f1e" },
                      "data-ocid": "home.search.submit_button",
                      children: "Search"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-4 justify-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => navigate({ to: "/vehicles" }),
                  className: "flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-sm tracking-wide smooth-transition hover:brightness-110 hover:scale-105",
                  style: { background: "#FFD700", color: "#0f0f1e" },
                  "data-ocid": "home.explore_vehicles.primary_button",
                  children: [
                    "Explore Vehicles ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 16 })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: scrollToStats,
                  className: "flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-sm tracking-wide smooth-transition hover:scale-105",
                  style: {
                    color: "#FFD700",
                    border: "1.5px solid #FFD700",
                    background: "transparent"
                  },
                  "data-ocid": "home.learn_more.secondary_button",
                  children: [
                    "Learn More ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 16 })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2", children: HERO_SLIDES.map((slide, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => goToSlide(idx),
              className: "rounded-full smooth-transition",
              style: {
                width: idx === currentSlide ? "24px" : "8px",
                height: "8px",
                background: idx === currentSlide ? "#FFD700" : "rgba(255,215,0,0.35)"
              },
              "aria-label": `Go to slide ${idx + 1}`,
              "data-ocid": `home.carousel.dot.${idx + 1}`
            },
            slide.url
          )) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        ref: statsRef,
        id: "stats",
        className: "bg-navy py-12 border-y",
        style: { borderColor: "rgba(255,215,0,0.12)" },
        "data-ocid": "home.stats.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-5xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-4 gap-8 text-center", children: STATS.map((stat, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center smooth-transition",
            style: {
              opacity: visibleStats ? 1 : 0,
              transform: visibleStats ? "translateY(0)" : "translateY(20px)",
              transitionDelay: `${i * 100}ms`
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-4xl font-bold mb-1",
                  style: { color: "#FFD700", fontFamily: "var(--font-display)" },
                  children: stat.value
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-sm tracking-wide uppercase",
                  style: { color: "rgba(245,245,245,0.7)" },
                  children: stat.label
                }
              )
            ]
          },
          stat.label
        )) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "section-gradient py-20 px-4",
        "data-ocid": "home.featured.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h2",
              {
                className: "text-3xl sm:text-4xl font-bold mb-3",
                style: { color: "#f5f5f5", fontFamily: "var(--font-display)" },
                children: "Featured Vehicles"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "mx-auto mt-2 mb-4 rounded-full",
                style: { width: "64px", height: "3px", background: "#FFD700" }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-sm max-w-md mx-auto",
                style: { color: "rgba(245,245,245,0.55)" },
                children: "Handpicked premium vehicles from verified owners across India"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center", children: FEATURED_VEHICLES.map((v, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "card-luxury rounded-2xl overflow-hidden cursor-pointer group",
              style: { width: "280px" },
              "data-ocid": `home.featured.item.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-48 overflow-hidden", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: v.imageUrl,
                      alt: v.name,
                      className: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-110",
                      loading: "lazy"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "absolute inset-0",
                      style: {
                        background: "linear-gradient(180deg, transparent 50%, rgba(10,10,20,0.8) 100%)"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${TYPE_BADGE_COLORS[v.type]}`,
                      children: v.type
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h3",
                    {
                      className: "font-bold text-base mb-1 truncate",
                      style: {
                        color: "#f5f5f5",
                        fontFamily: "var(--font-display)"
                      },
                      children: v.name
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-sm font-semibold mb-4",
                      style: { color: "#FFD700" },
                      children: v.price
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => navigate({ to: "/vehicles" }),
                      className: "w-full py-2 rounded-lg text-xs font-semibold tracking-wide smooth-transition hover:brightness-110",
                      style: {
                        background: "rgba(255,215,0,0.1)",
                        color: "#FFD700",
                        border: "1px solid rgba(255,215,0,0.3)"
                      },
                      "data-ocid": `home.featured.view_details.${idx + 1}`,
                      children: "View Details"
                    }
                  )
                ] })
              ]
            },
            v.id
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-navy py-20 px-4", "data-ocid": "home.why_us.section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h2",
          {
            className: "text-3xl sm:text-4xl font-bold mb-3",
            style: { color: "#f5f5f5", fontFamily: "var(--font-display)" },
            children: "Why Choose Us"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "mx-auto mt-2 mb-4 rounded-full",
            style: { width: "64px", height: "3px", background: "#FFD700" }
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-6", children: WHY_CARDS.map((card, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "card-luxury rounded-2xl p-8 text-center group smooth-transition",
          "data-ocid": `home.why_us.card.${idx + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5 smooth-transition group-hover:scale-110",
                style: {
                  background: "rgba(255,215,0,0.1)",
                  border: "1px solid rgba(255,215,0,0.3)"
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(card.icon, { size: 24, style: { color: "#FFD700" } })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h3",
              {
                className: "font-bold text-lg mb-3",
                style: {
                  color: "#f5f5f5",
                  fontFamily: "var(--font-display)"
                },
                children: card.title
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-sm leading-relaxed",
                style: { color: "rgba(245,245,245,0.6)" },
                children: card.description
              }
            )
          ]
        },
        card.title
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-10 px-4 border-y",
        style: {
          borderColor: "rgba(255,215,0,0.08)",
          background: "rgba(255,215,0,0.03)"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-8 text-center", children: [
          {
            stars: 5,
            quote: '"Found my dream BMW in just 2 days!"',
            name: "Arjun Sharma, Delhi"
          },
          {
            stars: 5,
            quote: '"Smooth financing & zero hassle process."',
            name: "Priya Nair, Bangalore"
          },
          {
            stars: 5,
            quote: '"Genuine listing, verified seller — 10/10."',
            name: "Karan Mehta, Mumbai"
          }
        ].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center gap-0.5 mb-2", children: ["star-1", "star-2", "star-3", "star-4", "star-5"].slice(0, t.stars).map((starKey) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Star,
            {
              size: 13,
              fill: "#FFD700",
              style: { color: "#FFD700" }
            },
            starKey
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-sm italic mb-1",
              style: { color: "rgba(245,245,245,0.7)" },
              children: t.quote
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", style: { color: "rgba(255,215,0,0.6)" }, children: t.name })
        ] }, t.name)) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-24 px-4 text-center bg-dark",
        "data-ocid": "home.cta.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: "text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 gold-text-gradient",
              style: { fontFamily: "var(--font-display)" },
              children: "Find Your Perfect Vehicle Today"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-base mb-8",
              style: { color: "rgba(245,245,245,0.6)" },
              children: "Browse over 30+ handpicked premium vehicles. Cars, bikes, and heavy vehicles \\u2014 all verified."
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => navigate({ to: "/vehicles" }),
              className: "inline-flex items-center gap-2 px-10 py-4 rounded-full font-semibold text-sm tracking-wide smooth-transition hover:brightness-110 hover:scale-105",
              style: { background: "#FFD700", color: "#0f0f1e" },
              "data-ocid": "home.cta.browse_all.primary_button",
              children: [
                "Browse All Vehicles ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16 })
              ]
            }
          )
        ] })
      }
    )
  ] });
}
export {
  Home as default
};
