'use client';

import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { useAuth } from '@/lib/hooks/useAuth';
import Link from 'next/link';

export default function OwnerDashboard() {
  const { user } = useAuth();
  const [restaurantExists, setRestaurantExists] = useState(false);
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    totalEarnings: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;

      try {
        // Check if owner has a restaurant
        const restaurantQuery = query(
          collection(db, 'restaurants'),
          where('ownerId', '==', user.uid)
        );
        const restaurantSnapshot = await getDocs(restaurantQuery);
        const hasRestaurant = !restaurantSnapshot.empty;
        setRestaurantExists(hasRestaurant);

        if (hasRestaurant) {
          const restaurantId = restaurantSnapshot.docs[0].id;
          
          // Get orders for this restaurant
          const ordersQuery = query(
            collection(db, 'orders'),
            where('restaurantId', '==', restaurantId)
          );
          const ordersSnapshot = await getDocs(ordersQuery);
          const orders = ordersSnapshot.docs.map(doc => doc.data());
          
          // Calculate stats
          const totalOrders = orders.length;
          const pendingOrders = orders.filter(o => o.status === 'pending').length;
          const totalEarnings = orders
            .filter(o => o.status === 'delivered')
            .reduce((sum, o) => sum + o.total, 0);

          setStats({ totalOrders, pendingOrders, totalEarnings });
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  if (!restaurantExists) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Karibu Mfanyabiashara!</h1>
        <p className="text-gray-600 mb-8">Bado hujasajili restaurant yako. Anza kwa kuweka taarifa za restaurant yako.</p>
        <Link
          href="/owner/restaurant-setup"
          className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700"
        >
          Weka Restaurant Yako
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard ya Mmiliki</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-600 mb-2">Jumla ya Orders</h3>
          <p className="text-3xl font-bold text-orange-600">{stats.totalOrders}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-600 mb-2">Orders Zinazosubiri</h3>
          <p className="text-3xl font-bold text-yellow-600">{stats.pendingOrders}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-600 mb-2">Jumla ya Mapato</h3>
          <p className="text-3xl font-bold text-green-600">Tsh {stats.totalEarnings}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link href="/owner/orders" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Orders Mpya</h3>
          <p className="text-gray-600">Angalia na kusimamia orders zinazoingia</p>
        </Link>
        <Link href="/owner/menu" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Manage Menu</h3>
          <p className="text-gray-600">Ongeza, badilisha au futa vyakula kwenye menu</p>
        </Link>
      </div>
    </div>
  );
}