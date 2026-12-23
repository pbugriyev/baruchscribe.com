import React from "react";
import {
  ArrowRight,
  BookOpenText,
  CheckCircle,
  Ear,
  FileLock,
  LockSimple,
  Microphone,
  ShieldCheck,
  SlidersHorizontal,
  UsersThree,
} from "@phosphor-icons/react/dist/ssr";
import {
  FaqAccordion,
  FloatingNav,
  FoundingForm,
  ScrollReveal,
  TaglineReveal,
  type FaqItem,
} from "./components/LandingInteractive";

const BENEFITS = [
  {
    icon: Ear,
    title: "Stay with the person in front of you",
    body: "Speech transcribes directly on your Android phone by default, or through cloud transcription under a signed Business Associate Agreement with one day maximum retention. Optional live question suggestions can be switched off at any time.",
  },
  {
    icon: BookOpenText,
    title: "Grow across ten biblical counseling skills",
    body: "Every session maps to ten skills drawn from Scripture under Love, Know, Speak, and Do. Each skill points to what the app heard in your own words, and prayer is never penalized when the microphone does not pick it up.",
  },
  {
    icon: UsersThree,
    title: "Let overseers shepherd without reading private files",
    body: "Counselors link up to two overseers by invite only. Coaching reports are encrypted on the phone before sending and open at baruchscribe.com/overseer. Overseers never see notes, transcripts, or case reports.",
  },
  {
    icon: ShieldCheck,
    title: "Keep complete ownership of counseling records",
    body: "Notes stay on your phone or in your own Google Drive or OneDrive. Admin overseers can choose which features and Growth Path skills appear for their team, while consent settings always remain locked to the counselor.",
  },
];

const PILLARS = [
  {
    name: "Love",
    skills: ["Involvement and listening", "Hope in Christ"],
  },
  {
    name: "Know",
    skills: ["Gathering the facts", "Heart motives"],
  },
  {
    name: "Speak",
    skills: [
      "Faithful use of Scripture",
      "Calling to repentance with gentleness",
    ],
  },
  {
    name: "Do",
    skills: [
      "Practical next steps and homework",
      "Prayer and dependence on God",
      "Connection to the church",
      "Staying within your role",
    ],
  },
];

const STEPS = [
  {
    number: "01",
    icon: Microphone,
    title: "Record with clear consent",
    body: "Start a session on your Android phone or at baruchscribe.com/app after confirming counselee consent. Keep the device out of sight or glance at optional live question prompts.",
  },
  {
    number: "02",
    icon: FileLock,
    title: "Review notes and coaching report",
    body: "When the session closes, Baruch Scribe drafts structured notes for your own storage and builds a single page Post Session Coaching Report directly on your device.",
  },
  {
    number: "03",
    icon: SlidersHorizontal,
    title: "Share with your overseer on your terms",
    body: "Sharing stays manual by default, or you can turn on automatic sharing. Your overseer reads the encrypted report at baruchscribe.com/overseer before supervision.",
  },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What can an overseer see when linked to a counselor?",
    answer:
      "An overseer sees only the encrypted single page Post Session Coaching Reports that a counselor chooses to share, viewed at baruchscribe.com/overseer. Overseers never see session notes, transcripts, or case reports.",
  },
  {
    question: "How does overseer linking and control work?",
    answer:
      "A counselor can link up to two overseers by invite only and can remove an overseer at any time. Sharing is manual by default unless the counselor turns on automatic sharing. An overseer with the Admin role can choose which features and Growth Path skills appear, while consent settings can never be changed by an overseer.",
  },
  {
    question: "Where are counseling notes and transcripts stored?",
    answer:
      "Your notes stay on your phone or in your own Google Drive or OneDrive. Baruch Scribe has no ads and no analytics. On Android, transcription runs directly on your phone by default.",
  },
  {
    question: "What about cloud transcription and HIPAA?",
    answer:
      "When cloud transcription is used, audio goes to AssemblyAI under a signed Business Associate Agreement with one day maximum retention. Full HIPAA Business Associate Agreement coverage across all services is in progress.",
  },
  {
    question: "What devices work in the Founding 12 preview beta?",
    answer:
      "The preview beta runs on Android phones and on laptop web browsers at baruchscribe.com/app. Overseers sign in from any browser at baruchscribe.com/overseer.",
  },
  {
    question: "Does Baruch Scribe penalize a counselor if prayer is not picked up?",
    answer:
      "No. Prayer is never penalized when the microphone does not pick it up, and skills that did not come up during a session are left blank rather than marked zero.",
  },
  {
    question: "Can I turn off live question suggestions during a session?",
    answer:
      "Yes. Live question suggestions are optional and can be switched off at any time so the app only records and drafts notes.",
  },
  {
    question: "What does the Founding 12 preview beta cost?",
    answer:
      "Joining the Founding 12 preview beta is free with no credit card required. You can stop testing at any time and keep every note stored on your device or in your own Drive.",
  },
];

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-[#F7F4F3] text-[#3E566B]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />

      <FloatingNav />

      <main id="main-content">
        {/* HERO SECTION */}
        <section className="mx-auto max-w-5xl px-6 pb-16 pt-24 sm:pb-24 sm:pt-32">
          <div className="mx-auto flex max-w-[680px] flex-col items-center text-center">
            <p className="caption-3 inline-flex items-center gap-2 rounded-full border border-[#9DB6C9]/60 bg-white px-3 py-1 text-[#324E66]">
              Free Founding 12 preview beta
            </p>

            <h1 className="heading-1 hero-heading-gradient mt-6 max-w-[680px]">
              Shepherd every counselor
              <br />
              with clear session insight
            </h1>

            <p className="body-3 mt-6 max-w-[680px] text-[#3E566B]">
              Baruch Scribe transcribes biblical counseling sessions on Android
              or laptop web, drafts structured notes for your own storage, and
              sends encrypted coaching reports to your overseers without
              exposing private records.
            </p>

            <div className="mt-8 flex flex-col items-center gap-4">
              <a
                href="#founding"
                className="button-md motion-color inline-flex items-center justify-center gap-2 rounded-lg bg-[#324E66] px-3 py-2 text-white hover:bg-[#243A4D] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#324E66] focus-visible:ring-offset-2"
              >
                Join the Founding 12
                <ArrowRight size={18} weight="bold" aria-hidden="true" />
              </a>

              <p className="caption-4 text-[#526A80]">
                Android phones and laptop web · No ads or analytics · Notes stay
                in your own storage
              </p>
            </div>
          </div>

          {/* HERO PRODUCT PREVIEW */}
          <div className="mt-12 rounded-3xl border border-[#9DB6C9]/60 bg-white p-3 sm:mt-16">
            <div className="grid gap-3 md:grid-cols-2">
              {/* Left panel: Live session companion */}
              <article className="flex flex-col justify-between rounded-xl border border-[#9DB6C9]/60 bg-[#F7F4F3] p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="caption-3 uppercase tracking-wider text-[#526A80]">
                      During the session
                    </span>
                    <span className="caption-4 inline-flex items-center gap-1 rounded-md border border-[#9DB6C9]/60 bg-white px-2 py-1 text-[#324E66]">
                      <Microphone size={14} weight="bold" aria-hidden="true" />
                      Phone audio
                    </span>
                  </div>

                  <p className="title-2 mt-4 text-[#1B2D3D]">
                    Session 3 · Grief and bitterness
                  </p>

                  <div className="mt-4 space-y-3 rounded-lg border border-[#9DB6C9]/60 bg-white p-4">
                    <div className="flex gap-3">
                      <span className="caption-3 w-20 shrink-0 text-[#526A80]">
                        Counselee
                      </span>
                      <p className="body-6 text-[#1B2D3D]">
                        Since my mother died I stopped praying. It felt like God
                        moved on too.
                      </p>
                    </div>
                    <div className="flex gap-3">
                      <span className="caption-3 w-20 shrink-0 text-[#324E66]">
                        Counselor
                      </span>
                      <p className="body-6 text-[#1B2D3D]">
                        That weight is real. Tell me what those first weeks felt
                        like when everyone else went back to normal.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 rounded-lg border border-[#9DB6C9]/60 bg-white p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="caption-3 text-[#324E66]">
                      Optional Scripture cue
                    </span>
                    <span className="caption-5 text-[#526A80]">
                      Switch off anytime
                    </span>
                  </div>
                  <p className="body-6 mt-2 text-[#3E566B]">
                    Like Naomi in Ruth 1:19 to 21, grief can harden into
                    bitterness toward God. Listen fully before opening the text.
                  </p>
                </div>
              </article>

              {/* Right panel: Encrypted Coaching Report for Overseer */}
              <article className="flex flex-col justify-between rounded-xl border border-[#9DB6C9]/60 bg-[#F7F4F3] p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="caption-3 uppercase tracking-wider text-[#526A80]">
                      After the session
                    </span>
                    <span className="caption-4 inline-flex items-center gap-1 rounded-md border border-[#9DB6C9]/60 bg-white px-2 py-1 text-[#324E66]">
                      <LockSimple size={14} weight="bold" aria-hidden="true" />
                      Encrypted on phone
                    </span>
                  </div>

                  <p className="title-2 mt-4 text-[#1B2D3D]">
                    Post Session Coaching Report
                  </p>
                  <p className="body-6 mt-2 text-[#3E566B]">
                    Single page summary shared at baruchscribe.com/overseer only
                    when the counselor chooses.
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    {["Love", "Know", "Speak", "Do"].map((pillar) => (
                      <div
                        key={pillar}
                        className="rounded-lg border border-[#9DB6C9]/60 bg-white p-3"
                      >
                        <p className="caption-3 text-[#1B2D3D]">{pillar}</p>
                        <p className="caption-5 mt-1 text-[#526A80]">
                          {pillar === "Love" && "Listening and hope in Christ"}
                          {pillar === "Know" && "Facts and heart motives"}
                          {pillar === "Speak" && "Scripture and gentleness"}
                          {pillar === "Do" && "Homework, prayer, church"}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-[#9DB6C9]/60 bg-white p-4">
                  <div>
                    <p className="caption-3 text-[#1B2D3D]">
                      Overseer portal privacy
                    </p>
                    <p className="caption-5 mt-1 text-[#526A80]">
                      Notes, transcripts, and case reports stay private to the
                      counselor.
                    </p>
                  </div>
                  <CheckCircle
                    size={24}
                    weight="bold"
                    className="shrink-0 text-[#324E66]"
                    aria-hidden="true"
                  />
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* MANDATORY B11 TAGLINE REVEAL SECTION */}
        <section
          aria-label="Mission statement"
          className="border-y border-[#9DB6C9]/60 bg-[#FFFFFF] px-6 py-20 sm:py-24"
        >
          <TaglineReveal text="Baruch Scribe exists to help biblical counselors see the hurting clearly and never counsel alone." />
        </section>

        {/* PROBLEM TO SOLUTION */}
        <section className="bg-[#EDEAE8] px-6 py-16 sm:py-24">
          <ScrollReveal className="mx-auto max-w-5xl">
            <div className="max-w-[680px]">
              <p className="caption-3 uppercase tracking-widest text-[#526A80]">
                The gap in church counseling
              </p>
              <h2 className="heading-2 mt-3 text-[#1B2D3D]">
                Good counselors need faithful oversight
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <article className="rounded-2xl border border-[#9DB6C9]/60 bg-white p-8">
                <p className="caption-3 uppercase tracking-wider text-[#526A80]">
                  Before Baruch Scribe
                </p>
                <h3 className="heading-4 mt-3 text-[#1B2D3D]">
                  Counseling teams work in the dark
                </h3>
                <p className="body-3 mt-4 text-[#3E566B]">
                  Counselors spend evenings reconstructing notes from memory
                  after heavy conversations. Pastors and counseling directors
                  rarely see what happens inside sessions, so weak habits go
                  uncorrected and capable counselors stop growing.
                </p>
              </article>

              <article className="rounded-2xl border border-[#9DB6C9]/60 bg-white p-8">
                <p className="caption-3 uppercase tracking-wider text-[#324E66]">
                  With Baruch Scribe
                </p>
                <h3 className="heading-4 mt-3 text-[#1B2D3D]">
                  Clear records for the counselor, clear coaching for the
                  overseer
                </h3>
                <p className="body-3 mt-4 text-[#3E566B]">
                  The app listens on Android or laptop web so the counselor
                  stays focused on the hurting person. Afterward, private notes
                  go straight to the counselor&apos;s own storage while an
                  encrypted coaching report prepares the next supervision
                  meeting.
                </p>
              </article>
            </div>
          </ScrollReveal>
        </section>

        {/* BENEFITS (2x2 BALANCED GRID — ZERO ORPHANS) */}
        <section id="benefits" className="px-6 py-16 sm:py-24">
          <ScrollReveal className="mx-auto max-w-5xl">
            <div className="max-w-[680px]">
              <p className="caption-3 uppercase tracking-widest text-[#526A80]">
                Built for counselors and overseers
              </p>
              <h2 className="heading-2 mt-3 text-[#1B2D3D]">
                Practical help during the hour and after it
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {BENEFITS.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <article
                    key={benefit.title}
                    className="rounded-2xl border border-[#9DB6C9]/60 bg-white p-8"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#9DB6C9]/60 bg-[#F7F4F3] text-[#324E66]">
                      <Icon size={22} weight="bold" aria-hidden="true" />
                    </div>
                    <h3 className="heading-4 mt-6 text-[#1B2D3D]">
                      {benefit.title}
                    </h3>
                    <p className="body-3 mt-3 text-[#3E566B]">{benefit.body}</p>
                  </article>
                );
              })}
            </div>

            {/* 4-PILLAR GROWTH PATH FRAMEWORK (4 EQUAL COLUMNS) */}
            <div className="mt-12 rounded-2xl border border-[#9DB6C9]/60 bg-white p-6 sm:p-8">
              <div className="max-w-[680px]">
                <p className="caption-3 uppercase tracking-widest text-[#526A80]">
                  Growth Path skills
                </p>
                <h3 className="heading-3 mt-2 text-[#1B2D3D]">
                  Ten biblical counseling skills under four headings
                </h3>
                <p className="body-6 mt-3 text-[#3E566B]">
                  Tap any skill in the app to read the Scripture passages behind
                  it. Prayer is never penalized when not heard on the
                  microphone.
                </p>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {PILLARS.map((pillar) => (
                  <div
                    key={pillar.name}
                    className="rounded-xl border border-[#9DB6C9]/60 bg-[#F7F4F3] p-4"
                  >
                    <p className="title-3 text-[#1B2D3D]">{pillar.name}</p>
                    <ul className="mt-3 space-y-2">
                      {pillar.skills.map((skill) => (
                        <li key={skill} className="body-6 text-[#3E566B]">
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* HOW IT WORKS (3 STEPS, 3 EQUAL COLUMNS) */}
        <section
          id="how"
          className="border-y border-[#9DB6C9]/60 bg-[#FFFFFF] px-6 py-16 sm:py-24"
        >
          <ScrollReveal className="mx-auto max-w-5xl">
            <div className="max-w-[680px]">
              <p className="caption-3 uppercase tracking-widest text-[#526A80]">
                How it works
              </p>
              <h2 className="heading-2 mt-3 text-[#1B2D3D]">
                Three steps from session to supervision
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <article
                    key={step.number}
                    className="rounded-2xl border border-[#9DB6C9]/60 bg-[#F7F4F3] p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="caption-3 text-[#526A80]">
                        Step {step.number}
                      </span>
                      <Icon
                        size={20}
                        weight="bold"
                        className="text-[#324E66]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="title-1 mt-4 text-[#1B2D3D]">
                      {step.title}
                    </h3>
                    <p className="body-6 mt-3 text-[#3E566B]">{step.body}</p>
                  </article>
                );
              })}
            </div>
          </ScrollReveal>
        </section>

        {/* CONVICTION & PRIVACY PROOF (2 BALANCED CARDS, ZERO FABRICATED PROOF) */}
        <section className="px-6 py-16 sm:py-24">
          <ScrollReveal className="mx-auto max-w-5xl">
            <div className="grid gap-6 md:grid-cols-2">
              <article className="rounded-2xl border border-[#9DB6C9]/60 bg-white p-8">
                <p className="caption-3 uppercase tracking-widest text-[#526A80]">
                  Theological conviction
                </p>
                <h2 className="heading-3 mt-3 text-[#1B2D3D]">
                  Rooted in the sufficiency of Scripture
                </h2>
                <p className="body-3 mt-4 text-[#3E566B]">
                  God&apos;s Word is sufficient to address the problems of the
                  heart. Baruch Scribe speaks in biblical categories of sin,
                  suffering, idols, repentance, and grace, while honoring
                  medical care when physical health is involved.
                </p>
              </article>

              <article className="rounded-2xl border border-[#9DB6C9]/60 bg-white p-8">
                <p className="caption-3 uppercase tracking-widest text-[#526A80]">
                  Privacy and compliance
                </p>
                <h2 className="heading-3 mt-3 text-[#1B2D3D]">
                  Built for church confidentiality
                </h2>
                <p className="body-3 mt-4 text-[#3E566B]">
                  Baruch Scribe carries no ads and no analytics. Notes stay on
                  your phone or in your own Google Drive or OneDrive. AssemblyAI
                  cloud transcription runs under a signed Business Associate
                  Agreement today, and full HIPAA Business Associate Agreement
                  coverage across all services is in progress.
                </p>
              </article>
            </div>
          </ScrollReveal>
        </section>

        {/* FAQ SECTION */}
        <section
          id="faq"
          className="border-t border-[#9DB6C9]/60 bg-[#EDEAE8] px-6 py-16 sm:py-24"
        >
          <ScrollReveal className="mx-auto max-w-3xl">
            <div className="text-center">
              <p className="caption-3 uppercase tracking-widest text-[#526A80]">
                Common questions
              </p>
              <h2 className="heading-2 mt-3 text-[#1B2D3D]">
                Straight answers before you test
              </h2>
            </div>

            <div className="mt-10">
              <FaqAccordion items={FAQ_ITEMS} />
            </div>

            <p className="body-6 mt-8 text-center text-[#3E566B]">
              Have a question for your church elders or counseling director?{" "}
              <a
                href="/faq.html"
                className="body-5 motion-color text-[#1B2D3D] underline underline-offset-4 hover:text-[#324E66] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#324E66]"
              >
                Read the full FAQ
              </a>{" "}
              or{" "}
              <a
                href="/notes-and-growth-plans.html"
                className="body-5 motion-color text-[#1B2D3D] underline underline-offset-4 hover:text-[#324E66] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#324E66]"
              >
                open the Director Guide
              </a>
              .
            </p>
          </ScrollReveal>
        </section>

        {/* RISK REVERSAL + FINAL CTA (#founding) */}
        <section
          id="founding"
          className="border-t border-[#9DB6C9]/60 bg-[#F7F4F3] px-6 py-16 sm:py-24"
        >
          <ScrollReveal className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="caption-3 uppercase tracking-widest text-[#526A80]">
                Founding 12 preview beta
              </p>
              <h2 className="heading-2 mt-3 text-[#1B2D3D]">
                Test Baruch Scribe free with your counseling team
              </h2>
              <p className="body-3 mt-6 text-[#3E566B]">
                We are inviting twelve pastors, counseling directors, and
                biblical counselors to use Baruch Scribe in real sessions on
                Android phones and laptop web at baruchscribe.com/app.
              </p>

              <ul className="mt-6 space-y-3">
                {[
                  "Free preview beta with no credit card required",
                  "Stop at any time and keep every note in your own storage",
                  "Direct access to the team building the app",
                  "Overseer portal ready at baruchscribe.com/overseer",
                ].map((point) => (
                  <li key={point} className="body-5 flex items-start gap-3 text-[#1B2D3D]">
                    <CheckCircle
                      size={20}
                      weight="bold"
                      className="mt-0.5 shrink-0 text-[#324E66]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-xl border border-[#9DB6C9]/60 bg-white p-4">
                <p className="caption-3 text-[#1B2D3D]">
                  Personal review for every request
                </p>
                <p className="caption-2 mt-1 text-[#3E566B]">
                  We reply personally to each Founding 12 request and walk you
                  through setup for counselors and overseers.
                </p>
              </div>
            </div>

            <FoundingForm />
          </ScrollReveal>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#9DB6C9]/60 bg-white px-6 py-12">
        <div className="mx-auto flex max-w-5xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo.svg"
              alt="Baruch Scribe"
              className="h-8 w-8 rounded-lg"
            />
            <div>
              <p className="title-4 text-[#1B2D3D]">Baruch Scribe</p>
              <p className="caption-5 text-[#526A80]">
                Built for biblical counselors and overseers
              </p>
            </div>
          </div>

          <nav
            aria-label="Footer links"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {[
              ["Overseer sign in", "/overseer/"],
              ["FAQ", "/faq.html"],
              ["Director Guide", "/notes-and-growth-plans.html"],
              ["Privacy Policy", "/privacy.html"],
              ["Terms", "/terms.html"],
              ["Delete account", "/delete-account.html"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="caption-4 motion-color text-[#3E566B] hover:text-[#1B2D3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#324E66]"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}
