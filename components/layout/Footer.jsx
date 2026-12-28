"use client";

import { useState } from "react";
import Link from "next/link";
import { FaInstagram, FaPinterestP, FaFacebookF } from "react-icons/fa";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { useStoreData } from "@/store/storeDataStore";
import { useUIStore } from "@/store/uiStore";
import { newsletterSchema } from "@/lib/validations";

export default function Footer() {
  const settings = useStoreData((s) => s.settings);
  const addSubscriber = useStoreData((s) => s.addSubscriber);
  const addToast = useUIStore((s) => s.addToast);

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    const res = newsletterSchema.safeParse({ email });
    if (!res.success) {
      setError(res.error.errors[0].message);
      return;
    }
    setError("");
    addSubscriber(res.data.email, "Footer");
    setSubscribed(true);
    setEmail("");
    addToast("Welcome to Aurelia Home journal (simulated).");
  };

  return (
    <footer className="bg-charcoal text-ivory/90 pt-16 pb-10 border-t border-charcoal-light">
      <div className="container-luxury">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-ivory/15">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex flex-col leading-none mb-5">
              <span className="font-serif text-3xl tracking-[0.2em] text-ivory">
                AURELIA
              </span>
              <span className="text-[9px] uppercase tracking-[0.42em] text-sand mt-1">
                Home
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-ivory/70 max-w-sm mb-6">
              {settings.tagline} Curated small-batch objects crafted across
              Jaipur, Jodhpur, and Mumbai.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: FaInstagram, label: "Instagram", href: settings.social?.instagram || "#" },
                { icon: FaPinterestP, label: "Pinterest", href: settings.social?.pinterest || "#" },
                { icon: FaFacebookF, label: "Facebook", href: settings.social?.facebook || "#" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center border border-ivory/20 text-ivory/80 hover:border-terracotta hover:text-terracotta transition-colors"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.18em] text-sand mb-4">
              Shop
            </h3>
            <ul className="space-y-2.5 text-xs text-ivory/75">
              <li><Link href="/shop" className="hover:text-ivory transition-colors">All Pieces</Link></li>
              <li><Link href="/category/wall-art" className="hover:text-ivory transition-colors">Wall Art</Link></li>
              <li><Link href="/category/lighting" className="hover:text-ivory transition-colors">Lighting</Link></li>
              <li><Link href="/category/vases-ceramics" className="hover:text-ivory transition-colors">Vases & Ceramics</Link></li>
              <li><Link href="/category/rugs" className="hover:text-ivory transition-colors">Rugs & Carpets</Link></li>
              <li><Link href="/category/furniture" className="hover:text-ivory transition-colors">Accent Furniture</Link></li>
            </ul>
          </div>

          {/* Brand & Care */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.18em] text-sand mb-4">
              Client Care
            </h3>
            <ul className="space-y-2.5 text-xs text-ivory/75">
              <li><Link href="/about" className="hover:text-ivory transition-colors">Our Story</Link></li>
              <li><Link href="/collections" className="hover:text-ivory transition-colors">Collections</Link></li>
              <li><Link href="/contact" className="hover:text-ivory transition-colors">Contact Us</Link></li>
              <li><Link href="/account" className="hover:text-ivory transition-colors">Track Order</Link></li>
              <li><Link href="/policies#shipping" className="hover:text-ivory transition-colors">Shipping Policy</Link></li>
              <li><Link href="/policies#returns" className="hover:text-ivory transition-colors">Returns & Exchanges</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.18em] text-sand mb-4">
              The Aurelia Journal
            </h3>
            <p className="text-xs leading-relaxed text-ivory/70 mb-4">
              Receive seasonal collection previews, quiet styling essays, and
              private studio invitations.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 border border-terracotta/60 bg-terracotta/10 px-4 py-3 text-xs text-ivory">
                <FiCheck className="h-4 w-4 text-terracotta shrink-0" />
                Thank you for subscribing (simulated demo).
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate>
                <div className="flex border-b border-ivory/35 focus-within:border-terracotta transition-colors">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    aria-label="Email address"
                    className="w-full bg-transparent py-2.5 text-xs text-ivory placeholder:text-ivory/45 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="px-2 text-sand hover:text-ivory transition-colors"
                  >
                    <FiArrowRight className="h-4 w-4" />
                  </button>
                </div>
                {error && <p className="mt-1.5 text-[11px] text-terracotta">{error}</p>}
              </form>
            )}
            <div className="mt-6 text-[11px] text-ivory/60 space-y-1">
              <p>{settings.contactEmail}</p>
              <p>{settings.contactPhone}</p>
              <p>{settings.address}</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-ivory/55">
          <p>
            © {new Date().getFullYear()} Aurelia Home. Frontend showcase with
            simulated local data only.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/policies#privacy" className="hover:text-ivory">
              Privacy Policy
            </Link>
            <Link href="/policies#terms" className="hover:text-ivory">
              Terms
            </Link>
            <span className="border border-ivory/20 px-2 py-0.5 text-[10px] uppercase tracking-wider">
              INR ₹
            </span>
            <span className="border border-ivory/20 px-2 py-0.5 text-[10px] uppercase tracking-wider">
              UPI · Cards · COD (Demo)
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
