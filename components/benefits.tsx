"use client";

import { FaBolt, FaLock, FaListUl } from "react-icons/fa";

function Benefits() {
  const reasons = [
    {
      icon: FaBolt,
      title: "Save time",
      description:
        "Get straight to the key points without leaving your workflow — no context switching required.",
    },
    {
      icon: FaLock,
      title: "Stays in your workspace",
      description:
        "Your summary lands exactly where your notes already live. No copy-pasting required.",
    },
    {
      icon: FaListUl,
      title: "Built to skim",
      description:
        "Clear headings and bullet points, so you find what matters at a glance.",
    },
  ];

  return (
    <section className="py-16 md:py-20 border-y border-app">
      <div className="max-w-2xl mx-auto px-6">
        <h2 className="text-center mb-10 md:mb-12">Why Y2Notion?</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {reasons.map((reason) => {
            const IconComponent = reason.icon;
            return (
              <div key={reason.title} className="card">
                <div className="flex items-center gap-3 mb-3">
                  <IconComponent className="text-accent text-xl shrink-0" />
                  <h3 className="font-medium text-text">{reason.title}</h3>
                </div>
                <p className="text-sm text-muted leading-relaxed">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Benefits;
