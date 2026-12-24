"use client";

import { Check } from "lucide-react";
import { useScroll } from "@/context/ScrollContext";

const PLANS = [
  {
    name: "Growth",
    price: "₹40,000",
    tagline: "For brands building a consistent presence",
    cta: "Get Started",
    features: [
      "8 Reels",
      "8 Graphics",
      "Content Creation",
      "Ads Management",
      "Growth Strategy",
      "Google Business Profile Management",
      "Social Media Management",
      "Monthly Report",
    ],
  },
  {
    name: "Scale",
    price: "₹63,000",
    tagline: "For brands ready to reach and engage more people",
    cta: "Choose Scale",
    popular: true,
    features: [
      "12 Reels",
      "12 Graphics",
      "Regular Interactive Stories",
      "Content Creation",
      "Ads Management",
      "Social Media Management",
      "Growth Strategy",
      "Influencer Collaboration Management",
      "Google Business Profile Management",
      "Detailed Monthly Analysis Report",
    ],
  },
  {
    name: "Premium",
    price: "₹1,50,000",
    tagline: "For brands that want a complete marketing team",
    cta: "Book a Call",
    features: [
      "Unlimited Reels and Graphics* (According to Strategy)",
      "Regular Interactive Stories",
      "Content Creation",
      "Ads Management",
      "Social Media Management",
      "Ad Creative Testing",
      "Growth Strategy",
      "1 Influencer Collaboration Included",
      "Google Business Profile Management",
      "WhatsApp and Instagram Auto-Replies for Leads",
      "Competitor and Trend Tracking",
      "Monthly Performance Report",
    ],
  },
];

export default function Plans() {
  const { goToId } = useScroll();

  return (
    <section id="plans" className="relative bg-bg overflow-hidden" style={{ height: "100vh" }}>
      {/* data-scroll: FullPageScroll lets this area scroll before moving to the next screen */}
      <div data-scroll className="h-full overflow-y-auto overscroll-contain">
        <div className="min-h-full flex flex-col justify-center max-w-6xl mx-auto pl-5 pr-12 sm:px-12 pt-24 pb-8">
          <div className="text-center mb-7">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-bright mb-3">
              Plans &amp; Pricing
            </p>
            <h2 className="font-display font-semibold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-fg">
              Content, ads and strategy,
              <span className="text-accent-bright"> managed by one team</span>
            </h2>
            <p className="mt-3 text-fg-muted text-sm sm:text-base">
              Choose the plan that fits where your brand is today, and scale up when you&rsquo;re ready.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className="relative rounded-2xl p-6 flex flex-col"
                style={{
                  background: "#ffffff",
                  border: plan.popular ? "2px solid var(--accent)" : "1px solid #e5e5e5",
                  boxShadow: plan.popular
                    ? "0 12px 40px rgba(204,17,17,0.18)"
                    : "0 4px 24px rgba(0,0,0,0.06)",
                }}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-1 font-mono text-[0.6rem] uppercase tracking-widest text-bg">
                    Most Popular
                  </span>
                )}
                <h3 className="font-display font-semibold text-sm uppercase tracking-[0.2em] text-fg">
                  {plan.name}
                </h3>
                <p className="mt-2 text-xs text-fg-muted">
                  <span className="font-display font-semibold text-3xl text-fg">{plan.price}</span>
                  {" "}/ month
                </p>
                <p className="mt-2 text-sm text-fg-muted">{plan.tagline}</p>

                <ul className="mt-4 mb-5 flex flex-col gap-1.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-[0.8125rem] leading-5 text-fg">
                      <Check size={14} strokeWidth={2.5} className="mt-[3px] shrink-0 text-accent-bright" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => goToId("contact")}
                  className={`mt-auto rounded-full px-6 py-3 text-sm font-medium transition-colors duration-200 ${
                    plan.popular
                      ? "bg-accent text-bg hover:bg-accent-bright"
                      : "border border-surface-border text-fg hover:border-accent hover:text-accent-bright"
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>

          <p className="mt-5 text-center text-xs leading-relaxed text-fg-muted">
            *Produced as per a monthly content calendar agreed in advance.
            <br />
            Ad spend and any third-party tool charges are separate. Influencer fees are separate,
            except for the 1 collaboration included in Premium.
          </p>
        </div>
      </div>
    </section>
  );
}
