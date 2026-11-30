import Link from 'next/link';
import { redirect } from 'next/navigation';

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
    <div className="min-h-screen bg-[#1F1F1F] flex justify-center">
      <div className="w-full max-w-[430px] bg-[#F2F1EE] text-[#1A1A1A] min-h-screen px-6 py-8 flex flex-col justify-between">
        <div>
          <Link
            href="/activities"
            className="w-10 h-10 rounded-full bg-white text-[#1A1A1A] inline-flex items-center justify-center shadow-sm hover:bg-neutral-100 transition"
          >
            ←
          </Link>

          <div className="mt-6">
            <span className="inline-block bg-[#EB5514] text-[#1A1A1A] text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full">
              WORKSHOP
            </span>
            <h1 className="text-[28px] font-extrabold leading-tight mt-3">
              Meld je aan
            </h1>
            <p className="text-sm text-[#575653] mt-1">
              Bouw je eerste indie game • Woensdag 18:00 • Game Lab
            </p>
          </div>

          <form action={registerUser} className="mt-8 space-y-4">
            <div className="bg-white rounded-2xl p-5 space-y-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6E6D61.5">
                  Voor- en achternaam
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Sam de Vries"
                  className="w-full bg-[#F2F1EE] rounded-xl px-3.5 py-3 text-[15px] outline-none focus:ring-2 focus:ring-[#EB5514]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6E6D6A] mb-1.5">
                  E-mailadres
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="sam@voorbeeld.nl"
                  className="w-full bg-[#F2F1EE] rounded-xl px-3.5 py-3 text-[15px] outline-none focus:ring-2 focus:ring-[#EB5514]"
                />
              </div>
            </div>

            <div className="bg-[#F9D8C7] rounded-2xl px-4 py-3 text-xs text-[#3D3A38]">
              Deelname is <strong>gratis</strong>. Vergeet niet je eigen laptop mee te nemen.
            </div>

            <button
              type="submit"
              className="w-full bg-[#EB5514] hover:bg-[#d94b0e] text-[#1A1A1A] font-bold text-[16px] py-3.5 rounded-2xl transition mt-2"
            >
              Bevestig aanmelding
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
