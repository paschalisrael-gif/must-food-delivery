'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { db } from '@/lib/firebase';
import { collection, addDoc } from 'firebase/firestore';
import { useAuth } from '@/lib/hooks/useAuth';

export default function RestaurantSetup() {
  const router = useRouter();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    cuisine: '',
    address: '',
    phone: '',
    deliveryTime: '30-45 min',
    minOrder: 5000,
    image: '',
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        // Kwa sasa tunaweka image kama base64, baadaye tutapakia kwenye Firebase Storage
        setFormData({ ...formData, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      alert('Tafadhali ingia kwanza');
      return;
    }

    // Validation
    if (!formData.name || !formData.cuisine || !formData.address || !formData.phone) {
      alert('Tafadhali jaza sehemu zote');
      return;
    }

    if (formData.minOrder < 0) {
      alert('Kiwango cha chini kinaweza kuwa sifuri au zaidi');
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, 'restaurants'), {
        ...formData,
        ownerId: user.uid,
        rating: 0,
        createdAt: new Date().toISOString(),
      });
      router.push('/owner/dashboard');
    } catch (error) {
      console.error('Error creating restaurant:', error);
      alert('Kuna tatizo. Tafadhali jaribu tena.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Weka Restaurant Yako</h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 space-y-6">
        {/* Jina la Restaurant */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Jina la Restaurant <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
            placeholder="Mf. Sweet Touch Restaurant"
            required
          />
        </div>

        {/* Aina ya Vyakula */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Aina ya Vyakula (cuisine) <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.cuisine}
            onChange={(e) => setFormData({ ...formData, cuisine: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
            placeholder="Mf. Nyama choma, Wali, Chips"
            required
          />
        </div>

        {/* Anwani */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Anwani <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
            placeholder="Mf. Karibu na chuocha MUST"
            required
          />
        </div>

        {/* Namba ya Simu */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Namba ya Simu <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
            placeholder="Mf. 0712 345 678"
            required
          />
        </div>

        {/* Muda wa Utoaji */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Muda wa Utoaji (default: 30-45 min)
          </label>
          <input
            type="text"
            value={formData.deliveryTime}
            onChange={(e) => setFormData({ ...formData, deliveryTime: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
            placeholder="Mf. 30-45 min"
          />
        </div>

        {/* Kiwango cha Chini cha Order */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Kiwango cha Chini cha Order (Tsh) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            placeholder='number'
            value={formData.minOrder}
            onChange={(e) => setFormData({ 
              ...formData, 
              minOrder: parseInt(e.target.value) || 0 
            })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
            min="0"
            step="100"
            required
          />
        </div>

        {/* Picha ya Restaurant */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Picha ya Restaurant
          </label>
          <input
            type="file"
            placeholder='file'
            accept="image/*"
            onChange={handleImageChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
          />
          {imagePreview && (
            <div className="mt-4 relative h-48 w-full">
              <Image
                src={imagePreview}
                alt="Preview"
                fill
                className="object-cover rounded-lg"
              />
            </div>
          )}
          <p className="text-xs text-gray-500 mt-1">
            Au ingiza URL ya picha (badala ya kupakia)
          </p>
          <input
            type="url"
            value={formData.image}
            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 mt-2"
            placeholder="https://example.com/image.jpg"
          />
        </div>

        {/* Vifungo */}
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 transition"
          >
            Ghairi
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700 disabled:bg-orange-400 transition"
          >
            {loading ? 'Inahifadhi...' : 'Hifadhi Restaurant'}
          </button>
        </div>
      </form>
    </div>
  );
}