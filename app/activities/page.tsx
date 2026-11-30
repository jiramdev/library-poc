'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ActivitiesPage() {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'Bouw je eerste indie game',
          text: 'Maak van jouw idee een speelbare game.',
          url: window.location.href,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#1F1F1F] flex justify-center">
      <div className="w-full max-w-[430px] bg-[#F2F1EE] text-[#1A1A1A] flex flex-col justify-between min-h-screen shadow-2xl">
        <div>
          {/* Hero Header Image */}
          <div className="relative h-64 w-full bg-[#2C2C2C] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80"
              alt="Workshop deelnemers achter laptop"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/10" />

            {/* Top Controls */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
              <Link
                href="/activities"
                aria-label="Terug"
                className="w-10 h-10 rounded-full bg-white text-[#1A1A1A] flex items-center justify-center shadow-sm hover:bg-neutral-100 transition"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 12H5" />
                  <path d="m12 19-7-7 7-7" />
                </svg>
              </Link>

              <span className="bg-[#EB5514] text-[#1A1A1A] text-xs font-bold tracking-wider uppercase px-5 py-2.5 rounded-full">
                WORKSHOP
              </span>
            </div>
          </div>

          {/* Main Content */}
          <div className="px-6 pt-7 pb-8 space-y-6">
            <div>
              <h1 className="text-[32px] font-extrabold leading-[1.12] tracking-tight text-[#1A1A1A]">
                Bouw je eerste indie game
              </h1>
              <p className="mt-3 text-[15px] leading-relaxed text-[#575653]">
                Maak van jouw idee een speelbare game. Je leert door te proberen, samen met anderen.
              </p>
            </div>

            {/* Info Card */}
            <div className="bg-white rounded-2xl px-5 py-4 grid grid-cols-3 gap-2 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6E6D6A]">
                  WOENSDAG
                </p>
                <p className="text-[18px] font-bold text-[#1A1A1A] mt-0.5">18:00</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6E6D6A]">
                  LOCATIE
                </p>
                <p className="text-[18px] font-bold text-[#1A1A1A] mt-0.5">Game Lab</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6E6D6A]">
                  PRIJS
                </p>
                <p className="text-[18px] font-bold text-[#1A1A1A] mt-0.5">Gratis</p>
              </div>
            </div>

            {/* Steps Section */}
            <div className="pt-1">
              <h2 className="text-[21px] font-extrabold text-[#1A1A1A] mb-4">
                Zo werkt de workshop
              </h2>
              <ol className="space-y-3.5">
                {[
                  'Bedenk een eigen gamewereld.',
                  'Bouw een eerste speelbaar level.',
                  'Test elkaars games en wissel tips uit.',
                ].map((step, idx) => (
                  <li key={idx} className="flex items-center gap-3.5">
                    <span className="w-6 h-6 rounded-full bg-[#EB5514] text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span className="text-[15px] text-[#333230]">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Callout Box */}
            <div className="bg-[#F9D8C7] rounded-2xl px-5 py-4">
              <p className="font-bold text-[15px] text-[#1A1A1A]">
                Geen ervaring nodig.
              </p>
              <p className="text-[14px] text-[#3D3A38] mt-1">
                Neem je laptop mee. Wij helpen je op weg.
              </p>
            </div>
          </div>
        </div>

        {/* Sticky Bottom Action Bar */}
        <div className="bg-[#1F1F1F] px-5 py-4 flex items-center gap-3">
          <Link
            href="/activities/indie-game"
            className="flex-1 bg-[#EB5514] hover:bg-[#d94b0e] text-[#1A1A1A] font-bold text-[16px] py-3.5 px-5 rounded-2xl flex items-center justify-center gap-2 transition"
          >
            <span>Meld je aan</span>
            <span aria-hidden="true" className="text-sm">↗</span>
          </Link>

          <button
            type="button"
            onClick={handleShare}
            className="bg-white hover:bg-neutral-100 text-[#1A1A1A] font-bold tex[15px] py-3.5 px-5 rounded-2xl flex items-center justify-center gap-2 transition shrink-0"
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
              <polyline points="16 6 12 2 8 6" />
              <line x1="12" y1="2" x2="12" y2="15" />
            </svg>
            <span>{copied ? 'Gekopieerd' : 'Delen'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
