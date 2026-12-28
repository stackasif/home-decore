import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

export const metadata = {
  title: "About Us",
  description:
    "Discover the craft, philosophy, and quiet Indian design ethos behind Aurelia Home.",
};

export default function AboutPage() {
  return (
    <div>
      <section className="container-luxury section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-4 text-terracotta-dark">Our Story</p>
            <h1 className="font-serif text-5xl sm:text-6xl leading-[1.06] text-charcoal mb-6">
              Crafted for Calm, Rooted in India.
            </h1>
            <p className="text-sm sm:text-[15px] leading-relaxed text-taupe mb-5">
              Aurelia Home began with a simple belief: the objects we live with
              should slow us down, soften the edges of modern life, and age with
              graceful patina.
            </p>
            <p className="text-sm sm:text-[15px] leading-relaxed text-taupe mb-8">
              Working closely with independent potters in Khurja, hand-loom
              weavers in Jaipur, brasssmiths in Moradabad, and linen ateliers in
              Mumbai, we curate timeless pieces in warm ivory, sand, raw clay,
              and aged bronze.
            </p>
            <Link href="/shop" className="btn-primary">
              Explore the Catalog <FiArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="lg:col-span-6 aspect-[4/5] overflow-hidden bg-beige">
            <img
              src="https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1200&q=85"
              alt="Aurelia Home studio aesthetic"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-beige/45 border-y border-border section-padding">
        <div className="container-luxury grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              num: "01",
              title: "Honest Materials",
              desc: "Undyed wool, kiln-fired terracotta, solid white oak, European flax linen, and natural travertine stone.",
            },
            {
              num: "02",
              title: "Small-Batch Craft",
              desc: "Rather than mass production, we release thoughtful seasonal runs celebrating natural human variation.",
            },
            {
              num: "03",
              title: "Built to Endure",
              desc: "Quiet forms that transcend fleeting trends, designed to move with you from home to home.",
            },
          ].map((item) => (
            <div key={item.num} className="border-t border-charcoal/30 pt-6">
              <p className="font-serif text-3xl text-terracotta mb-3">
                {item.num}
              </p>
              <h2 className="font-serif text-3xl text-charcoal mb-3">
                {item.title}
              </h2>
              <p className="text-sm leading-relaxed text-taupe">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
