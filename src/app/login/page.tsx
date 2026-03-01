'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { auth } from '@/lib/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Login with Firebase
      await signInWithEmailAndPassword(auth, email, password);
      
      // Redirect to student dashboard (tutaboresha baadaye kuangalia role)
      router.push('/student/dashboard');
    } catch (err: any) {
      setError('Email au password si sahihi');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* LEFT SIDE - Picha yako */}
      <div className="hidden lg:block lg:w-1/2 relative bg-black">
        <Image
          src="/images/food%20restaurant%20design.jpg"
          alt="Sweet Touch Restaurant"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <h1 className="text-5xl font-bold mb-2">SWEET TOUCH</h1>
          <p className="text-2xl mb-4 text-orange-300">RESTAURANT</p>
          <div className="border-t border-white/30 pt-3">
            <p className="text-lg font-bold text-orange-300">ORDER NOW</p>
            <p className="text-xl font-bold">📞 0913 496 8435  or  0703 884 0453</p>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gradient-to-br from-orange-50 to-white">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-gray-800 mb-2">Karibu Tena!</h2>
            <p className="text-gray-600">Ingia kuagiza chakula kitamu</p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Barua pepe
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                placeholder="mwanafunzi@must.ac.tz"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Neno la siri
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700 transition font-medium text-lg disabled:bg-orange-400"
            >
              {loading ? 'Inaingia...' : 'Ingia'}
            </button>
          </form>

          <p className="mt-8 text-center text-gray-600">
            Huna akaunti?{' '}
            <Link href="/register" className="text-orange-600 hover:text-orange-700 font-medium">
              Jisajili hapa
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}