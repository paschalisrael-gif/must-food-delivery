'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/login');
    }, 2000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen bg-orange-600 flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold text-white mb-4">MUST Food</h1>
      <p className="text-xl text-white mb-8">Chakula karibu na chuocha</p>
      <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}