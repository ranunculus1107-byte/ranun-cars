import {
  Facebook,
  Handshake,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Shield,
  Star,
  Twitter,
  Youtube,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

// ------------------------------------------------------------------
// Intersection-observer hook for scroll-in animations
// ------------------------------------------------------------------
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold },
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
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
  className?: string;
}) {
  const { ref, visible } = useInView();
  const translate =
    direction === "up"
      ? "translateY(40px)"
      : direction === "left"
        ? "translateX(-40px)"
        : direction === "right"
          ? "translateX(40px)"
          : "none";
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : translate,
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// ------------------------------------------------------------------
// Data
// ------------------------------------------------------------------
const stats = [
  { value: "500+", label: "Vehicles Sold" },
  { value: "1200+", label: "Happy Customers" },
  { value: "8+", label: "Years Experience" },
  { value: "50+", label: "Verified Dealers" },
];

const values = [
  {
    icon: Shield,
    title: "Integrity",
    desc: "Every listing verified, every transaction transparent.",
  },
  {
    icon: Star,
    title: "Excellence",
    desc: "Curated selection of premium vehicles only.",
  },
  {
    icon: Handshake,
    title: "Trust",
    desc: "Customer satisfaction is our highest priority.",
  },
];

const team = [
  {
    name: "Ranjit Kumar",
    role: "Founder & CEO",
    bio: "Visionary behind India's most trusted luxury vehicle marketplace.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  },
  {
    name: "Sunita Rao",
    role: "Head of Sales",
    bio: "Drives revenue with a customer-first approach and 12 years of expertise.",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
  {
    name: "Aakash Patel",
    role: "Vehicle Inspector",
    bio: "Ensures every vehicle meets Ranun Cars' uncompromising quality standards.",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
  },
  {
    name: "Meera Iyer",
    role: "Customer Relations",
    bio: "Crafts seamless buying journeys from first inquiry to final handover.",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
  },
];

const contacts = [
  { icon: Mail, label: "Email", value: "contact@ranuncars.in" },
  { icon: Phone, label: "Phone", value: "+91-80-4567-8900" },
  {
    icon: MapPin,
    label: "Address",
    value: "42 MG Road, Bengaluru, Karnataka 560001",
  },
];

const socials = [
  { icon: Facebook, label: "Facebook" },
  { icon: Instagram, label: "Instagram" },
  { icon: Twitter, label: "Twitter" },
  { icon: Youtube, label: "YouTube" },
];

// ------------------------------------------------------------------
// Page
// ------------------------------------------------------------------
export default function About() {
  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "#0f0f1e", color: "#f5f5f5" }}
      data-ocid="about.page"
    >
      {/* ── 1. HERO ─────────────────────────────────────────────── */}
      <section
        className="relative min-h-[60vh] flex items-center justify-center overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0f0f1e 0%, #1a1a2e 40%, #0f0f1e 100%)",
        }}
        data-ocid="about.hero.section"
      >
        {/* decorative silhouette lines */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden
          style={{
            backgroundImage:
              "radial-gradient(ellipse 60% 40% at 50% 60%, rgba(255,215,0,0.06) 0%, transparent 70%)",
          }}
        />
        {/* diagonal grid lines */}
        <div
          className="absolute inset-0 pointer-events-none opacity-10"
          aria-hidden
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, rgba(255,215,0,0.08) 0px, rgba(255,215,0,0.08) 1px, transparent 1px, transparent 60px)",
          }}
        />

        <div className="relative text-center px-4 z-10">
          <FadeIn direction="none">
            <p
              className="text-xs tracking-[0.4em] uppercase mb-4 font-body"
              style={{ color: "rgba(255,215,0,0.55)" }}
            >
              Est. 2018 — Bengaluru, India
            </p>
          </FadeIn>
          <FadeIn delay={120}>
            <h1
              className="text-5xl md:text-7xl font-bold mb-6 leading-tight gold-text-gradient"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              About Ranun Cars
            </h1>
          </FadeIn>
          <FadeIn delay={240}>
            <p
              className="text-lg md:text-2xl font-light max-w-2xl mx-auto tracking-wide"
              style={{ color: "rgba(245,245,245,0.7)" }}
            >
              India&apos;s Premier Luxury Vehicle Marketplace
            </p>
          </FadeIn>
          {/* gold divider */}
          <FadeIn delay={360}>
            <div className="flex items-center justify-center gap-3 mt-10">
              <div
                className="h-px w-20"
                style={{
                  background: "linear-gradient(90deg, transparent, #ffd700)",
                }}
              />
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: "#ffd700" }}
              />
              <div
                className="h-px w-20"
                style={{
                  background: "linear-gradient(90deg, #ffd700, transparent)",
                }}
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 2. COMPANY STORY ─────────────────────────────────────── */}
      <section
        className="py-24 px-4"
        style={{ backgroundColor: "#1a1a2e" }}
        data-ocid="about.story.section"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            {/* Left */}
            <FadeIn direction="left">
              <div>
                <h2
                  className="text-5xl md:text-6xl font-bold leading-tight mb-6"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: "#f5f5f5",
                  }}
                >
                  Our <span className="gold-text-gradient">Story</span>
                </h2>
                {/* decorative vertical line */}
                <div className="flex items-center gap-4">
                  <div
                    className="w-1 h-24 rounded-full"
                    style={{
                      background:
                        "linear-gradient(180deg, #ffd700 0%, transparent 100%)",
                    }}
                  />
                  <p
                    className="text-sm tracking-widest uppercase font-body"
                    style={{ color: "rgba(255,215,0,0.6)" }}
                  >
                    Premium Vehicles Since 2018
                  </p>
                </div>
              </div>
            </FadeIn>

            {/* Right — paragraphs */}
            <FadeIn direction="right" delay={150}>
              <div className="flex flex-col gap-6">
                {[
                  "Ranun Cars was founded in 2018 with a singular vision — to transform the vehicle buying experience in India. We believe that purchasing a vehicle should be as exceptional as the vehicle itself.",
                  "Based in Bengaluru, Karnataka, we curate an exclusive selection of premium cars, performance bikes, and heavy-duty commercial vehicles from verified private owners and dealerships across India.",
                  "Our platform connects passionate buyers with genuine sellers, ensuring transparent transactions, verified vehicle histories, and end-to-end purchase support including financing solutions.",
                ].map((para) => (
                  <p
                    key={para.slice(0, 30)}
                    className="text-base leading-8 font-body"
                    style={{ color: "rgba(245,245,245,0.75)" }}
                  >
                    {para}
                  </p>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── 3. STATS ROW ─────────────────────────────────────────── */}
      <section
        className="py-20 px-4"
        style={{ backgroundColor: "#0f0f1e" }}
        data-ocid="about.stats.section"
      >
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <FadeIn key={stat.label} delay={i * 100} direction="up">
                <div
                  className="card-luxury rounded-2xl p-8 text-center group cursor-default"
                  data-ocid={`about.stat.item.${i + 1}`}
                >
                  <p
                    className="text-4xl font-bold mb-2 gold-text-gradient"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {stat.value}
                  </p>
                  <p
                    className="text-sm tracking-widest uppercase font-body"
                    style={{ color: "rgba(245,245,245,0.6)" }}
                  >
                    {stat.label}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. MISSION & VALUES ──────────────────────────────────── */}
      <section
        className="py-24 px-4"
        style={{ backgroundColor: "#1a1a2e" }}
        data-ocid="about.values.section"
      >
        <div className="max-w-6xl mx-auto">
          <FadeIn direction="up">
            <div className="text-center mb-16">
              <p
                className="text-xs tracking-[0.4em] uppercase mb-3 font-body"
                style={{ color: "rgba(255,215,0,0.55)" }}
              >
                What Drives Us
              </p>
              <h2
                className="text-4xl md:text-5xl font-bold"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: "#f5f5f5",
                }}
              >
                Our Mission &amp;{" "}
                <span className="gold-text-gradient">Values</span>
              </h2>
            </div>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <FadeIn key={v.title} delay={i * 150} direction="up">
                  <div
                    className="card-luxury rounded-2xl p-10 text-center group"
                    data-ocid={`about.value.item.${i + 1}`}
                  >
                    <div
                      className="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center smooth-transition group-hover:scale-110"
                      style={{
                        background: "rgba(255,215,0,0.1)",
                        border: "1px solid rgba(255,215,0,0.3)",
                      }}
                    >
                      <Icon size={28} style={{ color: "#ffd700" }} />
                    </div>
                    <h3
                      className="text-xl font-semibold mb-3"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        color: "#f5f5f5",
                      }}
                    >
                      {v.title}
                    </h3>
                    <p
                      className="text-sm leading-7 font-body"
                      style={{ color: "rgba(245,245,245,0.65)" }}
                    >
                      {v.desc}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 5. TEAM ──────────────────────────────────────────────── */}
      <section
        className="py-24 px-4"
        style={{ backgroundColor: "#0f0f1e" }}
        data-ocid="about.team.section"
      >
        <div className="max-w-6xl mx-auto">
          <FadeIn direction="up">
            <div className="text-center mb-16">
              <p
                className="text-xs tracking-[0.4em] uppercase mb-3 font-body"
                style={{ color: "rgba(255,215,0,0.55)" }}
              >
                The People Behind Ranun
              </p>
              <h2
                className="text-4xl md:text-5xl font-bold"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: "#f5f5f5",
                }}
              >
                Meet Our <span className="gold-text-gradient">Team</span>
              </h2>
            </div>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <FadeIn key={member.name} delay={i * 120} direction="up">
                <div
                  className="text-center group"
                  data-ocid={`about.team.item.${i + 1}`}
                >
                  {/* Avatar */}
                  <div className="relative mx-auto mb-5 w-32 h-32">
                    <div
                      className="absolute inset-0 rounded-full smooth-transition group-hover:scale-105"
                      style={{
                        background:
                          "linear-gradient(135deg, #ffd700 0%, #cca800 100%)",
                        padding: "2px",
                      }}
                    >
                      <div className="w-full h-full rounded-full overflow-hidden">
                        <img
                          src={member.img}
                          alt={member.name}
                          className="w-full h-full object-cover rounded-full smooth-transition group-hover:scale-110"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>
                  <h3
                    className="font-semibold text-base mb-1"
                    style={{
                      color: "#f5f5f5",
                      fontFamily: "'Playfair Display', serif",
                    }}
                  >
                    {member.name}
                  </h3>
                  <p
                    className="text-xs font-medium mb-2 tracking-wide"
                    style={{ color: "#ffd700" }}
                  >
                    {member.role}
                  </p>
                  <p
                    className="text-xs leading-5 font-body"
                    style={{ color: "rgba(245,245,245,0.55)" }}
                  >
                    {member.bio}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. CONTACT ───────────────────────────────────────────── */}
      <section
        className="py-24 px-4"
        style={{ backgroundColor: "#1a1a2e" }}
        data-ocid="about.contact.section"
      >
        <div className="max-w-5xl mx-auto">
          <FadeIn direction="up">
            <div className="text-center mb-16">
              <p
                className="text-xs tracking-[0.4em] uppercase mb-3 font-body"
                style={{ color: "rgba(255,215,0,0.55)" }}
              >
                We&apos;d Love to Hear From You
              </p>
              <h2
                className="text-4xl md:text-5xl font-bold"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: "#f5f5f5",
                }}
              >
                Get In <span className="gold-text-gradient">Touch</span>
              </h2>
            </div>
          </FadeIn>

          {/* Contact cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-14">
            {contacts.map((c, i) => {
              const Icon = c.icon;
              return (
                <FadeIn key={c.label} delay={i * 120} direction="up">
                  <div
                    className="card-luxury rounded-2xl p-8 text-center group"
                    data-ocid={`about.contact.item.${i + 1}`}
                  >
                    <div
                      className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center smooth-transition group-hover:scale-110"
                      style={{
                        background: "rgba(255,215,0,0.1)",
                        border: "1px solid rgba(255,215,0,0.25)",
                      }}
                    >
                      <Icon size={22} style={{ color: "#ffd700" }} />
                    </div>
                    <p
                      className="text-xs tracking-widest uppercase mb-2 font-body"
                      style={{ color: "rgba(255,215,0,0.55)" }}
                    >
                      {c.label}
                    </p>
                    <p
                      className="text-sm leading-6 font-body"
                      style={{ color: "rgba(245,245,245,0.8)" }}
                    >
                      {c.value}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>

          {/* Social links */}
          <FadeIn direction="up" delay={200}>
            <div className="flex items-center justify-center gap-6">
              {socials.map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  className="w-12 h-12 rounded-full flex items-center justify-center smooth-transition hover:scale-110"
                  style={{
                    background: "rgba(255,215,0,0.08)",
                    border: "1px solid rgba(255,215,0,0.2)",
                    color: "#ffd700",
                  }}
                  data-ocid={`about.social.${label.toLowerCase()}.button`}
                >
                  <Icon size={20} />
                </button>
              ))}
            </div>
            <p
              className="text-center mt-4 text-xs font-body"
              style={{ color: "rgba(245,245,245,0.35)" }}
            >
              Follow us for the latest listings &amp; updates
            </p>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
