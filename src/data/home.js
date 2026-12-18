import {
  Award,
  Bird,
  CalendarCheck,
  Code2,
  Heart,
  Search,
  ShieldCheck,
  Sprout,
  Star,
  UserPlus,
  Users,
} from "lucide-react";

export const stats = [
  { value: "100+", label: "Members", dot: "bg-fuchsia-500", ring: "bg-fuchsia-300/40" },
  { value: "10+", label: "Clubs", dot: "bg-blue-500", ring: "bg-blue-300/40" },
  { value: "20+", label: "Events", dot: "bg-rose-500", ring: "bg-rose-300/40" },
];

export const featuredEvents = [
  {
    id: "community-garden-day",
    title: "Community Garden Day",
    when: "Fri, 14 Mar · 10:00 AM",
    dateLabel: "Fri, 14 Mar 2025",
    time: "10:00 AM",
    venue: "Campus Garden",
    price: "Free",
    club: "Community Club",
    description:
      "Roll up your sleeves and join fellow students for a morning of planting, weeding and growing together in the campus garden.",
    icon: Sprout,
    gradient: "from-emerald-400 via-emerald-500 to-teal-600",
  },
  {
    id: "wildlife-photography-walk",
    title: "Wildlife Photography Walk",
    when: "Sat, 15 Mar · 7:30 AM",
    dateLabel: "Sat, 15 Mar 2025",
    time: "7:30 AM",
    venue: "Riverside Trail",
    price: "100 BDT",
    club: "Photography Club",
    description:
      "Bring your camera and capture birds, wildlife and the morning light on a guided walk along the riverside trail.",
    icon: Bird,
    gradient: "from-sky-600 via-cyan-700 to-teal-800",
  },
  {
    id: "cpp-workshop",
    title: "C++ Workshop",
    when: "Sun, 16 Mar · 3:00 PM",
    dateLabel: "Sun, 16 Mar 2025",
    time: "3:00 PM",
    venue: "Computer Lab 2",
    price: "Free",
    club: "Programming Club",
    description:
      "A hands-on workshop covering modern C++ fundamentals, data structures and competitive programming tips.",
    mark: "C++",
    icon: Code2,
    gradient: "from-sky-700 via-blue-800 to-indigo-900",
  },
];

export const steps = [
  {
    title: "Explore",
    body: "Browse clubs that match your interests",
    icon: Search,
    tone: "bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-300",
  },
  {
    title: "Join",
    body: "Become a member with a single click",
    icon: UserPlus,
    tone: "bg-violet-100 text-violet-600 dark:bg-violet-500/20 dark:text-violet-300",
  },
  {
    title: "Participate",
    body: "Attend events and workshops",
    icon: CalendarCheck,
    tone: "bg-rose-100 text-rose-500 dark:bg-rose-500/20 dark:text-rose-300",
  },
  {
    title: "Achieve",
    body: "Grow your skills and earn recognition",
    icon: Award,
    tone: "bg-amber-100 text-amber-500 dark:bg-amber-500/20 dark:text-amber-300",
  },
];

export const benefits = [
  {
    title: "Skill Growth",
    body: "Learn new skills through hands-on workshops",
    icon: Star,
    tone: "bg-violet-100 text-violet-600 dark:bg-violet-500/20 dark:text-violet-300",
  },
  {
    title: "Community",
    body: "Meet people who share your interests",
    icon: Users,
    tone: "bg-fuchsia-100 text-fuchsia-600 dark:bg-fuchsia-500/20 dark:text-fuchsia-300",
  },
  {
    title: "Verified Clubs",
    body: "Every club is managed by trusted members",
    icon: ShieldCheck,
    tone: "bg-sky-100 text-sky-600 dark:bg-sky-500/20 dark:text-sky-300",
  },
  {
    title: "Fun Events",
    body: "Enjoy concerts, seminars and meetups",
    icon: Heart,
    tone: "bg-rose-100 text-rose-500 dark:bg-rose-500/20 dark:text-rose-300",
  },
];