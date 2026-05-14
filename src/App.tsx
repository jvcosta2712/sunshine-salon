import { useState } from "react";
import {
  Sparkles,
  Scissors,
  Crown,
  Layers,
  Wand2,
  MapPin,
  Instagram,
  Calendar,
  Star,
  Link2,
  Menu,
  X,
} from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import aboutImg from "@/assets/about.jpg";

const BOOKING_URL = "https://calendly.com/sunshinesalon/book_with_me";
const INSTAGRAM_URL = "https://instagram.com/sunshinessalon_";
const LINKTREE_URL = "https://linktr.ee/gopehblessing";
const ADDRESS = "Salt Lake City, Utah, USA";
const MAPS_QUERY = encodeURIComponent("Sunshine Salon Microblading African Salon Utah");

const services = [
  {
    icon: Wand2,
    title: "Microblading",
    desc: "Hair-stroke brows tailored to your face — natural, defined, long-lasting.",
  },
  {
    icon: Layers,
    title: "Dreadlocks",
    desc: "Starts, retwists, and maintenance with a clean, neat finish.",
  },
  {
    icon: Crown,
    title: "Braids",
    desc: "Box, knotless, feed-in, and more — protective styles done with care.",
  },
  {
    icon: Sparkles,
    title: "Crochet",
    desc: "Lightweight, painless installs that look full and flawless.",
  },
  {
    icon: Scissors,
    title: "Sew-In Weave",
    desc: "Flat, secure sew-ins that blend seamlessly and last.",
  },
];

const testimonials = [
  {
    name: "JoSh",
    meta: "Local Guide · 27 reviews",
    text: "The best braider in Utah! My braids come out perfect & they feel so lightweight/painless. I will definitely be back!",
  },
  {
    name: "B.",
    meta: "Local Guide · 39 reviews",
    text: "I'm blown away by how beautiful my hair turned out. It was perfect in every sense of the word. Today I was able to experience many great Blessings. Thank you! If you like a neat look… this is the place for you.",
  },
  {
    name: "Arielle LaValley",
    meta: "11 reviews",
    text: "Amazing experience at Sunshine Salon! Blessing did an incredible job on my hair — I absolutely love it! She's extremely talented, and her energy and spirit made the whole experience so enjoyable. Highly recommend!",
  },
];

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/50">
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
          <a href="#top" className="font-display text-xl font-bold">
            <span className="text-magenta">Sunshine</span>{" "}
            <span className="text-beige-soft">Salon</span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#services" className="hover:text-foreground transition">Services</a>
            <a href="#about" className="hover:text-foreground transition">About</a>
            <a href="#testimonials" className="hover:text-foreground transition">Reviews</a>
            <a href="#contact" className="hover:text-foreground transition">Contact</a>
          </nav>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-magenta hover:bg-magenta-glow text-primary-foreground px-5 py-2 text-sm font-semibold transition shadow-[0_8px_30px_-8px_var(--magenta)]"
          >
            <Calendar className="size-4" /> Book now
          </a>
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
        {open && (
          <div className="md:hidden border-t border-border/50 bg-background/95 px-6 py-4 flex flex-col gap-4 text-sm">
            <a href="#services" onClick={() => setOpen(false)}>Services</a>
            <a href="#about" onClick={() => setOpen(false)}>About</a>
            <a href="#testimonials" onClick={() => setOpen(false)}>Reviews</a>
            <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-magenta text-primary-foreground px-5 py-2 font-semibold text-center"
            >
              Book now
            </a>
          </div>
        )}
      </header>

      {/* Hero */}
      <section
        id="top"
        className="relative overflow-hidden pt-24 pb-20 md:pt-32 md:pb-32"
        style={{ backgroundImage: "var(--gradient-radial)" }}
      >
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-magenta/40 bg-magenta/10 px-4 py-1.5 text-xs font-medium text-beige-soft mb-6">
              <Sparkles className="size-3.5 text-magenta" />
              Microblading & African Salon · Utah
            </span>
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight">
              Crowned in{" "}
              <span className="bg-gradient-to-r from-magenta to-magenta-glow bg-clip-text text-transparent">
                radiant beauty.
              </span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-lg">
              Expert braiding, dreadlocks, weaves, crochet, and microblading by
              Blessing — Utah's most loved African hair artist.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-magenta hover:bg-magenta-glow text-primary-foreground px-7 py-3.5 font-semibold transition shadow-[0_20px_60px_-20px_var(--magenta)]"
              >
                <Calendar className="size-4" /> Book with Sunshine Salon
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full border border-border hover:border-beige px-7 py-3.5 font-semibold transition"
              >
                View services
              </a>
            </div>
            <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-1 text-beige">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <span>5.0 · loved by Utah clients</span>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 bg-gradient-to-tr from-magenta/30 to-beige/20 blur-3xl rounded-full" />
            <img
              src={heroImg}
              alt="Sunshine Salon braids hairstyle"
              width={1080}
              height={1600}
              className="relative w-full max-w-md mx-auto rounded-3xl object-cover aspect-[3/4] border border-border shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 border-t border-border/40">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="text-magenta text-sm font-semibold tracking-widest uppercase">Services</p>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold">
              Hair artistry, every strand intentional.
            </h2>
            <p className="mt-4 text-muted-foreground">
              From protective styles to brow perfection — every service is done
              with patience, precision, and love.
            </p>
          </div>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s) => (
              <div
                key={s.title}
                className="group relative rounded-2xl border border-border bg-card p-7 hover:border-magenta/60 transition-all hover:-translate-y-1"
              >
                <div className="size-12 rounded-xl bg-magenta/15 text-magenta flex items-center justify-center mb-5 group-hover:bg-magenta group-hover:text-primary-foreground transition">
                  <s.icon className="size-6" />
                </div>
                <h3 className="text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 border-t border-border/40 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-14 items-center">
          <div className="relative order-2 md:order-1">
            <img
              src={aboutImg}
              alt="Sunshine Salon stylist work"
              loading="lazy"
              width={1200}
              height={1400}
              className="w-full rounded-3xl object-cover aspect-[4/5] border border-border"
            />
          </div>
          <div className="order-1 md:order-2">
            <p className="text-magenta text-sm font-semibold tracking-widest uppercase">About</p>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold">
              A salon built on <span className="text-magenta">blessings</span>.
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Sunshine Salon is Utah's home for African hair braiding and
              microblading. Founded by Blessing, our space welcomes every
              client with warmth, skill, and an unwavering eye for detail.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Whether it's a fresh set of knotless braids, neatly maintained
              locs, or perfectly defined brows — you leave feeling seen,
              celebrated, and completely yourself.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-6">
              {[
                { n: "10+", l: "Years experience" },
                { n: "5★", l: "Google rated" },
                { n: "100%", l: "Hand-crafted" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="font-display text-3xl font-bold text-beige">{s.n}</div>
                  <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 border-t border-border/40">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="text-magenta text-sm font-semibold tracking-widest uppercase">Reviews</p>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold">Words from our clients.</h2>
          </div>
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <figure
                key={t.name}
                className="rounded-2xl border border-border bg-card p-7 flex flex-col"
              >
                <div className="flex items-center gap-1 text-beige mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </div>
                <blockquote className="text-foreground/90 leading-relaxed flex-1">
                  "{t.text}"
                </blockquote>
                <figcaption className="mt-6 pt-6 border-t border-border">
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{t.meta}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 border-t border-border/40 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12">
          <div>
            <p className="text-magenta text-sm font-semibold tracking-widest uppercase">Visit</p>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold">Come see us.</h2>
            <p className="mt-4 text-muted-foreground max-w-md">
              Ready for your appointment? Book online or reach out — we'll get
              back to you quickly.
            </p>
            <div className="mt-10 space-y-5">
              <a href={`https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`} target="_blank" rel="noreferrer" className="flex items-start gap-4 group">
                <div className="size-11 rounded-xl bg-magenta/15 text-magenta flex items-center justify-center shrink-0 group-hover:bg-magenta group-hover:text-primary-foreground transition">
                  <MapPin className="size-5" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">Address</div>
                  <div className="font-medium mt-0.5">{ADDRESS}</div>
                </div>
              </a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="flex items-start gap-4 group">
                <div className="size-11 rounded-xl bg-magenta/15 text-magenta flex items-center justify-center shrink-0 group-hover:bg-magenta group-hover:text-primary-foreground transition">
                  <Instagram className="size-5" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">Instagram</div>
                  <div className="font-medium mt-0.5">@sunshinessalon_</div>
                </div>
              </a>
              <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="flex items-start gap-4 group">
                <div className="size-11 rounded-xl bg-magenta/15 text-magenta flex items-center justify-center shrink-0 group-hover:bg-magenta group-hover:text-primary-foreground transition">
                  <Calendar className="size-5" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">Book</div>
                  <div className="font-medium mt-0.5">calendly.com/sunshinesalon</div>
                </div>
              </a>
              <a href={LINKTREE_URL} target="_blank" rel="noreferrer" className="flex items-start gap-4 group">
                <div className="size-11 rounded-xl bg-magenta/15 text-magenta flex items-center justify-center shrink-0 group-hover:bg-magenta group-hover:text-primary-foreground transition">
                  <Link2 className="size-5" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">All links</div>
                  <div className="font-medium mt-0.5">linktr.ee/gopehblessing</div>
                </div>
              </a>
            </div>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-magenta hover:bg-magenta-glow text-primary-foreground px-7 py-3.5 font-semibold transition shadow-[0_20px_60px_-20px_var(--magenta)]"
            >
              <Calendar className="size-4" /> Book with Sunshine Salon
            </a>
          </div>
          <div className="rounded-3xl overflow-hidden border border-border min-h-[400px] bg-card">
            <iframe
              title="Sunshine Salon location"
              src={`https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`}
              className="w-full h-full min-h-[400px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="font-display text-xl font-bold">
            <span className="text-magenta">Sunshine</span>{" "}
            <span className="text-beige-soft">Salon</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="size-10 rounded-full border border-border hover:border-magenta hover:text-magenta flex items-center justify-center transition"
            >
              <Instagram className="size-4" />
            </a>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Book"
              className="size-10 rounded-full border border-border hover:border-magenta hover:text-magenta flex items-center justify-center transition"
            >
              <Calendar className="size-4" />
            </a>
            <a
              href={LINKTREE_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Linktree"
              className="size-10 rounded-full border border-border hover:border-magenta hover:text-magenta flex items-center justify-center transition"
            >
              <Link2 className="size-4" />
            </a>
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Sunshine Salon · Utah, USA
          </p>
        </div>
      </footer>
    </div>
  );
}
