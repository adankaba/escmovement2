"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import {
  Play,
  Coins,
  Wallet,
  Users,
  ChevronRight,
  Star,
  Zap,
  Trophy,
  Shield,
  TrendingUp,
  Clock,
  CheckCircle,
  ArrowUpRight,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

function DashboardMockup() {
  return (
    <div className="bg-white rounded-3xl shadow-2xl border border-[#E5E7EB] overflow-hidden w-full max-w-sm">
      {/* Top bar */}
      <div className="bg-[#191C1F] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-[#0666EB]" />
          <span className="text-white text-sm font-bold">ESC Movement</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-[#0666EB] flex items-center justify-center">
          <span className="text-white text-xs font-bold">A</span>
        </div>
      </div>
      {/* Balance card */}
      <div className="bg-[#0666EB] mx-4 mt-4 rounded-2xl p-5">
        <p className="text-blue-200 text-xs font-medium mb-1">Total balance</p>
        <p className="text-white text-3xl font-extrabold">$38.40</p>
        <p className="text-blue-200 text-xs mt-1">3,840 points earned</p>
        <div className="mt-4 flex items-center gap-2">
          <div className="bg-white/20 rounded-lg px-3 py-1.5 flex items-center gap-1.5">
            <ArrowUpRight className="w-3 h-3 text-white" />
            <span className="text-white text-xs font-semibold">Cash out</span>
          </div>
        </div>
      </div>
      {/* Activity feed */}
      <div className="px-4 py-4 space-y-3">
        <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider">Today's earnings</p>
        {[
          { label: "Video ad watched", pts: "+12 pts", time: "2m ago" },
          { label: "Bonus content", pts: "+28 pts", time: "14m ago" },
          { label: "Referral — Alex", pts: "+8 pts", time: "1h ago" },
          { label: "Video ad watched", pts: "+12 pts", time: "2h ago" },
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between py-2 border-b border-[#F3F4F6] last:border-0">
            <div>
              <p className="text-sm font-medium text-[#191C1F]">{item.label}</p>
              <p className="text-xs text-[#6B7280]">{item.time}</p>
            </div>
            <span className="text-sm font-bold text-[#00B150]">{item.pts}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function LandingPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const mockupScale = useTransform(scrollYProgress, [0, 0.5], [0.88, 1.04]);
  const mockupOpacity = useTransform(scrollYProgress, [0, 0.1], [0.7, 1]);
  const textY = useTransform(scrollYProgress, [0, 0.5], [0, -40]);

  return (
    <div className="min-h-screen bg-white text-[#191C1F] font-sans">

      {/* ── Navbar ── */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#E5E7EB]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#0666EB] rounded-lg flex items-center justify-center">
              <Clock className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-[#191C1F] text-lg tracking-tight">
              ESC Movement
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-[#6B7280] hover:text-[#191C1F] transition-colors px-4 py-2"
            >
              Log in
            </Link>
            <Link
              href="/sign-up"
              className="text-sm font-semibold bg-[#191C1F] text-white px-5 py-2.5 rounded-lg hover:bg-[#2d3139] transition-colors"
            >
              Get started
            </Link>
          </div>
        </div>
      </header>

      {/* ── Hero ── */}
      <section ref={heroRef} className="min-h-screen pt-24 pb-16 px-6 flex items-center overflow-hidden">
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — copy */}
          <motion.div style={{ y: textY }}>
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
            >
              <motion.div variants={fadeUp} className="mb-6">
                <span className="inline-flex items-center gap-2 bg-[#EFF6FF] text-[#0666EB] text-sm font-semibold px-4 py-2 rounded-full">
                  <Zap className="w-3.5 h-3.5" />
                  Watch ads. Earn real USDT.
                </span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="text-5xl sm:text-6xl font-extrabold tracking-tight leading-[1.08] mb-6 text-[#191C1F]"
              >
                Turn Every Second
                <br />
                Into Real Earnings
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="text-xl text-[#6B7280] leading-relaxed mb-10 max-w-md"
              >
                Watch short ads, collect USDT points, and cash out to your
                Binance wallet. ESC Movement rewards your time — every second
                of it.
              </motion.p>

              <motion.div variants={fadeUp} className="flex items-center gap-4 flex-wrap">
                <Link
                  href="/sign-up"
                  className="inline-flex items-center gap-2 bg-[#0666EB] text-white font-semibold px-7 py-3.5 rounded-lg hover:bg-[#0552c8] transition-colors text-base"
                >
                  Start earning free
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 text-[#191C1F] font-semibold px-7 py-3.5 rounded-lg border border-[#E5E7EB] hover:border-[#191C1F] transition-colors text-base"
                >
                  How it works
                </a>
              </motion.div>

              {/* Mini stats */}
              <motion.div variants={fadeUp} className="mt-12 flex items-center gap-8">
                {[
                  { value: "12,400+", label: "Active earners" },
                  { value: "$84K+", label: "USDT paid out" },
                  { value: "50 ads/day", label: "Per account max" },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="text-xl font-extrabold text-[#191C1F]">{s.value}</p>
                    <p className="text-xs text-[#6B7280] mt-0.5">{s.label}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right — scroll-zoom mockup */}
          <motion.div
            style={{ scale: mockupScale, opacity: mockupOpacity }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" }}
            className="flex justify-center lg:justify-end"
          >
            <DashboardMockup />
          </motion.div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section id="how-it-works" className="py-24 px-6 bg-[#F9FAFB]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <motion.p variants={fadeUp} className="text-sm font-semibold text-[#0666EB] uppercase tracking-wider mb-3">
              Simple by design
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl font-extrabold tracking-tight text-[#191C1F]">
              Three steps to your first payout
            </motion.h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: <Play className="w-6 h-6" />,
                step: "01",
                title: "Watch ads",
                desc: "Browse a feed of short video ads. Every second you watch counts toward your earnings.",
              },
              {
                icon: <Coins className="w-6 h-6" />,
                step: "02",
                title: "Earn points",
                desc: "Points are added to your account automatically. 1,000 points = $10 USDT, always.",
              },
              {
                icon: <Wallet className="w-6 h-6" />,
                step: "03",
                title: "Cash out",
                desc: "Once you hit $5 USDT, request a withdrawal. We send it straight to your Binance wallet.",
              },
            ].map((item) => (
              <motion.div
                key={item.step}
                variants={fadeUp}
                className="bg-white rounded-2xl p-8 border border-[#E5E7EB] hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 bg-[#EFF6FF] rounded-xl flex items-center justify-center text-[#0666EB]">
                    {item.icon}
                  </div>
                  <span className="text-4xl font-black text-[#E5E7EB]">{item.step}</span>
                </div>
                <h3 className="text-xl font-bold text-[#191C1F] mb-3">{item.title}</h3>
                <p className="text-[#6B7280] leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Referral ── */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-sm font-semibold text-[#0666EB] uppercase tracking-wider mb-3">
                Passive income
              </p>
              <h2 className="text-4xl font-extrabold tracking-tight text-[#191C1F] mb-6">
                Invite friends.
                <br />
                Earn while they watch.
              </h2>
              <p className="text-lg text-[#6B7280] leading-relaxed mb-8">
                When someone joins using your invite link and watches ads, you
                automatically earn 20% of their points — with zero extra effort
                on your part.
              </p>
              <ul className="space-y-4">
                {[
                  "Your invite link is ready the moment you sign up",
                  "You earn 20% of every point your invites collect",
                  "No limits — invite as many people as you want",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#00B150] flex-shrink-0 mt-0.5" />
                    <span className="text-[#191C1F] font-medium">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-[#F9FAFB] rounded-2xl p-8 border border-[#E5E7EB]"
            >
              <div className="flex items-center gap-3 mb-8">
                <Users className="w-5 h-5 text-[#0666EB]" />
                <span className="font-semibold text-[#191C1F]">Your referral earnings</span>
              </div>
              <div className="space-y-4">
                {[
                  { name: "Alex joined your team", points: "+240 pts", time: "2 min ago" },
                  { name: "Sarah watched 12 ads", points: "+180 pts", time: "1 hr ago" },
                  { name: "Mike completed a survey", points: "+320 pts", time: "3 hrs ago" },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between bg-white rounded-xl px-5 py-4 border border-[#E5E7EB]"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#191C1F]">{item.name}</p>
                      <p className="text-xs text-[#6B7280] mt-0.5">{item.time}</p>
                    </div>
                    <span className="text-sm font-bold text-[#00B150]">{item.points}</span>
                  </div>
                ))}
                <div className="mt-6 pt-6 border-t border-[#E5E7EB] flex items-center justify-between">
                  <span className="text-sm text-[#6B7280]">Passive earnings this month</span>
                  <span className="text-lg font-extrabold text-[#191C1F]">$14.20 USDT</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Tiers ── */}
      <section className="py-24 px-6 bg-[#F9FAFB]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <motion.p variants={fadeUp} className="text-sm font-semibold text-[#0666EB] uppercase tracking-wider mb-3">
              Level up as you grow
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl font-extrabold tracking-tight text-[#191C1F]">
              The more you invite, the more you unlock
            </motion.h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
          >
            {[
              {
                tier: "Starter",
                range: "0–4 members",
                perks: ["Basic video ads"],
                bg: "bg-white",
                dark: false,
              },
              {
                tier: "Builder",
                range: "5–19 members",
                perks: ["Video ads", "Bonus content"],
                bg: "bg-[#EFF6FF]",
                dark: false,
              },
              {
                tier: "Leader",
                range: "20–49 members",
                perks: ["Video ads", "Bonus content", "Surveys"],
                bg: "bg-[#ECFDF5]",
                dark: false,
              },
              {
                tier: "Elite",
                range: "50–99 members",
                perks: ["All above", "Premium offers"],
                bg: "bg-[#FFFBEB]",
                dark: false,
              },
              {
                tier: "Legend",
                range: "100+ members",
                perks: ["All above", "Highest offers", "Special badge", "Leaderboard highlight"],
                bg: "bg-[#191C1F]",
                dark: true,
              },
            ].map((tier) => (
              <motion.div
                key={tier.tier}
                variants={fadeUp}
                className={`${tier.bg} rounded-2xl p-6 border ${tier.dark ? "border-transparent" : "border-[#E5E7EB]"}`}
              >
                <h3 className={`text-base font-bold mb-1 ${tier.dark ? "text-white" : "text-[#191C1F]"}`}>
                  {tier.tier}
                </h3>
                <p className={`text-xs mb-5 ${tier.dark ? "text-gray-400" : "text-[#6B7280]"}`}>
                  {tier.range}
                </p>
                <ul className="space-y-2">
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2">
                      <CheckCircle className={`w-3.5 h-3.5 flex-shrink-0 ${tier.dark ? "text-[#0666EB]" : "text-[#00B150]"}`} />
                      <span className={`text-xs font-medium ${tier.dark ? "text-gray-300" : "text-[#191C1F]"}`}>
                        {perk}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Trust / Security ── */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeUp} className="text-4xl font-extrabold tracking-tight text-[#191C1F]">
              Built to be trusted
            </motion.h2>
          </motion.div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-8"
          >
            {[
              {
                icon: <Shield className="w-6 h-6 text-[#0666EB]" />,
                title: "Verified ad completions",
                desc: "Points are only added after an ad is fully verified server-side. No shortcuts, no cheating.",
              },
              {
                icon: <TrendingUp className="w-6 h-6 text-[#0666EB]" />,
                title: "Real USDT payouts",
                desc: "Withdrawals go directly to your Binance wallet in real USDT — not credits, not vouchers.",
              },
              {
                icon: <Star className="w-6 h-6 text-[#0666EB]" />,
                title: "Fair for everyone",
                desc: "Every account has the same daily ad limit. No bots, no farms — just real people earning.",
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="text-center"
              >
                <div className="w-14 h-14 bg-[#EFF6FF] rounded-2xl flex items-center justify-center mx-auto mb-5">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-[#191C1F] mb-2">{item.title}</h3>
                <p className="text-[#6B7280] leading-relaxed text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-[#191C1F] rounded-3xl px-12 py-16 text-center"
          >
            <div className="inline-flex items-center gap-2 bg-white/10 text-white text-sm font-semibold px-4 py-2 rounded-full mb-6">
              <Trophy className="w-3.5 h-3.5" />
              Join 12,400+ earners today
            </div>
            <h2 className="text-4xl font-extrabold text-white tracking-tight mb-4">
              Your time is already ticking.
              <br />
              Make it count.
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-md mx-auto">
              Sign up free, start watching in minutes, and earn your first USDT
              today.
            </p>
            <Link
              href="/sign-up"
              className="inline-flex items-center gap-2 bg-[#0666EB] text-white font-semibold px-8 py-4 rounded-xl hover:bg-[#0552c8] transition-colors text-base"
            >
              Create your free account
              <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-[#E5E7EB] py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#0666EB] rounded-lg flex items-center justify-center">
              <Clock className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-[#191C1F]">ESC Movement</span>
          </div>
          <p className="text-sm text-[#6B7280]">
            © {new Date().getFullYear()} ESC Movement. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-[#6B7280] hover:text-[#191C1F] transition-colors">
              Privacy
            </Link>
            <Link href="#" className="text-sm text-[#6B7280] hover:text-[#191C1F] transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
