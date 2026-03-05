"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, Briefcase, Search, Home } from "lucide-react";
import { Footer } from "@/components/Footer";

// ─── Floating particle (decorative) ─────────────────────────────────────────

function Particle({
  x,
  y,
  size,
  delay,
  duration,
}: {
  x: string;
  y: string;
  size: number;
  delay: number;
  duration: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full bg-[#4640DE]/10 pointer-events-none"
      style={{ left: x, top: y, width: size, height: size }}
      animate={{ y: [0, -20, 0], opacity: [0.4, 0.8, 0.4] }}
      transition={{ repeat: Infinity, duration, delay, ease: "easeInOut" }}
    />
  );
}

// ─── Quick-link card ─────────────────────────────────────────────────────────

function QuickLink({
  href,
  icon: Icon,
  label,
  description,
}: {
  href: string;
  icon: React.ElementType;
  label: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-4 bg-white border border-[#D6DDEB] hover:border-[#4640DE]/40 rounded-2xl p-5 transition-all duration-200 hover:shadow-[0_4px_16px_rgba(70,64,222,0.1)] hover:-translate-y-0.5"
    >
      <div className="w-11 h-11 rounded-xl bg-[#F0F0FF] flex items-center justify-center shrink-0 group-hover:bg-[#4640DE] transition-colors duration-200">
        <Icon
          className="w-5 h-5 text-[#4640DE] group-hover:text-white transition-colors duration-200"
          aria-hidden="true"
        />
      </div>
      <div className="min-w-0">
        <p className="text-[14px] font-bold text-[#25324B] font-['Epilogue',sans-serif] group-hover:text-[#4640DE] transition-colors duration-200">
          {label}
        </p>
        <p className="text-[12.5px] text-[#8C96AC] font-['Epilogue',sans-serif] truncate">
          {description}
        </p>
      </div>
      <ArrowLeft
        className="w-4 h-4 text-gray-300 group-hover:text-[#4640DE] rotate-180 ml-auto shrink-0 group-hover:translate-x-1 transition-all duration-200"
        aria-hidden="true"
      />
    </Link>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#F8F8FD] flex flex-col">
      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="w-full max-w-lg">
          {/* ── Illustration area ── */}
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative flex items-center justify-center mb-10"
          >
            {/* Background glow */}
            <div
              aria-hidden="true"
              className="absolute w-64 h-64 bg-[#4640DE]/6 rounded-full blur-3xl"
            />

            {/* Floating particles */}
            <Particle x="8%" y="10%" size={14} delay={0} duration={3.5} />
            <Particle x="82%" y="15%" size={10} delay={0.8} duration={4} />
            <Particle x="15%" y="72%" size={8} delay={1.4} duration={3.8} />
            <Particle x="78%" y="68%" size={12} delay={0.4} duration={4.2} />
            <Particle x="50%" y="5%" size={7} delay={1.8} duration={3.2} />

            {/* 404 number */}
            <div className="relative z-10 text-center select-none">
              <motion.p
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  duration: 0.5,
                  delay: 0.1,
                  type: "spring",
                  bounce: 0.3,
                }}
                className="font-['Clash_Display',sans-serif] text-[120px] sm:text-[160px] font-bold leading-none text-transparent bg-clip-text"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #4640DE 0%, #7B77FF 50%, #B8B6FF 100%)",
                }}
                aria-hidden="true"
              >
                404
              </motion.p>

              {/* Icon badge over the zero */}
              <motion.div
                initial={{ scale: 0, rotate: -12 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.35, type: "spring", bounce: 0.45 }}
                className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-14 h-14 bg-white border-2 border-[#4640DE]/20 rounded-2xl shadow-lg flex items-center justify-center"
                aria-hidden="true"
              >
                <Search className="w-6 h-6 text-[#4640DE]" />
              </motion.div>
            </div>
          </motion.div>

          {/* ── Copy ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="text-center mb-10"
          >
            <h1 className="font-['Clash_Display',sans-serif] text-2xl sm:text-[28px] font-bold text-[#25324B] mb-3 leading-snug">
              Oops — page not found
            </h1>
            <p className="text-[15px] text-[#515B6F] font-['Epilogue',sans-serif] leading-[1.75] max-w-sm mx-auto">
              The page you&apos;re looking for doesn&apos;t exist or may have
              been moved. Try heading back home or searching for jobs.
            </p>
          </motion.div>

          {/* ── Quick links ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="space-y-3 mb-8"
          >
            <QuickLink
              href="/"
              icon={Home}
              label="Go to Homepage"
              description="Return to the QuickHire landing page"
            />
            <QuickLink
              href="/jobs"
              icon={Briefcase}
              label="Browse All Jobs"
              description="Explore thousands of open positions"
            />
            <QuickLink
              href="/jobs?searchTerm="
              icon={Search}
              label="Search for a Job"
              description="Find roles that match your skills"
            />
          </motion.div>

          {/* ── Back button ── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.45 }}
            className="text-center"
          >
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#515B6F] font-['Epilogue',sans-serif] hover:text-[#4640DE] transition-colors duration-200 group"
            >
              <ArrowLeft
                className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform duration-200"
                aria-hidden="true"
              />
              Go back to previous page
            </button>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
