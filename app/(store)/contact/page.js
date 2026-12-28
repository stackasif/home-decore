"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FiMail, FiPhone, FiMapPin, FiCheck } from "react-icons/fi";
import { contactSchema } from "@/lib/validations";
import { useStoreData } from "@/store/storeDataStore";
import { useUIStore } from "@/store/uiStore";

export default function ContactPage() {
  const settings = useStoreData((s) => s.settings);
  const addMessage = useStoreData((s) => s.addMessage);
  const addToast = useUIStore((s) => s.addToast);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data) => {
    addMessage(data);
    setSubmitted(true);
    reset();
    addToast("Message received (stored locally for demo).");
  };

  return (
    <div className="container-luxury section-padding">
      <div className="max-w-2xl mb-14">
        <p className="eyebrow mb-3 text-terracotta-dark">Client Concierge</p>
        <h1 className="font-serif text-5xl sm:text-6xl text-charcoal mb-4">
          Get in Touch
        </h1>
        <p className="text-sm leading-relaxed text-taupe">
          Whether you need styling assistance, bespoke gifting quantities, or
          help with a demo order, our concierge team is happy to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          <div className="border border-border bg-cream p-7 space-y-5">
            <div className="flex items-start gap-4">
              <FiMail className="h-5 w-5 text-terracotta mt-0.5" />
              <div>
                <p className="label-luxury mb-0.5">Email</p>
                <p className="text-sm text-charcoal">{settings.contactEmail}</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <FiPhone className="h-5 w-5 text-terracotta mt-0.5" />
              <div>
                <p className="label-luxury mb-0.5">Phone</p>
                <p className="text-sm text-charcoal">{settings.contactPhone}</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <FiMapPin className="h-5 w-5 text-terracotta mt-0.5" />
              <div>
                <p className="label-luxury mb-0.5">Flagship Studio</p>
                <p className="text-sm text-charcoal leading-relaxed">
                  {settings.address}
                </p>
              </div>
            </div>
          </div>

          <div className="border border-border bg-beige/50 p-7 text-xs leading-relaxed text-taupe">
            <p className="label-luxury text-charcoal mb-2">Studio Hours</p>
            <p>Tuesday – Sunday: 11:00 AM – 7:30 PM IST</p>
            <p className="mt-1">Closed on Mondays & national holidays.</p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="border border-border bg-cream p-7 sm:p-10">
            {submitted ? (
              <div className="py-12 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-olive/15 text-olive">
                  <FiCheck className="h-6 w-6" />
                </div>
                <h2 className="font-serif text-3xl text-charcoal mb-2">
                  Thank You for Writing
                </h2>
                <p className="text-xs text-taupe max-w-sm mx-auto mb-6">
                  Your message has been saved locally in this frontend demo and
                  appears inside the Admin Messages inbox.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="btn-secondary"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="label-luxury">Full Name *</label>
                    <input
                      {...register("name")}
                      className="input-luxury"
                      placeholder="Ananya Sharma"
                    />
                    {errors.name && (
                      <p className="mt-1 text-[11px] text-red-700">
                        {errors.name.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="label-luxury">Email *</label>
                    <input
                      type="email"
                      {...register("email")}
                      className="input-luxury"
                      placeholder="you@example.com"
                    />
                    {errors.email && (
                      <p className="mt-1 text-[11px] text-red-700">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="label-luxury">Phone (Optional)</label>
                    <input
                      {...register("phone")}
                      className="input-luxury"
                      placeholder="9820145678"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-[11px] text-red-700">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="label-luxury">Subject *</label>
                    <input
                      {...register("subject")}
                      className="input-luxury"
                      placeholder="Styling inquiry"
                    />
                    {errors.subject && (
                      <p className="mt-1 text-[11px] text-red-700">
                        {errors.subject.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="label-luxury">Message *</label>
                  <textarea
                    rows={5}
                    {...register("message")}
                    className="input-luxury"
                    placeholder="Tell us about your space or question..."
                  />
                  {errors.message && (
                    <p className="mt-1 text-[11px] text-red-700">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <button type="submit" className="btn-primary">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
