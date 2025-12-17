export default function Home() {
  return (
    <main className="min-h-screen p-6">
      <h1 className="text-2xl font-bold">Full Stack Final Project</h1>
      <p className="mt-2 text-gray-600">
        Simple CRUD application built with Next.js and Supabase.
      </p>
    </main>
  );
}

console.log(process.env.NEXT_PUBLIC_SUPABASE_URL)
