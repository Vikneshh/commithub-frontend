import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  LazyMotion,
  MotionConfig,
  domAnimation,
  m,
  useReducedMotion,
} from "motion/react";
import { VerifiedTick } from "./PremiumBadge";
import { ChatIcon, CheckIcon, HeartIcon, XIcon } from "./Icons";

// same curve the css animations use, so motion and the rest of the app feel alike
const EASE = [0.22, 0.61, 0.36, 1];

// made up people for the demo deck in the hero, not real accounts
const demoProfiles = [
  {
    name: "Priya",
    initials: "PR",
    role: "Backend · Go",
    about:
      "Building a self-hosted analytics tool. Need someone who enjoys frontend more than I do.",
    tags: ["Go", "Postgres", "Docker"],
    swipe: 1,
  },
  {
    name: "Marcus",
    initials: "MA",
    role: "Mobile · React Native",
    about:
      "Weekend hacker. Looking for a buddy to finally ship one of my side projects.",
    tags: ["React Native", "TypeScript"],
    swipe: -1,
  },
  {
    name: "Aiko",
    initials: "AI",
    role: "ML · Python",
    about:
      "Maintaining a small OSS library for audio models, always happy to onboard contributors.",
    tags: ["Python", "PyTorch", "OSS"],
    swipe: 1,
  },
  {
    name: "Diego",
    initials: "DI",
    role: "Full stack · Rust",
    about:
      "Ex-agency dev, now hunting for a technical co-founder for a dev tools idea.",
    tags: ["Rust", "Svelte", "AWS"],
    swipe: 1,
  },
];

const audiences = [
  {
    icon: "🛠️",
    title: "Side project builders",
    text: "Got an idea and need someone who writes the half of the stack you don't.",
  },
  {
    icon: "🌱",
    title: "Open source folks",
    text: "Find contributors and co-maintainers who care about the same problems.",
  },
  {
    icon: "🚀",
    title: "Founders",
    text: "Meet a technical co-founder before the pitch deck, not after.",
  },
  {
    icon: "🤝",
    title: "Learners and mentors",
    text: "Pair up with someone a step ahead, or be that person for someone else.",
  },
];

const steps = [
  {
    title: "Make your profile",
    text: "A photo, a few lines about what you build and what you're after. Takes a minute.",
  },
  {
    title: "Go through the feed",
    text: "One developer at a time. Interested or skip, no cold DMs to write.",
  },
  {
    title: "Match and chat",
    text: "Once they accept your request a private chat opens up, just the two of you.",
  },
];

// slides up into place the first time it scrolls into view, then stays put
const Reveal = ({ children, delay = 0, className = "" }) => (
  <m.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.5, ease: EASE, delay }}
    className={className}
  >
    {children}
  </m.div>
);

const SectionHeading = ({ eyebrow, title, text }) => (
  <Reveal className="mx-auto mb-12 max-w-2xl text-center">
    <p className="text-sm font-semibold uppercase tracking-widest text-primary">
      {eyebrow}
    </p>
    <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
      {title}
    </h2>
    {text && <p className="mt-4 text-base-content/60">{text}</p>}
  </Reveal>
);

const DemoCard = ({ profile }) => (
  <div className="card h-full overflow-hidden border border-base-300 bg-base-200 shadow-xl">
    <div className="relative flex h-44 items-center justify-center bg-linear-to-br from-primary/25 via-secondary/15 to-accent/20">
      <span className="font-display flex h-20 w-20 items-center justify-center rounded-full bg-base-100 text-2xl font-bold text-primary shadow-md">
        {profile.initials}
      </span>
    </div>
    <div className="card-body gap-3 p-5">
      <div>
        <h3 className="text-lg font-bold">{profile.name}</h3>
        <p className="text-sm text-base-content/60">{profile.role}</p>
      </div>
      <p className="text-sm leading-relaxed text-base-content/80">
        {profile.about}
      </p>
      <div className="mt-auto flex flex-wrap gap-1.5">
        {profile.tags.map((tag) => (
          <span key={tag} className="badge badge-ghost badge-sm">
            {tag}
          </span>
        ))}
      </div>
    </div>
  </div>
);

// a little stack of cards that swipes itself, so you get what the feed is before
// signing up. purely decorative, hidden from screen readers
const CardDeck = () => {
  const [top, setTop] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    // cards flying around on their own is exactly what reduced motion is asking us not to do
    if (reduceMotion) return;
    const id = setInterval(
      () => setTop((t) => (t + 1) % demoProfiles.length),
      2800,
    );
    return () => clearInterval(id);
  }, [reduceMotion]);

  const visible = [0, 1, 2].map(
    (i) => demoProfiles[(top + i) % demoProfiles.length],
  );
  const current = visible[0];

  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-xs select-none">
      <div className="relative h-104">
        <AnimatePresence initial={false}>
          {visible.map((profile, i) => (
            <m.div
              key={profile.name}
              custom={profile.swipe}
              className="absolute inset-0"
              style={{ zIndex: 3 - i }}
              initial={{ opacity: 0, scale: 0.86, y: 44 }}
              animate={{ opacity: 1, scale: 1 - i * 0.05, y: i * 16 }}
              // custom carries which way this one leaves, right for interested, left for skip
              exit={(dir) => ({
                x: dir * 320,
                rotate: dir * 14,
                opacity: 0,
                transition: { duration: 0.45, ease: EASE },
              })}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <DemoCard profile={profile} />
            </m.div>
          ))}
        </AnimatePresence>
      </div>

      {/* hints at which button the next swipe is going to "press" */}
      <div className="mt-10 flex justify-center gap-6">
        <span
          className={`btn btn-circle btn-swipe btn-swipe-no pointer-events-none h-12 w-12 ${
            current.swipe < 0 ? "border-error! text-error!" : ""
          }`}
        >
          <XIcon className="h-5 w-5" />
        </span>
        <span
          className={`btn btn-circle btn-swipe btn-swipe-yes pointer-events-none h-12 w-12 ${
            current.swipe > 0 ? "border-accent! text-accent!" : ""
          }`}
        >
          <HeartIcon className="h-5 w-5" />
        </span>
      </div>
    </div>
  );
};

const features = [
  {
    icon: <ChatIcon className="h-5 w-5" />,
    title: "Real-time chat",
    text: "Messages land the moment they're sent, and the history is there when you come back.",
  },
  {
    icon: (
      <span className="h-2.5 w-2.5 rounded-full bg-success ring-4 ring-success/20" />
    ),
    title: "Live presence",
    text: "A green dot shows which of your connections are online right now.",
  },
  {
    icon: <CheckIcon className="h-5 w-5" />,
    title: "Mutual only",
    text: "Nobody can message you until you've accepted them. Your inbox stays yours.",
  },
  {
    icon: (
      <VerifiedTick
        user={{ isPremium: true, membershipType: "gold" }}
        className="h-5 w-5"
        title="Verified tick"
      />
    ),
    title: "Verified members",
    text: "Silver and Gold members get a tick beside their name and a badge on their card.",
  },
];

const Landing = () => {
  return (
    // m + LazyMotion instead of motion. we only use the dom bits, and this way the
    // landing chunk doesn't carry the whole library. reducedMotion="user" turns the
    // movement off for anyone who's asked their OS for that
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        {/* clip and not hidden, the swiped cards fly off sideways and shouldn't make the page scroll */}
        <div className="overflow-x-clip">
          {/* hero */}
          <section className="relative">
            <div className="bg-grid pointer-events-none absolute inset-0" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 h-80 w-[40rem] max-w-full -translate-x-1/2 rounded-full bg-primary/15 blur-3xl"
            />

            <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-4 pb-20 pt-16 sm:pt-24 lg:grid-cols-[1.15fr_1fr]">
              <div className="text-center lg:text-left">
                <m.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="badge badge-ghost gap-1.5 border-base-300 py-3 font-medium"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-success" />
                  Built for developers
                </m.p>

                <m.h1
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.08 }}
                  className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
                >
                  Find the devs you&apos;ll{" "}
                  <span className="bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
                    actually want to build with.
                  </span>
                </m.h1>

                <m.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.16 }}
                  className="mx-auto mt-6 max-w-lg text-lg text-base-content/70 lg:mx-0"
                >
                  CommitHub is a matchmaking app for developers. Browse
                  profiles, connect when the interest is mutual, and pick it up
                  in a real-time chat.
                </m.p>

                <m.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.24 }}
                  className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
                >
                  <Link to="/signup" className="btn btn-primary btn-lg px-7">
                    Get started, it&apos;s free
                  </Link>
                  <Link to="/login" className="btn btn-ghost btn-lg">
                    I have an account
                  </Link>
                </m.div>
              </div>

              <m.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
              >
                <CardDeck />
              </m.div>
            </div>
          </section>

          {/* who it's for */}
          <section className="border-t border-base-300 bg-base-200/50 py-24">
            <div className="mx-auto max-w-6xl px-4">
              <SectionHeading
                eyebrow="Who it's for"
                title="Any dev looking for their people"
                text="Whether you want a collaborator for the weekend or a co-founder for the next five years."
              />
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {audiences.map((item, i) => (
                  <Reveal key={item.title} delay={i * 0.08} className="h-full">
                    <article className="hover-lift card h-full border border-base-300 bg-base-100">
                      <div className="card-body gap-3 p-6">
                        <span className="flex h-11 w-11 items-center justify-center rounded-box bg-base-200 text-xl">
                          {item.icon}
                        </span>
                        <h3 className="text-lg font-semibold">{item.title}</h3>
                        <p className="text-sm leading-relaxed text-base-content/65">
                          {item.text}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* how it works */}
          <section className="py-24">
            <div className="mx-auto max-w-5xl px-4">
              <SectionHeading
                eyebrow="How it works"
                title="Three steps, no networking events"
              />
              <ol className="grid grid-cols-1 gap-10 md:grid-cols-3">
                {steps.map((step, i) => (
                  // m.li and not Reveal, a div between the ol and its li isn't valid
                  <m.li
                    key={step.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5, ease: EASE, delay: i * 0.1 }}
                    className="text-center md:text-left"
                  >
                    <span className="font-display bg-linear-to-br from-primary to-secondary bg-clip-text text-5xl font-bold text-transparent">
                      0{i + 1}
                    </span>
                    <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-base-content/65">
                      {step.text}
                    </p>
                  </m.li>
                ))}
              </ol>
            </div>
          </section>

          {/* features */}
          <section className="border-t border-base-300 bg-base-200/50 py-24">
            <div className="mx-auto max-w-5xl px-4">
              <SectionHeading
                eyebrow="What's inside"
                title="Everything you need, nothing you don't"
              />
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {features.map((feature, i) => (
                  <Reveal
                    key={feature.title}
                    delay={(i % 2) * 0.08}
                    className="h-full"
                  >
                    <article className="flex h-full gap-4 rounded-box border border-base-300 bg-base-100 p-6">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        {feature.icon}
                      </span>
                      <div>
                        <h3 className="font-semibold">{feature.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-base-content/65">
                          {feature.text}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* last nudge before the footer */}
          <section className="px-4 py-24">
            <Reveal className="relative mx-auto max-w-4xl overflow-hidden rounded-box border border-base-300 bg-base-200 px-6 py-16 text-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 -top-32 h-64 bg-linear-to-b from-primary/20 to-transparent blur-2xl"
              />
              <div className="relative">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Your next collaborator is probably already here.
                </h2>
                <p className="mx-auto mt-4 max-w-md text-base-content/65">
                  Set up your profile and see who&apos;s around.
                </p>
                <Link to="/signup" className="btn btn-primary btn-lg mt-8 px-8">
                  Create your account
                </Link>
              </div>
            </Reveal>
          </section>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
};

export default Landing;
