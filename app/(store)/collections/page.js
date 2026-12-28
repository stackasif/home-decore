import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { COLLECTIONS, ROOMS } from "@/data/collections";

export const metadata = {
  title: "Collections & Inspiration",
  description:
    "Explore curated seasonal home decor edits including The Earthy Edit, Slow Living, Minimal Spaces, Warm Neutrals, and Modern Heritage.",
};

export default function CollectionsPage() {
  return (
    <div>
      <section className="bg-beige/45 border-b border-border py-16 sm:py-20">
        <div className="container-luxury max-w-3xl">
          <p className="eyebrow mb-3 text-terracotta-dark">Editorial Edits</p>
          <h1 className="font-serif text-5xl sm:text-6xl text-charcoal leading-[1.06]">
            Stories Told Through Texture, Light & Form
          </h1>
          <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-taupe">
            Each collection brings together complementary ceramics, textiles,
            lighting, and art designed to feel effortlessly composed inside your
            home.
          </p>
        </div>
      </section>

      <section className="container-luxury section-padding space-y-20">
        {COLLECTIONS.map((col, idx) => (
          <div
            key={col.id}
            className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center ${
              idx % 2 === 1 ? "lg:flex-row-reverse" : ""
            }`}
          >
            <div
              className={`lg:col-span-7 overflow-hidden bg-beige aspect-[16/11] ${
                idx % 2 === 1 ? "lg:order-2" : ""
              }`}
            >
              <img
                src={col.image}
                alt={col.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div
              className={`lg:col-span-5 ${idx % 2 === 1 ? "lg:order-1" : ""}`}
            >
              <p className="eyebrow mb-2 text-terracotta-dark">{col.season}</p>
              <h2 className="font-serif text-4xl sm:text-5xl text-charcoal mb-3">
                {col.name}
              </h2>
              <p className="font-serif text-xl text-umber italic mb-4">
                {col.tagline}
              </p>
              <p className="text-sm leading-relaxed text-taupe mb-7">
                {col.description}
              </p>
              <Link
                href={`/shop?collection=${col.slug}`}
                className="btn-primary"
              >
                Shop {col.name}
                <FiArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ))}
      </section>

      <section id="rooms" className="bg-charcoal text-ivory section-padding">
        <div className="container-luxury">
          <div className="mb-12">
            <p className="text-[11px] uppercase tracking-[0.2em] text-sand mb-2">
              Spatial Inspiration
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl">Explore by Room</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ROOMS.map((room) => (
              <Link
                key={room.slug}
                href={`/shop?room=${room.slug}`}
                className="group border border-ivory/10 overflow-hidden bg-charcoal-light/40 hover:border-terracotta/60 transition-colors"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex items-center justify-between">
                  <div>
                    <h3 className="font-serif text-2xl">{room.name}</h3>
                    <p className="text-xs text-ivory/65 mt-0.5">
                      {room.description}
                    </p>
                  </div>
                  <FiArrowRight className="h-4 w-4 text-sand" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
