function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Paste your URL",
      description: "Copy the link of any YouTube video and drop it in.",
    },
    {
      number: "02",
      title: "Get your summary",
      description:
        "Click summarize and your markdown summary is ready in seconds.",
    },
    {
      number: "03",
      title: "Save to Notion",
      description:
        "Pick a page or database in your workspace and save it there.",
    },
  ];

  return (
    <section className="py-16 md:py-20 border-app border-y bg-white">
      <div className="max-w-2xl mx-auto px-6">
        <h2 className="text-center mb-10 md:mb-12">How it works</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6">
          {steps.map((step) => (
            <div key={step.number} className="flex flex-col items-start">
              <span className="mb-5 inline-flex items-center justify-center w-10 h-10 rounded-full bg-accent text-white font-medium text-sm">
                {step.number}
              </span>
              <h3 className="mb-2">{step.title}</h3>
              <p className="text-[15px] text-muted leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
