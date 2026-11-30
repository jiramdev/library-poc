'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { QRCodeSVG } from 'qrcode.react';
import { ArrowLeft } from 'lucide-react';
import { Suspense } from 'react';

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const name = searchParams.get('name') || 'Deelnemer';
  const ticket = searchParams.get('ticket') || 'GAME01';

  return (
    <div className="min-h-screen bg-[#1F1F1F] flex justify-center">
      <div className="w-full max-w-[430px] bg-[#F2F1EE] text-[#1A1A1A] min-h-screen shadow-2xl relative pb-28">
        {/* Bovenste gedeelte */}
        <div className="px-6 pt-5 pb-6 space-y-6">
          {/* Topbalk */}
          <div className="flex items-center justify-between">
            <Link
              href="/activities"
              aria-label="Terug naar activiteit"
              className="w-10 h-10 rounded-full bg-white text-[#1A1A1A] flex items-center justify-center shadow-sm hover:bg-neutral-100 transition"
            >
              <ArrowLeft className="w-[18px] h-[18px]" strokeWidth={2.2} />
            </Link>

            <span className="bg-[#EB5514] text-[#1A1A1A] text-xs font-bold tracking-wider uppercase px-5 py-2.5 rounded-full">
              BEVESTIGD
            </span>
          </div>

          {/* Titel en subtitel */}
          <div className="pt-1">
            <h1 className="text-[32px] font-extrabold leading-[1.12] tracking-tight text-[#1A1A1A]">
              Je staat op de lijst, {name}
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-[#575653]">
              Laat dit toegangsbewijs zien bij binnenkomst in het Game Lab.
            </p>
          </div>

          {/* Strakke Toegangsbewijs QR-kaart */}
          <div className="bg-white rounded-3xl p-7 shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col items-center text-center">
            <div className="flex items-center justify-between w-full mb-5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6E6D6A]">
                TOEGANGSBEWIJS
              </span>
              <span className="font-mono text-xs font-bold bg-[#F2F1EE] text-[#1A1A1A] px-2.5 py-1 rounded-full">
                #{ticket}
              </span>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-[#EAE8E3]">
              <QRCodeSVG
                value={`INDIE-GAME:${ticket}`}
                size={180}
                level="M"
                bgColor="#FFFFFF"
                fgColor="#1A1A1A"
              />
            </div>

            <p className="text-sm font-bold text-[#1A1A1A] mt-5">
              Bouw je eerste indie game
            </p>
            <p className="text-xs text-[#6E6D6A] mt-0.5">
              {name}
            </p>
          </div>

          {/* Reminder callout-box */}
          <div className="bg-[#F9D8C7] rounded-2xl px-5 py-4">
            <p className="font-bold text-[15px] text-[#1A1A1A]">
              Vergeet je laptop niet.
            </p>
            <p className="text-[14px] text-[#3D3A38] mt-1">
              Neem je laptop en oplader mee. Wij zorgen voor de rest.
            </p>
          </div>
        </div>

        {/* Vaste onderste actiebalk */}
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-50 bg-[#1F1F1F] px-5 py-4 shadow-[0_-4px_20px_rgba(0,0,0,0.18)]">
          <Link
            href="/activities"
            className="w-full bg-[#EB5514] hover:bg-[#d94b0e] text-[#1A1A1A] font-bold text-[16px] py-3.5 px-5 rounded-2xl flex items-center justify-center gap-2 transition"
          >
            <ArrowLeft className="w-[18px] h-[18px]" strokeWidth={2.2} />
            <span>Terug naar activiteit</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#1F1F1F] flex items-center justify-center text-white">Laden...</div>}>
      <ConfirmationContent />
    </Suspense>
  );
}
