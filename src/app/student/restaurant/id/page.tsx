'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { db } from '@/lib/firebase';
import { doc, getDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { CartProvider, useCart } from '@/lib/context/CartContext';  // ← Import CartProvider pia

// Component ndani inayotumia useCart
function RestaurantContent() {
  const { id } = useParams();
  const { addToCart } = useCart();  // ← Sasa iko ndani ya provider
  // ... rest ya code yako ...
}

// Main page component inayotoa provider
export default function RestaurantDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();  }