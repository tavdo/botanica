const STEPS = [
  {
    emoji: "🌷",
    title: "აირჩიე",
    desc: "მზა თაიგული კატალოგიდან ან ააწყვე შენით — დღეს ხელმისაწვდომი ყვავილებით.",
  },
  {
    emoji: "💳",
    title: "გადაიხადე",
    desc: "უსაფრთხო ონლაინ გადახდა ბარათით — სწრაფად და მარტივად.",
  },
  {
    emoji: "🚚",
    title: "მიიღე",
    desc: "მიტანა თბილისში შენთვის სასურველ დროს — ყვავილები ყოველთვის ახალია.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="max-w-site mx-auto px-6 py-[70px]">
      <div className="text-center max-w-[60ch] mx-auto mb-11">
        <span className="text-rose-deep font-bold text-[0.82rem] tracking-[0.14em] uppercase block mb-2.5">
          როგორ მუშაობს
        </span>
        <h2 className="text-[clamp(1.7rem,3.2vw,2.4rem)] mb-3">
          სამი მარტივი ნაბიჯი
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {STEPS.map((step, i) => (
          <div
            key={step.title}
            className="bg-paper rounded-card p-8 shadow-card text-center"
            style={{ transitionDelay: `${i * 0.1}s` }}
          >
            <div className="w-[58px] h-[58px] mx-auto mb-4 rounded-full bg-rose-mist grid place-items-center text-2xl">
              {step.emoji}
            </div>
            <h3 className="text-[1.05rem] mb-2">{step.title}</h3>
            <p className="text-ink-soft text-[0.88rem]">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
