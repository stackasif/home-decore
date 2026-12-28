"use client";

import { useState } from "react";
import Link from "next/link";
import { FiCheck, FiExternalLink } from "react-icons/fi";
import { useStoreData } from "@/store/storeDataStore";
import { useUIStore } from "@/store/uiStore";

export default function AdminHomepageCMSPage() {
  const homepage = useStoreData((s) => s.homepage);
  const updateHomepage = useStoreData((s) => s.updateHomepage);
  const addToast = useUIStore((s) => s.addToast);

  const [heroForm, setHeroForm] = useState(homepage.hero || {});
  const [storyForm, setStoryForm] = useState(homepage.story || {});
  const [announcementsText, setAnnouncementsText] = useState(
    (homepage.announcements || []).join("\n")
  );

  const saveHero = (e) => {
    e.preventDefault();
    updateHomepage("hero", heroForm);
    addToast("Hero updated — refresh or visit storefront to view!");
  };

  const saveStory = (e) => {
    e.preventDefault();
    updateHomepage("story", storyForm);
    addToast("Brand story section updated!");
  };

  const saveAnnouncements = (e) => {
    e.preventDefault();
    const list = announcementsText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    updateHomepage("announcements", list);
    addToast("Announcement bar updated!");
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-1 text-terracotta-dark">Frontend CMS</p>
          <h1 className="font-serif text-4xl text-charcoal">
            Homepage Management
          </h1>
        </div>
        <Link href="/" className="btn-secondary py-2 text-[11px]">
          Preview Storefront <FiExternalLink className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Announcements */}
      <form
        onSubmit={saveAnnouncements}
        className="border border-border bg-ivory p-6 space-y-4"
      >
        <h2 className="font-serif text-2xl">Announcement Bar (One per line)</h2>
        <textarea
          rows={3}
          value={announcementsText}
          onChange={(e) => setAnnouncementsText(e.target.value)}
          className="input-luxury"
        />
        <button type="submit" className="btn-primary py-2.5">
          <FiCheck className="h-4 w-4" /> Save Announcements
        </button>
      </form>

      {/* Hero */}
      <form
        onSubmit={saveHero}
        className="border border-border bg-ivory p-6 space-y-4"
      >
        <h2 className="font-serif text-2xl">Hero Section</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label-luxury">Eyebrow Text</label>
            <input
              value={heroForm.eyebrow || ""}
              onChange={(e) =>
                setHeroForm({ ...heroForm, eyebrow: e.target.value })
              }
              className="input-luxury py-2.5"
            />
          </div>
          <div>
            <label className="label-luxury">Primary CTA Text</label>
            <input
              value={heroForm.primaryCtaText || ""}
              onChange={(e) =>
                setHeroForm({ ...heroForm, primaryCtaText: e.target.value })
              }
              className="input-luxury py-2.5"
            />
          </div>
        </div>
        <div>
          <label className="label-luxury">Hero Heading</label>
          <input
            value={heroForm.heading || ""}
            onChange={(e) =>
              setHeroForm({ ...heroForm, heading: e.target.value })
            }
            className="input-luxury py-2.5"
          />
        </div>
        <div>
          <label className="label-luxury">Supporting Subheading</label>
          <textarea
            rows={2}
            value={heroForm.subheading || ""}
            onChange={(e) =>
              setHeroForm({ ...heroForm, subheading: e.target.value })
            }
            className="input-luxury py-2.5"
          />
        </div>
        <div>
          <label className="label-luxury">Hero Image URL</label>
          <input
            value={heroForm.image || ""}
            onChange={(e) =>
              setHeroForm({ ...heroForm, image: e.target.value })
            }
            className="input-luxury py-2.5"
          />
        </div>
        <button type="submit" className="btn-primary py-2.5">
          <FiCheck className="h-4 w-4" /> Save Hero Section
        </button>
      </form>

      {/* Story */}
      <form
        onSubmit={saveStory}
        className="border border-border bg-ivory p-6 space-y-4"
      >
        <h2 className="font-serif text-2xl">Brand Storytelling Section</h2>
        <div>
          <label className="label-luxury">Heading</label>
          <input
            value={storyForm.heading || ""}
            onChange={(e) =>
              setStoryForm({ ...storyForm, heading: e.target.value })
            }
            className="input-luxury py-2.5"
          />
        </div>
        <div>
          <label className="label-luxury">Paragraph 1</label>
          <textarea
            rows={3}
            value={storyForm.body1 || ""}
            onChange={(e) =>
              setStoryForm({ ...storyForm, body1: e.target.value })
            }
            className="input-luxury py-2.5"
          />
        </div>
        <button type="submit" className="btn-primary py-2.5">
          <FiCheck className="h-4 w-4" /> Save Story Section
        </button>
      </form>
    </div>
  );
}
