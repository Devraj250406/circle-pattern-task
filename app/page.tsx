import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center">
      <h1 className="text-2xl font-bold mb-4">Frontend Assessment</h1>
      <Link href="/assessment" className="px-4 py-2 bg-blue-600 text-white rounded">
        Go to Assessment
      </Link>
    </main>
  );
}