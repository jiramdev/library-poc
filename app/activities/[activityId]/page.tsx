import Link from 'next/link';
import { redirect } from 'next/navigation';

const ACTIVITY_DETAILS: Record<string, { title: string; time: string; location: string }> = {
  'morning-yoga': {
    title: 'Morning Rooftop Yoga',
    time: '09:00 AM – 10:00 AM',
    location: 'Sky Deck',
  },
  'ai-workshop': {
    title: 'Hands-on AI Prototyping Workshop',
    time: '11:30 AM – 01:00 PM',
    location: 'Studio B',
  },
  'networking-mixer': {
    title: 'Sunset Networking & Drinks',
    time: '05:30 PM – 08:00 PM',
    location: 'Main,
  },
};

export default async function ActivitySignupPage({
  params,
}: {
  params: Promise<{ activityId: string }>;
}) {
  const { activityId } = await params;
  const activity = ACTIVITY_DETAILS[activityId] || {
    title: activityId,
    time: 'TBD',
    location: 'TBD',
  };

  async function registerUser(formData: FormData) {
    'use server';
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;

    console.log(`Registered ${name} (${email}) for ${activityId}`);

    const ticketId = Math.random().toString(36).substring(2, 9).toUpperCase();
    redirect(
      `/activities/${activityId}/confirmation?name=${encodeURIComponent(name)}&ticket=${ticketId}`
    );
  }

  return (
    <main className="max-w-md mx-auto p-6 mt-10 border rounded-xl shadow-sm">
      <Link href="/activities" className="text-sm text-gray-500 hover:text-black">
        ← Back to all activities
      </Link>

      <h1 className="text-2xl font-bold mt-3 mb-1">{activity.title}</h1>     <p className="text-sm text-gray-600 mb-6">
        {activity.time} • {activity.location}
      </p>

      <form action={registerUser} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input
            type="text"
            name="name"
            required
            placeholder="Jane Doe"
            className="w-full border rounded-lg p-2.5"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            required
            placeholder="jane@example.com"
            className="w-full border rounded-lg p-2.5"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-black text-white py-2.5 rounded-lg font-medium hover:bg-gray-800"
        >
          Complete Sign-Up
        </button>
      </form>
    </main>
  );
}
