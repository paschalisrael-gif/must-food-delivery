'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { CartProvider } from '@/lib/context/CartContext';  // ← Hii lazima iwepo
import { useAuth } from '@/lib/hooks/useAuth';

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user } = useAuth();

  return (
    <CartProvider>  {/* ← HAPA NDIYO MAHALA SAHIHI */}
      <div className="min-h-screen bg-gray-50">
        {/* Navigation Bar */}
        <nav className="bg-white shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex">
                <Link href="/student/dashboard" className="flex items-center">
                  <span className="text-xl font-bold text-orange-600">MUST Food</span>
                </Link>
                <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                  <Link href="/student/dashboard" className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                    pathname === '/student/dashboard'
                      ? 'border-orange-600 text-gray-900'
                      : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                  }`}>Migahawa</Link>
                  <Link href="/student/cart" className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                    pathname === '/student/cart'
                      ? 'border-orange-600 text-gray-900'
                      : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                  }`}>Cart</Link>
                  <Link href="/student/orders" className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                    pathname === '/student/orders'
                      ? 'border-orange-600 text-gray-900'
                      : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                  }`}>Orders</Link>
                </div>
              </div>
              <div className="flex items-center">
                <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="flex items-center space-x-2 text-gray-700 hover:text-orange-600">
                  <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center text-white">
                    <span>{user?.email?.[0].toUpperCase() || 'M'}</span>
                  </div>
                  <span className="hidden sm:block">Mwanafunzi</span>
                </button>
              </div>
            </div>
          </div>
          {isMenuOpen && (
            <div className="sm:hidden">
              <div className="pt-2 pb-3 space-y-1">
                <Link href="/student/dashboard" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50" onClick={() => setIsMenuOpen(false)}>Migahawa</Link>
                <Link href="/student/cart" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50" onClick={() => setIsMenuOpen(false)}>Cart</Link>
                <Link href="/student/orders" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50" onClick={() => setIsMenuOpen(false)}>Orders</Link>
              </div>
            </div>
          )}
        </nav>
        <main>{children}</main>
      </div>
    </CartProvider>
  );
}