'use client';

import { useState } from 'react';
import Link from 'next/link';

type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  restaurantId: string;
  restaurantName: string;
};

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]); // Tutaboresha baadaye na context

  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Cart Yako</h1>
        <p className="text-gray-600 mb-8">Cart yako iko tupu</p>
        <Link
          href="/student/dashboard"
          className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700"
        >
          Enda kununua
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Cart Yako</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          {cartItems.map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow-md p-4 mb-4 flex justify-between items-center">
              <div>
                <h3 className="font-semibold text-gray-900">{item.name}</h3>
                <p className="text-sm text-gray-600">{item.restaurantName}</p>
                <p className="text-orange-600 font-bold mt-2">Tsh {item.price} x {item.quantity}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-900">Tsh {item.price * item.quantity}</p>
                <button className="text-red-600 text-sm hover:underline mt-2">
                  Ondoa
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Muhtasari</h2>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span>Jumla</span>
                <span className="font-bold">Tsh {total}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Utoaji</span>
                <span>Utahesabiwa baadaye</span>
              </div>
            </div>
            <button className="w-full bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700 font-medium">
              Enda kwenye malipo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}