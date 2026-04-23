"use client";

import Link from "next/link";
import { Facebook, Linkedin, Twitter, Instagram, Youtube } from "lucide-react";
import { useModal } from "@/context/ModalContext";

export function Footer() {
  const modal = useModal();

  // safer function (prevents crash if context missing)
  const handleClick = () => {
    if (modal?.openModal) {
      modal.openModal();
    } else {
      console.warn("Modal not available");
    }
  };

  return (
    <footer className="bg-white">

      {/* CTA Banner */}
      <div className="bg-blue-600 mx-4 md:mx-8 lg:mx-auto lg:max-w-5xl my-6 rounded-2xl overflow-hidden">
        <div className="relative px-6 py-8 md:px-12 md:py-10 flex flex-col md:flex-row items-center justify-between gap-6">

          <div className="absolute right-0 top-0 w-48 h-48 rounded-full border-[40px] border-blue-500/30 translate-x-16 -translate-y-16 pointer-events-none" />
          <div className="absolute right-20 bottom-0 w-32 h-32 rounded-full border-[30px] border-blue-500/20 translate-y-12 pointer-events-none" />

          <div className="flex items-center gap-4 z-10">
            <div className="bg-white/20 rounded-xl p-3 flex-shrink-0">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M3 18v-6a9 9 0 0118 0v6M3 18a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H5a2 2 0 00-2 2v3zm16 0a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h1a2 2 0 012 2v3z" />
              </svg>
            </div>

            <div>
              <h3 className="text-white font-bold text-lg md:text-xl">
                Want to Learn More About Our Training Solutions?
              </h3>
              <p className="text-blue-200 text-sm mt-1">
                Get Expert Guidance for Your Team&apos;s Success!
              </p>
            </div>
          </div>

          <button
            onClick={handleClick}
            className="z-10 border border-white text-white font-semibold text-sm px-6 py-2.5 rounded-lg hover:bg-white hover:text-blue-600 transition"
          >
            Contact Us →
          </button>
        </div>
      </div>

      {/* Footer Body */}
      <div className="max-w-5xl mx-auto px-4 py-10">

        {/* Top Row */}
        <div className="flex flex-col md:flex-row justify-between gap-6 border-b pb-6">

          {/* Logo + Social */}
          <div>
            <Link href="/" className="inline-block">
              <span className="text-blue-600 font-bold text-xl">accredian</span>
              <br />
              <span className="text-gray-400 text-xs">credentials that matter</span>
            </Link>

            <div className="flex gap-4 mt-4">
              {[Facebook, Linkedin, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="text-gray-700 hover:text-blue-600">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Enquire Button */}
          <div className="flex flex-col md:items-end">
            <button
              onClick={handleClick}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg text-sm font-semibold"
            >
              Enquire Now
            </button>
            <span className="text-gray-500 text-xs mt-1">
              Speak with our Advisor
            </span>
          </div>
        </div>

        {/* Links + Contact */}
        <div className="grid md:grid-cols-2 gap-8 py-8 border-b">

          <div>
            <h4 className="font-semibold mb-3">Accredian</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="#">About</Link></li>
              <li><Link href="#">Blog</Link></li>
              <li><Link href="#">Why Accredian</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Contact Us</h4>
            <p className="text-sm text-gray-600">
              Email: <a href="mailto:enterprise@accredian.com" className="text-blue-600">enterprise@accredian.com</a>
            </p>
            <p className="text-sm text-gray-600 mt-2">
              4th Floor, Udyog Vihar, Gurugram, Haryana
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-xs text-gray-500 mt-4">
          © 2026 Accredian. All Rights Reserved
        </div>
      </div>
    </footer>
  );
}