import {
  FlaskConical,
  Gamepad2,
  HeartPulse,
  MessagesSquare,
  Palette,
  Puzzle,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { clubs } from "@/data/clubs";

const icons = {
  science: FlaskConical,
  art: Palette,
  game: Gamepad2,
  wellness: HeartPulse,
  debate: MessagesSquare,
  puzzle: Puzzle,
};

export const metadata = {
  title: "Clubs — ClubSphere",
  description: "Browse student clubs and find the community that fits you.",
};

export default function ClubsPage() {
  return (
    <div className="min-h-screen bg-surface dark:bg-[#12101f]">
      <Header />
      <main className="mx-auto w-full max-w-[1180px] px-4 pb-16 pt-5 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-navy px-5 py-7 sm:px-7">
          <h1 className="text-[24px] font-extrabold text-white sm:text-[28px]">
            Discover Clubs
          </h1>
          <p className="mt-1.5 max-w-[420px] text-[11px] leading-relaxed text-white/60 dark:text-white/70">
            Find the communities that match your interests and become a member
            with a single click.
          </p>
        </div>

        <h2 className="mt-6 text-[15px] font-bold text-ink dark:text-white">
          All Clubs ({clubs.length})
        </h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {clubs.map((club) => {
            const Icon = icons[club.icon];
            return (
              <article
                key={club.name}
                className="flex h-full flex-col rounded-2xl bg-white p-5 shadow-card ring-1 ring-black/[0.03] dark:bg-[#1b1830] dark:ring-white/10"
              >
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${club.tone}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <p className="mt-3 text-[10px] font-semibold uppercase tracking-wide text-muted dark:text-white/50">
                  {club.category}
                </p>
                <h3 className="mt-1 text-[15px] font-bold text-ink dark:text-white">
                  {club.name}
                </h3>
                <p className="mt-1.5 flex-1 text-[11px] leading-relaxed text-muted dark:text-white/60">
                  {club.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-[10px] font-medium text-muted dark:text-white/50">
                    {club.members} members
                  </span>
                  <button
                    type="button"
                    className="h-8 rounded-lg bg-primary px-4 text-[11px] font-semibold text-white transition hover:bg-primary-hover"
                  >
                    Join club
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </main>
      <Footer />
    </div>
  );
}