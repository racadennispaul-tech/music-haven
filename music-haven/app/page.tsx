export default function HomePage() {
  const packages = [
    {
      name: "Signature Song",
      price: "$49",
      desc: "A personalized original song crafted from your story, mood, and message.",
      features: [
        "1 custom song concept",
        "Up to 2 minutes",
        "Personalized lyrics",
        "Digital delivery",
      ],
    },
    {
      name: "Premium Storytrack",
      price: "$99",
      desc: "A more cinematic and emotional version for anniversaries, gifts, proposals, and birthdays.",
      features: [
        "Full custom lyrics",
        "Up to 3 minutes",
        "1 revision round",
        "Lyric card included",
      ],
      featured: true,
    },
    {
      name: "Forever Keepsake",
      price: "$149",
      desc: "A premium bespoke song package made for life’s most meaningful moments.",
      features: [
        "Priority production",
        "Up to 4 minutes",
        "2 revision rounds",
        "Cover artwork included",
      ],
    },
  ];

  const steps = [
    {
      title: "Share Your Story",
      text: "Tell us about the person, memory, occasion, or emotion you want turned into music.",
    },
    {
      title: "We Write & Compose",
      text: "We turn your story into heartfelt lyrics and a melody designed to feel personal and unforgettable.",
    },
    {
      title: "Receive Your Song",
      text: "Get a ready-to-share custom song you can gift, post, play, and treasure forever.",
    },
  ];

  const testimonials = [
    {
      quote:
        "I gave this as an anniversary surprise and we both cried. It felt like our love story turned into music.",
      name: "Angela M.",
    },
    {
      quote:
        "The lyrics sounded like they came straight from my heart. Beautiful, personal, and so worth it.",
      name: "David R.",
    },
    {
      quote:
        "Perfect gift idea. Unique, emotional, and something truly unforgettable.",
      name: "Jessa T.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#0c0c0d] text-white">
      <section className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(255,180,120,0.14),_transparent_35%),radial-gradient(circle_at_top_right,_rgba(255,255,255,0.08),_transparent_25%),linear-gradient(180deg,_#111214_0%,_#0c0c0d_100%)]">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-orange-300/10 blur-3xl" />
          <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-amber-200/10 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-10 md:px-10 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-16">
          <div>
            <div className="mb-4 inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/80 backdrop-blur">
              Personalized Music for Love, Gifts & Life Moments
            </div>

            <h1 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Turn your story into a
              <span className="block bg-gradient-to-r from-orange-200 via-amber-300 to-yellow-100 bg-clip-text text-transparent">
                custom song
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-white/70 md:text-lg">
              We create heartfelt, fully customized songs for anniversaries,
              birthdays, weddings, proposals, and unforgettable gifts — made
              from your memories, emotions, and message.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#pricing"
                className="rounded-2xl bg-white px-6 py-3 text-center text-sm font-medium text-black transition hover:scale-[1.02]"
              >
                Get Your Song
              </a>
              <a
                href="#how-it-works"
                className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-center text-sm font-medium text-white transition hover:bg-white/10"
              >
                See How It Works
              </a>
            </div>

            <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 text-sm text-white/70">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <div className="text-xl font-semibold text-white">100%</div>
                <div className="mt-1">Original lyrics</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <div className="text-xl font-semibold text-white">Fast</div>
                <div className="mt-1">Digital delivery</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <div className="text-xl font-semibold text-white">Perfect</div>
                <div className="mt-1">For gifting</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur-xl">
              <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-[#1a1b1f] to-[#101114] p-6">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-white/50">Featured Experience</p>
                    <h2 className="text-2xl font-semibold">
                      Your Story, Your Sound
                    </h2>
                  </div>
                  <div className="rounded-full bg-orange-300/10 px-3 py-1 text-xs text-orange-100">
                    Bespoke
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.25em] text-white/40">
                      Occasion
                    </p>
                    <p className="mt-2 text-lg text-white">
                      Anniversary Surprise
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.25em] text-white/40">
                      Mood
                    </p>
                    <p className="mt-2 text-lg text-white">
                      Romantic · Soulful · Cinematic
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.25em] text-white/40">
                      Inspired by
                    </p>
                    <p className="mt-2 text-lg text-white">
                      Your memories, your message, your love story
                    </p>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-orange-200/20 bg-gradient-to-r from-orange-200/10 to-amber-100/5 p-5">
                  <p className="text-sm text-white/60">
                    A custom song makes your emotions tangible — not just a
                    gift, but a memory that can be played forever.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="mx-auto max-w-7xl px-6 py-20 md:px-10"
        id="how-it-works"
      >
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.25em] text-orange-200/80">
            How it works
          </p>
          <h2 className="mt-3 text-3xl font-semibold md:text-5xl">
            Simple, personal, unforgettable
          </h2>
          <p className="mt-4 text-white/65">
            From your message to the final track, we make the process easy
            while keeping every song deeply personal.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6 shadow-xl"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-lg font-semibold text-orange-100">
                0{index + 1}
              </div>
              <h3 className="text-xl font-semibold">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/65">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-orange-200/80">
                Why choose us
              </p>
              <h2 className="mt-3 text-3xl font-semibold md:text-5xl">
                More than a song — it’s a memory you can replay
              </h2>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  "Tailored to your story and occasion",
                  "Emotion-first writing and composition",
                  "Perfect for gifts, surprises, and milestones",
                  "Beautifully crafted for sharing online or privately",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-black/20 p-4 text-white/75"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[32px] border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-8 shadow-2xl">
              <p className="text-sm text-white/50">Perfect for:</p>
              <div className="mt-5 flex flex-wrap gap-3">
                {[
                  "Anniversaries",
                  "Birthdays",
                  "Proposals",
                  "Weddings",
                  "Parents",
                  "Friendship gifts",
                  "Tributes",
                  "Just because",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border border-white/10 bg-black/20 p-5">
                <p className="text-white/75">
                  Every song is built around your story, making each track feel
                  intimate, thoughtful, and impossible to duplicate.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10" id="pricing">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.25em] text-orange-200/80">
            Pricing
          </p>
          <h2 className="mt-3 text-3xl font-semibold md:text-5xl">
            Choose your custom song package
          </h2>
          <p className="mt-4 text-white/65">
            Flexible options for meaningful gifts, special moments, and premium
            keepsakes.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`rounded-[30px] border p-7 shadow-2xl ${
                pkg.featured
                  ? "border-orange-200/30 bg-gradient-to-b from-orange-100/10 to-white/[0.04]"
                  : "border-white/10 bg-white/[0.03]"
              }`}
            >
              {pkg.featured && (
                <div className="mb-4 inline-flex rounded-full bg-orange-200/15 px-3 py-1 text-xs text-orange-100">
                  Most Popular
                </div>
              )}

              <h3 className="text-2xl font-semibold">{pkg.name}</h3>
              <p className="mt-2 text-white/65">{pkg.desc}</p>
              <div className="mt-6 text-4xl font-semibold">{pkg.price}</div>

              <ul className="mt-6 space-y-3 text-sm text-white/75">
                {pkg.features.map((feature) => (
                  <li
                    key={feature}
                    className="rounded-xl border border-white/10 bg-black/20 px-4 py-3"
                  >
                    {feature}
                  </li>
                ))}
              </ul>

              <button className="mt-7 w-full rounded-2xl bg-white px-5 py-3 text-sm font-medium text-black transition hover:scale-[1.01]">
                Select Package
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.25em] text-orange-200/80">
              Testimonials
            </p>
            <h2 className="mt-3 text-3xl font-semibold md:text-5xl">
              What customers feel after hearing their song
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((item) => (
              <div
                key={item.name}
                className="rounded-[28px] border border-white/10 bg-black/20 p-6"
              >
                <p className="text-white/75">“{item.quote}”</p>
                <p className="mt-5 text-sm font-medium text-orange-100">
                  {item.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="rounded-[36px] border border-white/10 bg-gradient-to-r from-white/10 to-white/[0.03] p-8 shadow-2xl md:p-12">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-orange-200/80">
                Ready to begin?
              </p>
              <h2 className="mt-3 text-3xl font-semibold md:text-5xl">
                Let’s create a song that feels like your story
              </h2>
              <p className="mt-4 max-w-xl text-white/70">
                Start with your memory, your message, or your special occasion —
                and we’ll turn it into something meaningful and lasting.
              </p>
            </div>

            <form className="grid gap-4 rounded-[28px] border border-white/10 bg-black/20 p-6">
              <input
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/35 outline-none"
                placeholder="Your name"
                type="text"
              />
              <input
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/35 outline-none"
                placeholder="Email address"
                type="email"
              />
              <textarea
                className="min-h-[120px] rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/35 outline-none"
                placeholder="Tell us about the occasion, person, and emotion behind the song"
              />
              <button
                type="submit"
                className="rounded-2xl bg-white px-5 py-3 text-sm font-medium text-black transition hover:scale-[1.01]"
              >
                Submit Request
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}