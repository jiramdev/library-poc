'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { QRCodeSVG } from 'qrcode.react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Suspense } from 'react';

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const name = searchParams.get('name') || 'Deelnemer';
  const ticket = searchParams.get('ticket') || 'GAME01';

  return (
    <div className="min-h-screen bg-[#1F1F1F] flex justify-center">
      <div className="w-full max-w-[430px] bg-[#F2F1EE] text-[#1A1A1A] min-h-screen shadow-2xl relative pb-28">
        {/* Bovenste gedeelte (linksboven uitgelijnd, zelfde opbouw als rest) */}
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
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EB5514] mb-2">
              <CheckCircle2 className="w-4 h-4" strokeWidth={2.4} />
              <span>Aanmelding geslaagd</span>
            </div>
            <h1 className="text-[32px] font-extrabold leading-[1.12] tracking-tight text-[#1A1A1A]">
              Je staat op de lijst, {name}
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-[#575653]">
              Laat dit toegangsbewijs zien bij binnenkomst in het Game Lab.
            </p>
          </div>

          {/* Infokaart (zelfde als op activiteitenpagina) */}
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
                TICKET
              </p>
              <p className="text-[18px] font-bold text-[#1A1A1A] mt-0.5">#{ticket}</p>
            </div>
          </div>

          {/* Toegangsbewijs QR-kaart */}
          <div className="bg-white rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col items-center text-center space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6E6D6A]">
              JOUW TOEGANGSBEWIJS
            </p>
            <div className="p-3 bg-[#F2F1EE] rounded-2xl">
              <QRCodeSVG
                value={`INDIE-GAME:${ticket}`}
                size={165}
                bgColor="#F2F1EE"
                fgColor="#1A1A1A"
              />
            </div>
            <p className="text-xs font-medium text-[#575653]">
              Bouw je eerste indie game • {name}
            </p>
          </div>

          {/* Callout-box (identiek aan rest van de app) */}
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
