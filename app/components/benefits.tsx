function Benefits() {
  const reasons = [
    {
      title: "Save time",
      description:
        "Skip the video and get straight to the key points — no more switching between five tabs.",
    },
    {
      title: "Stays in your workspace",
      description:
        "Your summary lands exactly where your notes already live. No copy-pasting required.",
    },
    {
      title: "Works in any language",
      description:
        "Get a summary in the same language as the video — no extra setup.",
    },
  ];

  return (
    <section className="py-16 md:py-20 border-y border-app">
      <div className="max-w-2xl mx-auto px-6">
        <h2 className="text-center mb-10 md:mb-12">Why Y2Notion?</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {reasons.map((reason) => (
            <div key={reason.title} className="card">
              <h3 className="mb-2">{reason.title}</h3>
              <p className="text-[15px] text-muted leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Benefits;
