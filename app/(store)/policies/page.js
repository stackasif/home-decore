export const metadata = {
  title: "Policies & Terms",
  description:
    "Shipping, returns, privacy, and terms of service for the Aurelia Home frontend demonstration.",
};

export default function PoliciesPage() {
  const sections = [
    {
      id: "shipping",
      title: "Shipping Policy",
      body: "We offer complimentary insured standard shipping across India on orders above ₹1,999. Standard orders are typically dispatched within 2–3 business days and arrive within 3–7 business days depending on PIN code. Express shipping (₹499) prioritizes dispatch.",
    },
    {
      id: "returns",
      title: "Return & Exchange Policy",
      body: "Unused, unwashed items in their original packaging may be requested for return within 14 days of delivery. Custom furniture orders and fragile scented candles are final sale unless damaged during transit.",
    },
    {
      id: "privacy",
      title: "Privacy Notice (Frontend Demo)",
      body: "This application is strictly a client-side demonstration. No personal information, payment details, or authentication credentials are transmitted to any external server or database. All cart, wishlist, and demo order data remain solely in your browser's localStorage.",
    },
    {
      id: "terms",
      title: "Terms & Conditions",
      body: "All pricing is displayed in Indian Rupees (INR ₹) and includes sample GST calculations for demonstration purposes. Demo coupon codes (WELCOME10, AURELIA15, FREESHIP) represent simulated promotions only.",
    },
  ];

  return (
    <div className="container-luxury section-padding max-w-4xl">
      <p className="eyebrow mb-3 text-terracotta-dark">Client Information</p>
      <h1 className="font-serif text-5xl text-charcoal mb-12">
        Policies & Terms
      </h1>

      <div className="space-y-12">
        {sections.map((s) => (
          <section
            key={s.id}
            id={s.id}
            className="scroll-mt-28 border-t border-border pt-8"
          >
            <h2 className="font-serif text-3xl text-charcoal mb-3">
              {s.title}
            </h2>
            <p className="text-sm leading-relaxed text-taupe">{s.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
