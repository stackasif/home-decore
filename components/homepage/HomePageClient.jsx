"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiCheck } from "react-icons/fi";
import { useState } from "react";
import { useStoreData } from "@/store/storeDataStore";
import { useUIStore } from "@/store/uiStore";
import { FEATURED_CATEGORY_CARDS } from "@/data/categories";
import { COLLECTIONS, ROOMS } from "@/data/collections";
import { INSTAGRAM_GALLERY } from "@/data/dashboard";
import { newsletterSchema } from "@/lib/validations";
import ProductCard from "@/components/products/ProductCard";
import RatingStars from "@/components/ui/RatingStars";

export default function HomePageClient() {
  const rootRef = useRef(null);
  const products = useStoreData((s) => s.products);
  const reviews = useStoreData((s) => s.reviews);
  const homepage = useStoreData((s) => s.homepage);
  const addSubscriber = useStoreData((s) => s.addSubscriber);
  const addToast = useUIStore((s) => s.addToast);

  const [email, setEmail] = useState("");
  const [subError, setSubError] = useState("");
  const [subSuccess, setSubSuccess] = useState(false);

  const publishedProducts = products.filter((p) => p.status !== "draft");
  const bestsellers = publishedProducts.filter((p) => p.isBestseller).slice(0, 8);
  const newArrivals = publishedProducts.filter((p) => p.isNewArrival).slice(0, 4);
  const approvedReviews = reviews.filter((r) => r.status === "approved").slice(0, 3);

  const hero = homepage?.hero || {};
  const story = homepage?.story || {};

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let ctx;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        gsap.registerPlugin(ScrollTrigger);
        ctx = gsap.context(() => {
          // Hero entrance
          gsap.from(".hero-stagger", {
            y: 28,
            opacity: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform",
          });

          gsap.fromTo(
            ".hero-image",
            { scale: 1.07 },
            {
              scale: 1,
              duration: 1.4,
              ease: "power2.out",
            }
          );

          // Parallax hero image
          gsap.to(".hero-parallax", {
            yPercent: 10,
            ease: "none",
            scrollTrigger: {
              trigger: ".hero-section",
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });

          // Reveal sections
          gsap.utils.toArray(".reveal-up").forEach((el) => {
            gsap.from(el, {
              y: 30,
              opacity: 0,
              duration: 0.8,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: el,
                start: "top 86%",
                once: true,
              },
            });
          });
        }, rootRef);
      }
    );

    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  const handleNewsletter = (e) => {
    e.preventDefault();
    const res = newsletterSchema.safeParse({ email });
    if (!res.success) {
      setSubError(res.error.errors[0].message);
      return;
    }
    setSubError("");
    addSubscriber(res.data.email, "Homepage");
    setSubSuccess(true);
    setEmail("");
    addToast("Thank you for joining Aurelia Home (simulated).");
  };

  return (
    <div ref={rootRef} className="overflow-hidden">
      {/* 1. HERO EXPERIENCE */}
      <section className="hero-section relative min-h-[82vh] lg:min-h-[88vh] grid grid-cols-1 lg:grid-cols-12 bg-ivory border-b border-border">
        <div className="lg:col-span-5 flex flex-col justify-between px-6 sm:px-10 lg:pl-14 xl:pl-20 lg:pr-10 py-14 lg:py-20 order-2 lg:order-1">
          <div className="hidden lg:block" />
          <div className="max-w-lg">
            <p className="hero-stagger eyebrow mb-5 text-terracotta-dark">
              {hero.eyebrow || "Curated Living · Autumn / Winter"}
            </p>
            <h1 className="hero-stagger font-serif text-5xl sm:text-6xl xl:text-[68px] leading-[1.03] text-charcoal tracking-[-0.02em]">
              {hero.heading || "Make Room for Beautiful Living."}
            </h1>
            <p className="hero-stagger mt-6 text-sm sm:text-[15px] leading-relaxed text-taupe max-w-md">
              {hero.subheading ||
                "Thoughtfully curated pieces that turn everyday spaces into something extraordinary."}
            </p>
            <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
              <Link href={hero.primaryCtaHref || "/shop"} className="btn-primary">
                {hero.primaryCtaText || "Shop Collection"}
                <FiArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={hero.secondaryCtaHref || "/collections"}
                className="btn-secondary"
              >
                {hero.secondaryCtaText || "Explore Our World"}
              </Link>
            </div>
          </div>

          <div className="hero-stagger mt-12 lg:mt-0 flex items-center gap-8 text-[11px] uppercase tracking-[0.16em] text-taupe pt-6 border-t border-border/80">
            <div>
              <span className="block font-serif text-2xl text-charcoal tracking-normal">
                15+
              </span>
              Categories
            </div>
            <div>
              <span className="block font-serif text-2xl text-charcoal tracking-normal">
                30+
              </span>
              Curated Pieces
            </div>
            <div>
              <span className="block font-serif text-2xl text-charcoal tracking-normal">
                Pan-India
              </span>
              Insured Shipping
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 relative min-h-[50vh] sm:min-h-[60vh] lg:min-h-full overflow-hidden bg-beige order-1 lg:order-2">
          <img
            src={
              hero.image ||
              "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=85"
            }
            alt="Sunlit luxury living room with warm beige textures and curated Aurelia Home decor"
            className="hero-image hero-parallax absolute inset-0 h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/25 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 sm:left-auto sm:right-8 bg-ivory/92 backdrop-blur-sm border border-border/60 p-4 sm:max-w-[260px]">
            <p className="text-[10px] uppercase tracking-[0.18em] text-terracotta-dark mb-1">
              Featured Edit
            </p>
            <p className="font-serif text-lg text-charcoal leading-snug">
              The Warm Neutrals Capsule
            </p>
            <Link
              href="/collections"
              className="mt-2 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-charcoal hover:text-terracotta-dark"
            >
              Discover <FiArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. FEATURED CATEGORIES */}
      <section className="section-padding container-luxury">
        <div className="reveal-up flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="eyebrow mb-2.5">Curated Spaces</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-charcoal">
              Featured Categories
            </h2>
          </div>
          <Link href="/shop" className="btn-ghost self-start sm:self-auto">
            Browse all 15 categories <FiArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="reveal-up grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURED_CATEGORY_CARDS.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className="group relative aspect-[4/3] overflow-hidden bg-beige"
            >
              <img
                src={cat.image}
                alt={cat.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/65 via-charcoal/15 to-transparent transition-opacity duration-500" />
              <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-ivory/80 mb-1">
                    {cat.subtitle}
                  </p>
                  <h3 className="font-serif text-3xl text-ivory">
                    {cat.title}
                  </h3>
                </div>
                <span className="flex h-10 w-10 items-center justify-center border border-ivory/40 text-ivory transition-colors group-hover:bg-ivory group-hover:text-charcoal">
                  <FiArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. BESTSELLERS */}
      <section className="section-padding bg-beige/40 border-y border-border">
        <div className="container-luxury">
          <div className="reveal-up flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="eyebrow mb-2.5">Client Favourites</p>
              <h2 className="font-serif text-4xl sm:text-5xl text-charcoal">
                Signature Bestsellers
              </h2>
            </div>
            <Link
              href="/shop?sort=popularity"
              className="btn-ghost self-start sm:self-auto"
            >
              Shop all bestsellers <FiArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="reveal-up grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. BRAND STORYTELLING */}
      <section className="section-padding container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="reveal-up lg:col-span-6 relative">
            <div className="aspect-[4/5] w-full sm:w-[88%] overflow-hidden bg-beige">
              <img
                src={
                  story.image ||
                  "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1200&q=85"
                }
                alt="Warm minimalist interior vignette"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-10 right-0 w-[44%] aspect-square overflow-hidden border-[8px] border-ivory bg-beige shadow-elevated">
              <img
                src={
                  story.secondaryImage ||
                  "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=800&q=85"
                }
                alt="Handcrafted stoneware ceramic vase detail"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="reveal-up lg:col-span-6 lg:pl-6">
            <p className="eyebrow mb-4 text-terracotta-dark">
              {story.eyebrow || "Our Philosophy"}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl xl:text-[54px] leading-[1.08] text-charcoal mb-6">
              {story.heading || "Objects That Make a House Feel Like Home."}
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-taupe mb-5 max-w-xl">
              {story.body1}
            </p>
            <p className="text-sm sm:text-[15px] leading-relaxed text-taupe mb-8 max-w-xl">
              {story.body2}
            </p>

            <div className="grid grid-cols-3 gap-6 py-6 border-y border-border mb-8 max-w-lg">
              <div>
                <p className="font-serif text-3xl text-charcoal">Small-Batch</p>
                <p className="text-[11px] uppercase tracking-[0.12em] text-taupe mt-1">
                  Artisan Made
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl text-charcoal">Natural</p>
                <p className="text-[11px] uppercase tracking-[0.12em] text-taupe mt-1">
                  Stone & Linen
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl text-charcoal">Timeless</p>
                <p className="text-[11px] uppercase tracking-[0.12em] text-taupe mt-1">
                  Built to Last
                </p>
              </div>
            </div>

            <Link href="/about" className="btn-secondary">
              Read Our Story
              <FiArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. NEW ARRIVALS */}
      <section className="section-padding container-luxury border-t border-border">
        <div className="reveal-up flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="eyebrow mb-2.5">Just Landed</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-charcoal">
              New Arrivals
            </h2>
          </div>
          <Link
            href="/shop?filter=new"
            className="btn-ghost self-start sm:self-auto"
          >
            View all new pieces <FiArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="reveal-up grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 6. SHOP BY ROOM */}
      <section className="section-padding bg-charcoal text-ivory">
        <div className="container-luxury">
          <div className="reveal-up flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-sand mb-2.5">
                Spatial Curation
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-ivory">
                Shop by Room
              </h2>
            </div>
            <p className="text-xs text-ivory/65 max-w-sm">
              Thoughtful pairings organized by the way you gather, rest, work,
              and welcome guests.
            </p>
          </div>

          <div className="reveal-up grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ROOMS.map((room) => (
              <Link
                key={room.slug}
                href={`/shop?room=${room.slug}`}
                className="group block border border-ivory/10 bg-charcoal-light/40 overflow-hidden transition-colors hover:border-terracotta/60"
              >
                <div className="aspect-[16/10] overflow-hidden bg-charcoal-light">
                  <img
                    src={room.image}
                    alt={room.name}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-90 transition-transform duration-700 ease-luxury group-hover:scale-105 group-hover:opacity-100"
                  />
                </div>
                <div className="p-5 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-2xl text-ivory group-hover:text-sand transition-colors">
                      {room.name}
                    </h3>
                    <p className="text-xs text-ivory/65 mt-0.5">
                      {room.description}
                    </p>
                  </div>
                  <FiArrowRight className="h-4 w-4 text-sand shrink-0 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. EDITORIAL COLLECTIONS */}
      <section className="section-padding container-luxury">
        <div className="reveal-up flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="eyebrow mb-2.5">Seasonal Campaigns</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-charcoal">
              Editorial Collections
            </h2>
          </div>
          <Link href="/collections" className="btn-ghost self-start sm:self-auto">
            Explore all collections <FiArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="reveal-up grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
          {COLLECTIONS.map((col, idx) => (
            <Link
              key={col.id}
              href={`/shop?collection=${col.slug}`}
              className={`group relative overflow-hidden bg-beige flex flex-col justify-end p-5 ${
                idx === 0
                  ? "lg:col-span-2 aspect-[4/3] lg:aspect-auto lg:min-h-[420px]"
                  : "aspect-[3/4] lg:aspect-auto lg:min-h-[420px]"
              }`}
            >
              <img
                src={col.image}
                alt={col.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/20 to-transparent" />
              <div className="relative z-10">
                <p className="text-[10px] uppercase tracking-[0.18em] text-ivory/80 mb-1">
                  {col.season}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-ivory">
                  {col.name}
                </h3>
                <p className="text-xs text-ivory/80 mt-1 line-clamp-2">
                  {col.tagline}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 8. CUSTOMER REVIEWS */}
      <section className="section-padding bg-beige/45 border-y border-border">
        <div className="container-luxury">
          <div className="reveal-up text-center max-w-2xl mx-auto mb-12">
            <p className="eyebrow mb-2.5">Sample Client Notes</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-charcoal">
              In Beautiful Homes Across India
            </h2>
          </div>

          <div className="reveal-up grid grid-cols-1 md:grid-cols-3 gap-6">
            {approvedReviews.map((review) => (
              <blockquote
                key={review.id}
                className="flex flex-col justify-between border border-border bg-cream p-8"
              >
                <div>
                  <RatingStars rating={review.rating} />
                  <h3 className="mt-4 font-serif text-2xl text-charcoal leading-snug">
                    “{review.title}”
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-taupe">
                    {review.comment}
                  </p>
                </div>
                <footer className="mt-6 pt-5 border-t border-border flex items-center justify-between text-xs">
                  <div>
                    <p className="font-medium text-charcoal">{review.author}</p>
                    <p className="text-taupe">{review.city}</p>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.14em] text-olive">
                    Sample Review
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 9. INSTAGRAM GALLERY */}
      <section className="section-padding container-luxury">
        <div className="reveal-up text-center max-w-xl mx-auto mb-10">
          <p className="eyebrow mb-2">@aureliahome.in</p>
          <h2 className="font-serif text-4xl sm:text-5xl text-charcoal">
            Quiet Moments, Shared
          </h2>
        </div>

        <div className="reveal-up grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {INSTAGRAM_GALLERY.map((item) => (
            <div
              key={item.id}
              className="group relative aspect-square overflow-hidden bg-beige"
            >
              <img
                src={item.image}
                alt={item.caption}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-charcoal/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-center justify-center p-3 text-center">
                <p className="text-[11px] leading-snug text-ivory">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. NEWSLETTER */}
      <section className="pb-20 container-luxury">
        <div className="reveal-up border border-border bg-beige/60 px-6 py-14 sm:px-12 lg:py-16 text-center">
          <p className="eyebrow mb-3 text-terracotta-dark">Private Invitations</p>
          <h2 className="font-serif text-4xl sm:text-5xl text-charcoal max-w-xl mx-auto">
            Receive Quiet Notes on Seasonal Releases
          </h2>
          <p className="mt-4 text-sm text-taupe max-w-md mx-auto">
            Early access to limited-batch ceramics, styling essays, and demo
            subscriber privileges.
          </p>

          {subSuccess ? (
            <div className="mt-8 inline-flex items-center gap-2.5 border border-olive/40 bg-cream px-6 py-3.5 text-sm text-charcoal">
              <FiCheck className="h-4 w-4 text-olive" />
              You are on the list. Thank you for subscribing (simulated).
            </div>
          ) : (
            <form
              onSubmit={handleNewsletter}
              noValidate
              className="mt-8 mx-auto flex max-w-md flex-col sm:flex-row gap-3"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address"
                className="input-luxury flex-1"
              />
              <button type="submit" className="btn-primary shrink-0">
                Subscribe
              </button>
            </form>
          )}
          {subError && (
            <p className="mt-2.5 text-xs text-red-700">{subError}</p>
          )}
        </div>
      </section>
    </div>
  );
}
