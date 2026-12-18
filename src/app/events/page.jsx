import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EventsBrowser from "@/components/EventsBrowser";

export const metadata = {
  title: "Upcoming Events — ClubSphere",
  description: "Browse upcoming club events, workshops and meetups.",
};

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-surface dark:bg-[#12101f]">
      <Header variant="text" />
      <main className="pb-14 pt-1">
        <EventsBrowser />
      </main>
      <Footer variant="catalog" />
    </div>
  );
}