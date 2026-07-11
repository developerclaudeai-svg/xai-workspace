"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const links = ["Platform", "Solutions", "About"];

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 flex items-center justify-between rounded-full border border-white/10 bg-slate-950/35 px-4 py-3 backdrop-blur-xl"
    >
      <Link href="/" className="flex items-center gap-3 text-sm font-medium tracking-[0.22em] text-slate-100 uppercase">
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-[0.8rem] text-cyan-300">
          X
        </span>
        XAI
      </Link>

      <div className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
        {links.map((item) => (
          <Link key={item} href="#" className="transition hover:text-white">
            {item}
          </Link>
        ))}
      </div>

      <Link
        href="#"
        className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-cyan-400/40 hover:bg-cyan-400/10"
      >
        Request access
      </Link>
    </motion.nav>
  );
}
