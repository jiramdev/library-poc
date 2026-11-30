import Link from 'next/link';
import { redirect } from 'next/navigation';
import { X, ArrowUpRight } from 'lucide-react';

export default function SignupPage() {
  async function registerUser(formData: FormData) {
    'use server';
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;

    console.log(`Aanmelding ontvangen: ${name} (${email}) voor Bouw je eerste indie game`);

    const ticketId = Math.random().toString(36).substring(2, 8).toUpperCase();
    redirect(
      `/activities/indie-game/confirmation?name=${encodeURIComponent(name)}&ticket=${ticketId}`
    );
  }

  return (
    <div className="min-h-[100dvh] bg-[#1F1F1F] flex justify-center">
      <div className="w-full max-w-[430px] bg-[#F2F1EE] text-[#1A1A1A] min-h-[100dvh] flex flex-col justify-between shadow-2xl relative">
        {/* Bovenste gedeelte */}
        <div className="px-6 pt-5 pb-24 space-y-6">
          {/* Topbalk met kruisje en AANMELDEN-badge */}
          <div className="flex items-center justify-between">
            <Link
              href="/activities"
              aria-label="Sluiten"
              className="w-10 h-10 rounded-full bg-white text-[#1A1A1A] flex items-center justify-center shadow-sm hover:bg-neutral-100 transition"
            >
              <X className="w-[18px] h-[18px]" strokeWidth={2.2} />
            </Link>

            <span className="bg-[#EB5514] text-[#1A1A1A] text-xs font-bold tracking-wider uppercase px-5 py-2.5 rounded-full">
              AANMELDEN
            </span>
          </div>

          {/* Titel en enkele beschrijvende zin */}
          <div className="pt-1">
            <h1 className="text-[32px] font-extrabold leading-[1.12] tracking-tight text-[#1A1A1A]">
              Meld je aan
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-[#575653]">
              Laat je gegevens achter om je plek voor deze workshop te reserveren.
            </p>
          </div>

          {/* Formulierkaart */}
          <form id="signup-form" action={registerUser} className="space-y-6">
            <div className="bg-white rounded-2xl px-5 py-5 space-y-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <div>
                <label
                  htmlFor="name"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-[#6E6D6A] mb-1.5"
                >
                  VOOR- EN ACHTERNAAM
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  required
                  placeholder="Sam de Vries"
                  className="w-full bg-[#F2F1EE] text-[#1A1A1A] placeholder-[#8E8C88] rounded-xl px-4 py-3 text-[15px] outline-none focus:ring-2 focus:ring-[#EB5514] transition"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-[#6E6D6A] mb-1.5"
                >
                  E-MAILADRES
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  placeholder="sam@voorbeeld.nl"
                  className="w-full bg-[#F2F1EE] text-[#1A1A1A] placeholder-[#8E8C88] rounded-xl px-4 py-3 text-[15px] outline-none focus:ring-2 focus:ring-[#EB5514] transition"
                />
              </div>
            </div>

            {/* Callout-box */}
            <div className="bg-[#F9D8C7] rounded-2xl px-5 py-4">
              <p className="font-bold text-[15px] text-[#1A1A1A]">
                Geen ervaring nodig.
              </p>
              <p className="text-[14px] text-[#3D3A38] mt-1">
                Neem je laptop mee. Wij helpen je op weg.
              </p>
            </div>
          </form>
        </div>

        {/* Vaste onderste actiebalk */}
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-50 bg-[#1F1F1F] px-5 py-4 shadow-[0_-4px_20px_rgba(0,0,0,0.18)]">
          <button
            type="submit"
            form="signup-form"
            className="w-full bg-[#EB5514] hover:bg-[#d94b0e] text-[#1A1A1A] font-bold text-[16px] py-3.5 px-5 rounded-2xl flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <span>Bevestig aanmelding</span>
            <ArrowUpRight className="w-[18px] h-[18px]" strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </div>
  );
}
