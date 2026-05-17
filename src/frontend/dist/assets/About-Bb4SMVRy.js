import { c as createLucideIcon, j as jsxRuntimeExports, M as Mail, P as Phone, b as MapPin, F as Facebook, I as Instagram, T as Twitter, Y as Youtube, r as reactExports } from "./index-Bf3S7Ma-.js";
import { S as Shield, a as Star } from "./star-QLOQp9Ji.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m11 17 2 2a1 1 0 1 0 3-3", key: "efffak" }],
  [
    "path",
    {
      d: "m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4",
      key: "9pr0kb"
    }
  ],
  ["path", { d: "m21 3 1 11h-2", key: "1tisrp" }],
  ["path", { d: "M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3", key: "1uvwmv" }],
  ["path", { d: "M3 4h8", key: "1ep09j" }]
];
const Handshake = createLucideIcon("handshake", __iconNode);
function useInView(threshold = 0.15) {
  const ref = reactExports.useRef(null);
  const [visible, setVisible] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}
function FadeIn({
  children,
  delay = 0,
  direction = "up",
  className = ""
}) {
  const { ref, visible } = useInView();
  const translate = direction === "up" ? "translateY(40px)" : direction === "left" ? "translateX(-40px)" : direction === "right" ? "translateX(40px)" : "none";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      ref,
      className,
      style: {
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : translate,
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`
      },
      children
    }
  );
}
const stats = [
  { value: "500+", label: "Vehicles Sold" },
  { value: "1200+", label: "Happy Customers" },
  { value: "8+", label: "Years Experience" },
  { value: "50+", label: "Verified Dealers" }
];
const values = [
  {
    icon: Shield,
    title: "Integrity",
    desc: "Every listing verified, every transaction transparent."
  },
  {
    icon: Star,
    title: "Excellence",
    desc: "Curated selection of premium vehicles only."
  },
  {
    icon: Handshake,
    title: "Trust",
    desc: "Customer satisfaction is our highest priority."
  }
];
const team = [
  {
    name: "Ranjit Kumar",
    role: "Founder & CEO",
    bio: "Visionary behind India's most trusted luxury vehicle marketplace.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80"
  },
  {
    name: "Sunita Rao",
    role: "Head of Sales",
    bio: "Drives revenue with a customer-first approach and 12 years of expertise.",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80"
  },
  {
    name: "Aakash Patel",
    role: "Vehicle Inspector",
    bio: "Ensures every vehicle meets Ranun Cars' uncompromising quality standards.",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80"
  },
  {
    name: "Meera Iyer",
    role: "Customer Relations",
    bio: "Crafts seamless buying journeys from first inquiry to final handover.",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80"
  }
];
const contacts = [
  { icon: Mail, label: "Email", value: "contact@ranuncars.in" },
  { icon: Phone, label: "Phone", value: "+91-80-4567-8900" },
  {
    icon: MapPin,
    label: "Address",
    value: "42 MG Road, Bengaluru, Karnataka 560001"
  }
];
const socials = [
  { icon: Facebook, label: "Facebook" },
  { icon: Instagram, label: "Instagram" },
  { icon: Twitter, label: "Twitter" },
  { icon: Youtube, label: "YouTube" }
];
function About() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen",
      style: { backgroundColor: "#0f0f1e", color: "#f5f5f5" },
      "data-ocid": "about.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            className: "relative min-h-[60vh] flex items-center justify-center overflow-hidden",
            style: {
              background: "linear-gradient(135deg, #0f0f1e 0%, #1a1a2e 40%, #0f0f1e 100%)"
            },
            "data-ocid": "about.hero.section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute inset-0 pointer-events-none",
                  "aria-hidden": true,
                  style: {
                    backgroundImage: "radial-gradient(ellipse 60% 40% at 50% 60%, rgba(255,215,0,0.06) 0%, transparent 70%)"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute inset-0 pointer-events-none opacity-10",
                  "aria-hidden": true,
                  style: {
                    backgroundImage: "repeating-linear-gradient(45deg, rgba(255,215,0,0.08) 0px, rgba(255,215,0,0.08) 1px, transparent 1px, transparent 60px)"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative text-center px-4 z-10", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { direction: "none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs tracking-[0.4em] uppercase mb-4 font-body",
                    style: { color: "rgba(255,215,0,0.55)" },
                    children: "Est. 2018 — Bengaluru, India"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { delay: 120, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h1",
                  {
                    className: "text-5xl md:text-7xl font-bold mb-6 leading-tight gold-text-gradient",
                    style: { fontFamily: "'Playfair Display', serif" },
                    children: "About Ranun Cars"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { delay: 240, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-lg md:text-2xl font-light max-w-2xl mx-auto tracking-wide",
                    style: { color: "rgba(245,245,245,0.7)" },
                    children: "India's Premier Luxury Vehicle Marketplace"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { delay: 360, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-3 mt-10", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "h-px w-20",
                      style: {
                        background: "linear-gradient(90deg, transparent, #ffd700)"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-2 h-2 rounded-full",
                      style: { backgroundColor: "#ffd700" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "h-px w-20",
                      style: {
                        background: "linear-gradient(90deg, #ffd700, transparent)"
                      }
                    }
                  )
                ] }) })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "section",
          {
            className: "py-24 px-4",
            style: { backgroundColor: "#1a1a2e" },
            "data-ocid": "about.story.section",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-16 items-start", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { direction: "left", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "h2",
                  {
                    className: "text-5xl md:text-6xl font-bold leading-tight mb-6",
                    style: {
                      fontFamily: "'Playfair Display', serif",
                      color: "#f5f5f5"
                    },
                    children: [
                      "Our ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-text-gradient", children: "Story" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-1 h-24 rounded-full",
                      style: {
                        background: "linear-gradient(180deg, #ffd700 0%, transparent 100%)"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-sm tracking-widest uppercase font-body",
                      style: { color: "rgba(255,215,0,0.6)" },
                      children: "Premium Vehicles Since 2018"
                    }
                  )
                ] })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { direction: "right", delay: 150, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-6", children: [
                "Ranun Cars was founded in 2018 with a singular vision — to transform the vehicle buying experience in India. We believe that purchasing a vehicle should be as exceptional as the vehicle itself.",
                "Based in Bengaluru, Karnataka, we curate an exclusive selection of premium cars, performance bikes, and heavy-duty commercial vehicles from verified private owners and dealerships across India.",
                "Our platform connects passionate buyers with genuine sellers, ensuring transparent transactions, verified vehicle histories, and end-to-end purchase support including financing solutions."
              ].map((para) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-base leading-8 font-body",
                  style: { color: "rgba(245,245,245,0.75)" },
                  children: para
                },
                para.slice(0, 30)
              )) }) })
            ] }) })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "section",
          {
            className: "py-20 px-4",
            style: { backgroundColor: "#0f0f1e" },
            "data-ocid": "about.stats.section",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-5xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-6", children: stats.map((stat, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { delay: i * 100, direction: "up", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "card-luxury rounded-2xl p-8 text-center group cursor-default",
                "data-ocid": `about.stat.item.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-4xl font-bold mb-2 gold-text-gradient",
                      style: { fontFamily: "'Playfair Display', serif" },
                      children: stat.value
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-sm tracking-widest uppercase font-body",
                      style: { color: "rgba(245,245,245,0.6)" },
                      children: stat.label
                    }
                  )
                ]
              }
            ) }, stat.label)) }) })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "section",
          {
            className: "py-24 px-4",
            style: { backgroundColor: "#1a1a2e" },
            "data-ocid": "about.values.section",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { direction: "up", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-16", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs tracking-[0.4em] uppercase mb-3 font-body",
                    style: { color: "rgba(255,215,0,0.55)" },
                    children: "What Drives Us"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "h2",
                  {
                    className: "text-4xl md:text-5xl font-bold",
                    style: {
                      fontFamily: "'Playfair Display', serif",
                      color: "#f5f5f5"
                    },
                    children: [
                      "Our Mission &",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-text-gradient", children: "Values" })
                    ]
                  }
                )
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-8", children: values.map((v, i) => {
                const Icon = v.icon;
                return /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { delay: i * 150, direction: "up", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "card-luxury rounded-2xl p-10 text-center group",
                    "data-ocid": `about.value.item.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center smooth-transition group-hover:scale-110",
                          style: {
                            background: "rgba(255,215,0,0.1)",
                            border: "1px solid rgba(255,215,0,0.3)"
                          },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 28, style: { color: "#ffd700" } })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "h3",
                        {
                          className: "text-xl font-semibold mb-3",
                          style: {
                            fontFamily: "'Playfair Display', serif",
                            color: "#f5f5f5"
                          },
                          children: v.title
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-sm leading-7 font-body",
                          style: { color: "rgba(245,245,245,0.65)" },
                          children: v.desc
                        }
                      )
                    ]
                  }
                ) }, v.title);
              }) })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "section",
          {
            className: "py-24 px-4",
            style: { backgroundColor: "#0f0f1e" },
            "data-ocid": "about.team.section",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { direction: "up", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-16", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs tracking-[0.4em] uppercase mb-3 font-body",
                    style: { color: "rgba(255,215,0,0.55)" },
                    children: "The People Behind Ranun"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "h2",
                  {
                    className: "text-4xl md:text-5xl font-bold",
                    style: {
                      fontFamily: "'Playfair Display', serif",
                      color: "#f5f5f5"
                    },
                    children: [
                      "Meet Our ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-text-gradient", children: "Team" })
                    ]
                  }
                )
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-8", children: team.map((member, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { delay: i * 120, direction: "up", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "text-center group",
                  "data-ocid": `about.team.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative mx-auto mb-5 w-32 h-32", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "absolute inset-0 rounded-full smooth-transition group-hover:scale-105",
                        style: {
                          background: "linear-gradient(135deg, #ffd700 0%, #cca800 100%)",
                          padding: "2px"
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "img",
                          {
                            src: member.img,
                            alt: member.name,
                            className: "w-full h-full object-cover rounded-full smooth-transition group-hover:scale-110",
                            loading: "lazy"
                          }
                        ) })
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "h3",
                      {
                        className: "font-semibold text-base mb-1",
                        style: {
                          color: "#f5f5f5",
                          fontFamily: "'Playfair Display', serif"
                        },
                        children: member.name
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-xs font-medium mb-2 tracking-wide",
                        style: { color: "#ffd700" },
                        children: member.role
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-xs leading-5 font-body",
                        style: { color: "rgba(245,245,245,0.55)" },
                        children: member.bio
                      }
                    )
                  ]
                }
              ) }, member.name)) })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "section",
          {
            className: "py-24 px-4",
            style: { backgroundColor: "#1a1a2e" },
            "data-ocid": "about.contact.section",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { direction: "up", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-16", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs tracking-[0.4em] uppercase mb-3 font-body",
                    style: { color: "rgba(255,215,0,0.55)" },
                    children: "We'd Love to Hear From You"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "h2",
                  {
                    className: "text-4xl md:text-5xl font-bold",
                    style: {
                      fontFamily: "'Playfair Display', serif",
                      color: "#f5f5f5"
                    },
                    children: [
                      "Get In ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-text-gradient", children: "Touch" })
                    ]
                  }
                )
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-6 mb-14", children: contacts.map((c, i) => {
                const Icon = c.icon;
                return /* @__PURE__ */ jsxRuntimeExports.jsx(FadeIn, { delay: i * 120, direction: "up", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "card-luxury rounded-2xl p-8 text-center group",
                    "data-ocid": `about.contact.item.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center smooth-transition group-hover:scale-110",
                          style: {
                            background: "rgba(255,215,0,0.1)",
                            border: "1px solid rgba(255,215,0,0.25)"
                          },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 22, style: { color: "#ffd700" } })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-xs tracking-widest uppercase mb-2 font-body",
                          style: { color: "rgba(255,215,0,0.55)" },
                          children: c.label
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-sm leading-6 font-body",
                          style: { color: "rgba(245,245,245,0.8)" },
                          children: c.value
                        }
                      )
                    ]
                  }
                ) }, c.label);
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(FadeIn, { direction: "up", delay: 200, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center gap-6", children: socials.map(({ icon: Icon, label }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": label,
                    className: "w-12 h-12 rounded-full flex items-center justify-center smooth-transition hover:scale-110",
                    style: {
                      background: "rgba(255,215,0,0.08)",
                      border: "1px solid rgba(255,215,0,0.2)",
                      color: "#ffd700"
                    },
                    "data-ocid": `about.social.${label.toLowerCase()}.button`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 20 })
                  },
                  label
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-center mt-4 text-xs font-body",
                    style: { color: "rgba(245,245,245,0.35)" },
                    children: "Follow us for the latest listings & updates"
                  }
                )
              ] })
            ] })
          }
        )
      ]
    }
  );
}
export {
  About as default
};
