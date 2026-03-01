'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { auth, db } from '@/lib/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'student' | 'owner'>('student');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Save additional user data to Firestore
      await setDoc(doc(db, 'users', user.uid), {
        name,
        email,
        phone,
        role,
        createdAt: new Date().toISOString(),
      });

      // Redirect based on role
      if (role === 'student') {
        router.push('/student/dashboard');
      } else {
        router.push('/owner/dashboard');
      }
    } catch (err: any) {
      console.error('Registration error:', err);
      
      // Handle specific Firebase errors
      if (err.code === 'auth/email-already-in-use') {
        setError('Barua pepe hii tayari imesajiliwa');
      } else if (err.code === 'auth/weak-password') {
        setError('Neno la siri ni fupi sana. Tumia angalau herufi 6');
      } else if (err.code === 'auth/invalid-email') {
        setError('Barua pepe si sahihi');
      } else {
        setError('Kuna tatizo. Tafadhali jaribu tena');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* LEFT SIDE - Picha yako ya Sweet Touch */}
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

      {/* RIGHT SIDE - Registration Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-gray-800 mb-2">Jisajili</h2>
            <p className="text-gray-600">Unda akaunti yako mpya</p>
          </div>

          {/* Error message */}
          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}

          {/* Role Selection */}
          <div className="flex gap-4 mb-6">
            <button
              type="button"
              onClick={() => setRole('student')}
              className={`flex-1 py-3 rounded-lg border-2 transition ${
                role === 'student' 
                  ? 'border-orange-600 bg-orange-50 text-orange-600' 
                  : 'border-gray-300 text-gray-600 hover:border-gray-400'
              }`}
            >
              Mwanafunzi
            </button>
            <button
              type="button"
              onClick={() => setRole('owner')}
              className={`flex-1 py-3 rounded-lg border-2 transition ${
                role === 'owner' 
                  ? 'border-orange-600 bg-orange-50 text-orange-600' 
                  : 'border-gray-300 text-gray-600 hover:border-gray-400'
              }`}
            >
              Mmiliki wa Mgahawa
            </button>
          </div>

          {/* Registration Form */}
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Jina kamili
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                placeholder={role === 'student' ? 'John Mushi' : 'Juma Salum'}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Barua pepe
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                placeholder={role === 'student' ? 'john@must.ac.tz' : 'juma@restaurant.co.tz'}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Namba ya simu
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                placeholder="0712 345 678"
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
                minLength={6}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700 transition duration-300 font-medium text-lg disabled:bg-orange-400"
            >
              {loading ? 'Inajisajili...' : 'Jisajili'}
            </button>
          </form>

          {/* Login Link */}
          <p className="mt-8 text-center text-gray-600">
            Una akaunti tayari?{' '}
            <Link href="/login" className="text-orange-600 hover:text-orange-700 font-medium">
              Ingia hapa
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}