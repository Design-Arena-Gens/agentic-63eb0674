import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles, Star, ShoppingBag } from "lucide-react";

const collections = [
  {
    name: "Studio Capsules",
    description: "Limited drops crafted with artists in residence.",
    image:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Daylight Essentials",
    description: "Light-drenched silhouettes for the modern commuter.",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Midnight Reverie",
    description: "Gilded eveningwear with architectural structure.",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80",
  },
];

const services = [
  {
    title: "Concierge Styling",
    description:
      "Bespoke wardrobe edits with virtual and in-studio sessions guided by our curators.",
  },
  {
    title: "Editorial Lookbooks",
    description:
      "Seasonal narratives produced with filmmakers and photographers, available exclusively to members.",
  },
  {
    title: "Immersive Pop-Ups",
    description:
      "Traveling experiences pairing sensory installations with limited-run collections.",
  },
];

const testimonials = [
  {
    quote:
      "Ranu translates mood into wardrobe. Each visit feels like stepping into a living gallery.",
    name: "Avery Malik",
    role: "Creative Director, Solstice Media",
  },
  {
    quote:
      "Curations are intentional, purposeful, and tailored to how I actually live. It's fashion without fatigue.",
    name: "Leila Grayson",
    role: "Founder, Lune Atelier",
  },
];

const journalEntries = [
  {
    title: "Chromatic Rituals",
    excerpt:
      "Designing with color as ceremony—behind the pigments informing our Aurora collection.",
  },
  {
    title: "On Movement",
    excerpt:
      "We sat down with choreographer Eli Kaur to trace the dialogue between fabric and motion.",
  },
  {
    title: "Materials Forecast",
    excerpt:
      "From regenerative silks to sculpted organics, five fabric innovations shaping the season.",
  },
];

export default function Home() {
  return (
    <div className="bg-ranu-radial min-h-screen text-foreground">
      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-6 pb-16 sm:px-12">
        <header className="sticky top-0 z-30 flex items-center justify-between bg-transparent py-10 backdrop-blur-md">
          <Link
            href="#"
            className="text-2xl font-semibold tracking-[0.35em] uppercase text-ranu-ink"
          >
            Ranu
          </Link>
          <nav className="hidden gap-8 text-sm uppercase tracking-[0.3em] lg:flex">
            <Link href="#collections" className="hover:text-ranu-gold">
              Collections
            </Link>
            <Link href="#lookbook" className="hover:text-ranu-gold">
              Lookbook
            </Link>
            <Link href="#services" className="hover:text-ranu-gold">
              Services
            </Link>
            <Link href="#journal" className="hover:text-ranu-gold">
              Journal
            </Link>
          </nav>
          <Link
            href="#collections"
            className="inline-flex items-center gap-2 rounded-full bg-ranu-ink px-6 py-3 text-sm font-medium uppercase tracking-[0.3em] text-white transition hover:-translate-y-0.5 hover:bg-black"
          >
            Shop Ranu
            <ArrowUpRight size={16} aria-hidden />
          </Link>
        </header>

        <main className="flex flex-1 flex-col gap-32 pb-24">
          <section
            className="relative flex flex-col gap-10 lg:grid lg:grid-cols-[1.1fr_1fr] lg:items-center"
            id="lookbook"
          >
            <div className="space-y-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-xs uppercase tracking-[0.35em] text-ranu-ink shadow-md ring-1 ring-black/5 backdrop-blur">
                <Sparkles size={14} aria-hidden />
                New Arrival — Aurora Capsule
              </span>
              <h1 className="max-w-xl text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                Shopping reimagined for creative professionals.
              </h1>
              <p className="max-w-lg text-base leading-relaxed text-black/70 sm:text-lg">
                Ranu is a studio-boutique crafting immersive retail journeys.
                Each collection is curated by multidisciplinary artists to keep
                your wardrobe in conversation with culture.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="#collections"
                  className="inline-flex items-center gap-2 rounded-full bg-ranu-gold px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-ranu-ink transition hover:-translate-y-0.5 hover:bg-[#be8b43]"
                >
                  Explore collection
                  <ShoppingBag size={16} aria-hidden />
                </Link>
                <Link
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-full border border-ranu-ink/40 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-ranu-ink transition hover:-translate-y-0.5 hover:border-ranu-ink hover:text-ranu-ink"
                >
                  Book styling
                </Link>
              </div>
            </div>
            <div className="relative h-[520px] w-full overflow-hidden rounded-[48px] shadow-ranu-card">
              <Image
                src="https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1200&q=80"
                alt="Ranu studio showroom"
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
              <div className="absolute bottom-8 left-8 flex flex-col gap-1 text-white">
                <span className="text-xs uppercase tracking-[0.4em] text-white/70">
                  Featured installation
                </span>
                <p className="text-lg font-semibold">Aurora Atelier, Milan</p>
              </div>
            </div>
          </section>

          <section id="collections" className="space-y-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-3xl font-semibold sm:text-4xl">
                  Curated for momentum.
                </h2>
                <p className="mt-3 max-w-xl text-base text-black/70">
                  Modular layers, fluid tailoring, tactile finishes—discover
                  ensembles that move with your calendar.
                </p>
              </div>
              <Link
                href="#journal"
                className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-ranu-ink hover:text-ranu-gold"
              >
                View lookbook
                <ArrowUpRight size={16} aria-hidden />
              </Link>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
              {collections.map((collection) => (
                <article
                  key={collection.name}
                  className="group relative overflow-hidden rounded-[36px] bg-white/50 backdrop-blur ring-1 ring-black/5 transition hover:-translate-y-2 hover:shadow-ranu-card"
                >
                  <div className="relative h-80 w-full">
                    <Image
                      src={collection.image}
                      alt={collection.name}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                  </div>
                  <div className="relative z-10 space-y-3 px-8 pb-10 pt-6">
                    <h3 className="text-2xl font-semibold">{collection.name}</h3>
                    <p className="text-sm text-black/70">
                      {collection.description}
                    </p>
                    <button className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.4em] text-ranu-ink transition hover:text-ranu-gold">
                      Shop the edit
                      <ArrowUpRight size={14} aria-hidden />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section
            id="services"
            className="grid gap-10 rounded-[48px] bg-ranu-ink px-10 py-16 text-white lg:grid-cols-[1fr_1.1fr]"
          >
            <div className="space-y-6">
              <span className="inline-block text-xs uppercase tracking-[0.4em] text-white/60">
                Services
              </span>
              <h2 className="text-3xl font-semibold sm:text-4xl">
                Boutique strategy for your personal brand.
              </h2>
              <p className="max-w-md text-white/75">
                From first impression to keynote encore, our stylists pin your
                story to every silhouette with private fittings and cinematic
                campaign support.
              </p>
              <Link
                href="#"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-ranu-ink transition hover:-translate-y-0.5 hover:bg-ranu-rose"
              >
                Request a consultation
              </Link>
            </div>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
              {services.map((service) => (
                <li
                  key={service.title}
                  className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur transition hover:-translate-y-1 hover:bg-white/10"
                >
                  <h3 className="text-xl font-semibold">{service.title}</h3>
                  <p className="mt-3 text-sm text-white/70">
                    {service.description}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section className="grid gap-14 lg:grid-cols-[1.2fr_1fr]">
            <div className="space-y-8">
              <span className="inline-block text-xs uppercase tracking-[0.4em] text-ranu-ink/60">
                Experience
              </span>
              <h2 className="text-3xl font-semibold sm:text-4xl">
                Every detail tells a story.
              </h2>
              <p className="max-w-xl text-base text-black/70">
                Ranu builds cohesion across your wardrobe, environment, and
                public presence. Signature packaging, analog mood boards, and
                private previews invite you into the process.
              </p>
              <div className="grid gap-6 sm:grid-cols-3">
                <div className="rounded-3xl border border-black/5 bg-white/60 p-6 text-center">
                  <p className="text-4xl font-semibold">46</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.3em] text-black/60">
                    International collaborators
                  </p>
                </div>
                <div className="rounded-3xl border border-black/5 bg-white/60 p-6 text-center">
                  <p className="text-4xl font-semibold">12</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.3em] text-black/60">
                    Cities toured
                  </p>
                </div>
                <div className="rounded-3xl border border-black/5 bg-white/60 p-6 text-center">
                  <p className="text-4xl font-semibold">96%</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.3em] text-black/60">
                    Returning members
                  </p>
                </div>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[36px] bg-white/60 p-8 shadow-ranu-card">
              <div className="absolute -top-16 right-6 h-32 w-32 rounded-full bg-ranu-rose blur-3xl" />
              <div className="absolute -bottom-16 left-10 h-40 w-40 rounded-full bg-ranu-gold/40 blur-3xl" />
              <div className="relative space-y-8">
                {testimonials.map((testimonial) => (
                  <blockquote
                    key={testimonial.name}
                    className="rounded-3xl border border-black/5 bg-white/90 p-6 text-sm leading-relaxed shadow-sm"
                  >
                    <Star
                      aria-hidden
                      size={20}
                      className="mb-3 text-ranu-gold"
                    />
                    “{testimonial.quote}”
                    <footer className="mt-4 text-xs uppercase tracking-[0.3em] text-black/60">
                      {testimonial.name} · {testimonial.role}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </section>

          <section id="journal" className="space-y-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-3xl font-semibold sm:text-4xl">
                  Ranu Journal
                </h2>
                <p className="mt-3 max-w-lg text-base text-black/70">
                  Editorials on design, movement, and material science from our
                  studio collaborators.
                </p>
              </div>
              <Link
                href="#"
                className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-ranu-ink hover:text-ranu-gold"
              >
                View all features
                <ArrowUpRight size={16} aria-hidden />
              </Link>
            </div>
            <div className="grid gap-8 lg:grid-cols-3">
              {journalEntries.map((entry) => (
                <article
                  key={entry.title}
                  className="rounded-[32px] border border-black/5 bg-white/70 p-8 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <h3 className="text-xl font-semibold">{entry.title}</h3>
                  <p className="mt-4 text-sm text-black/70">{entry.excerpt}</p>
                  <button className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-ranu-ink hover:text-ranu-gold">
                    Continue reading
                    <ArrowUpRight size={14} aria-hidden />
                  </button>
                </article>
              ))}
            </div>
          </section>

          <section className="relative overflow-hidden rounded-[48px] bg-ranu-ink px-8 py-16 text-white sm:px-16">
            <div className="absolute -top-32 right-10 h-56 w-56 rounded-full bg-ranu-gold/50 blur-3xl" />
            <div className="absolute -bottom-32 left-6 h-48 w-48 rounded-full bg-ranu-rose/60 blur-3xl" />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl space-y-6">
                <span className="text-xs uppercase tracking-[0.4em] text-white/60">
                  Newsletter
                </span>
                <h2 className="text-3xl font-semibold sm:text-4xl">
                  Join our inner circle for premiere access.
                </h2>
                <p className="text-sm text-white/70">
                  Receive private previews, first access to pre-orders, and
                  invitations to Ranu&rsquo;s immersive pop-ups.
                </p>
              </div>
              <form className="flex w-full max-w-md flex-col gap-4 lg:flex-row">
                <label className="sr-only" htmlFor="email">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@studio.com"
                  className="w-full rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm text-white placeholder:text-white/50 outline-none focus:border-white focus:ring-2 focus:ring-white/40"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-ranu-ink transition hover:-translate-y-0.5 hover:bg-ranu-rose"
                >
                  Join
                </button>
              </form>
            </div>
          </section>
        </main>

        <footer className="mt-24 flex flex-col gap-6 border-t border-black/5 py-10 text-xs uppercase tracking-[0.3em] text-black/60 sm:items-center">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-10">
            <span>© {new Date().getFullYear()} Ranu Studio</span>
            <span>Designed in movement · Crafted for resonance</span>
          </div>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-ranu-gold">
              Privacy
            </Link>
            <Link href="#" className="hover:text-ranu-gold">
              Terms
            </Link>
            <Link href="#" className="hover:text-ranu-gold">
              Instagram
            </Link>
            <Link href="#" className="hover:text-ranu-gold">
              Pinterest
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
