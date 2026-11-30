'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { QRCodeSVG } from 'qrcode.react';
import { Suspense } from 'react';

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const name = searchParams.get('name') || 'Deelnemer';
  const ticket = searchParams.get('ticket') || 'GAME01';

  return (
    <div className="min-h-screen bg-[#1F1F1F] flex justify-center">
      <div className="w-full max-w-[430px] bg-[#F2F1EE] text-[#1A1A1A] min-h-screen px-6 py-10 flex flex-col justify-between text-center">
        <div className="space-y-6">
          <div className="inline-block bg-[#EB5514] text-[#1A1A1A] text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full">
            AANMELDING BEVESTIGD
          </div>

          <div>
            <h1 className="text-[28px] font-extrabold leading-tight">
              Je staat op de lijst, {name}!
            </h1>
            <p className="text-sm text-[#575653] mt-2">
              Tot woensdag om 18:00 in het <strong>Game Lab</strong>.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#6E6D6A]">
              JOUW TOEGANGSBEWIJS
            </p>
            <div className="flex justify-center">
              <QRCodeSVG value={`INDIE-GAME:${ticket}`} size={170} />
            </div>
            <p className="font-mono text-sm font-bold text-[#1A1A1A]">
              Ticket #{ticket}
            </p>
          </div>

          <div className="bg-[#F9D8C7] rounded-2xl px-5 py-4 text-left">
            <p className="font-bold text-sm text-[#1A1A1A]">Checklist</p>
            <p className="text-xs text-[#3D3A38] mt-1">
              Neem je laptop en oplader mee. Wij zorgen voor de rest!
            </p>
          </div>
        </div>

        <Link
          href="/activities"
          className="w-full bg-[#1F1F1F] text-white font-bold text-[15px] py-3.5 rounded-2xl block hover:bg-black transition"
        >
          Terug naar activiteit
        </Link>
      </div>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={<div className="p-6 text-center text-white">Laden...</div>}>
      <ConfirmationContent />
    </Suspense>
  );
}
