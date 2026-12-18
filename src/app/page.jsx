import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FeaturedEvents from "@/components/FeaturedEvents";
import { benefits, stats, steps } from "@/data/home";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#12101f]">
      <Header />

      <main>
        <section className="mx-auto w-full max-w-[1180px] px-4 pt-5 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#E8E2FB] via-[#F6F2FA] to-[#FDE68A] px-5 pb-10 pt-12 text-center dark:from-[#2a2350] dark:via-[#241f3d] dark:to-[#4a3b1e] sm:px-10 sm:pb-12 sm:pt-14">
            <div className="pointer-events-none absolute -left-10 -top-10 h-48 w-48 rounded-full bg-violet-300/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-16 -right-10 h-56 w-56 rounded-full bg-amber-200/40 blur-3xl" />

            <h1 className="relative text-[30px] font-extrabold tracking-tight text-ink dark:text-white sm:text-[40px]">
              Discover Your{" "}
              <span className="text-primary dark:text-[#a493ff]">Community</span>
            </h1>
            <p className="relative mx-auto mt-3 max-w-[360px] text-[13px] leading-relaxed text-muted dark:text-white/60">
              Find clubs, join events and build skills with people who share
              your passion, all in one place.
            </p>

            <div className="relative mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/clubs"
                className="flex h-10 items-center rounded-lg bg-primary px-6 text-[13px] font-semibold text-white shadow-sm transition hover:bg-primary-hover"
              >
                Explore Clubs
              </Link>
              <Link
                href="#how-it-works"
                className="flex h-10 items-center rounded-lg border border-ink/70 bg-white/60 px-6 text-[13px] font-semibold text-ink transition hover:bg-white dark:border-white/30 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
              >
                Learn More
              </Link>
            </div>

            <div className="relative mx-auto mt-10 grid max-w-[520px] grid-cols-3 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col items-center">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/70 dark:bg-white/10">
                    <span className={`h-2.5 w-2.5 rounded-full ${stat.dot}`} />
                  </span>
                  <span className="mt-2 text-lg font-extrabold text-ink dark:text-white">
                    {stat.value}
                  </span>
                  <span className="text-[11px] font-medium text-muted dark:text-white/60">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1180px] px-4 pt-5 sm:px-6 lg:px-8">
          <div className="rounded-[26px] bg-gradient-to-br from-[#FDE7EE] via-[#FBE9E4] to-[#FBD9C8] px-4 pb-8 pt-9 dark:from-[#382130] dark:via-[#311f2b] dark:to-[#4a2c20] sm:px-8">
            <div className="text-center">
              <h2 className="text-[22px] font-extrabold text-ink dark:text-white sm:text-[26px]">
                Club Event
              </h2>
              <p className="mx-auto mt-2 max-w-[340px] text-[12px] leading-relaxed text-muted dark:text-white/60">
                Discover upcoming events and workshops from our clubs and join
                the ones that interest you.
              </p>
            </div>
            <div className="mt-6">
              <FeaturedEvents />
            </div>
          </div>
        </section>

        <section
          id="how-it-works"
          className="mx-auto w-full max-w-[1180px] px-4 pt-5 sm:px-6 lg:px-8"
        >
          <div className="rounded-[26px] bg-gradient-to-br from-[#EEEAFB] via-[#F4F1FC] to-[#FBEFF4] px-5 py-10 dark:from-[#241f42] dark:via-[#221d3a] dark:to-[#33243a] sm:px-10">
            <div className="text-center">
              <h2 className="text-[22px] font-extrabold text-primary dark:text-[#a493ff] sm:text-[26px]">
                How Comptron Works
              </h2>
              <p className="mx-auto mt-2 max-w-[380px] text-[12px] leading-relaxed text-muted dark:text-white/60">
                Getting started is simple. Four easy steps to join the
                community.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.title}
                    className="flex flex-col items-center text-center"
                  >
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${step.tone}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-3 text-[14px] font-bold text-ink dark:text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 max-w-[180px] text-[10.5px] leading-relaxed text-muted dark:text-white/60">
                      {step.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1180px] px-4 py-5 sm:px-6 lg:px-8">
          <div className="rounded-[26px] bg-gradient-to-br from-[#EDEAFB] via-[#F4F2FD] to-[#F8F6FE] px-5 py-10 dark:from-[#241f42] dark:via-[#221d3a] dark:to-[#2b1f3d] sm:px-10">
            <div className="text-center">
              <h2 className="text-[22px] font-extrabold text-ink dark:text-white sm:text-[26px]">
                Why Join Comptron?
              </h2>
              <p className="mx-auto mt-2 max-w-[360px] text-[12px] leading-relaxed text-muted dark:text-white/60">
                Everything you need to grow, connect and have fun.
              </p>
            </div>

            <div className="mx-auto mt-7 grid max-w-[820px] gap-4 sm:grid-cols-2">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={benefit.title}
                    className="flex items-center gap-3 rounded-xl bg-white/90 px-4 py-3.5 shadow-[0_8px_24px_-20px_rgba(29,28,47,0.5)] dark:bg-white/[0.06]"
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${benefit.tone}`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <h3 className="text-[13px] font-bold text-ink dark:text-white">
                        {benefit.title}
                      </h3>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-muted dark:text-white/60">
                        {benefit.body}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}