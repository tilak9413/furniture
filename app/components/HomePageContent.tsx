'use client';
import React, { useState, useEffect, Suspense, lazy } from 'react';
import axios from 'axios';
import { Container, Row, Col } from 'react-bootstrap';
import Loading from './Loading';

// Lazy Load Components
const HeroSlider = lazy(() => import('./HeroSlider'));
const ShopSection = lazy(() => import('./ShopSection'));
const WhyChooseUs = lazy(() => import('./WhyChooseUs'));

function HomePageContent() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [categories, setCategories] = useState<any[]>([]);

  // Fetch Categories for the filter section
  useEffect(() => {
    const fetchCats = async () => {
      try {
        const res = await axios.get('/api/category');
        setCategories(res.data.categories);
      } catch (e) { console.error('Error fetching categories'); }
    }
    fetchCats();
  }, []);

  return (
    <>
      <Suspense fallback={<Loading />}>
        <HeroSlider />
      </Suspense>

      <Suspense fallback={<Loading />}>
        <ShopSection />
      </Suspense>

      <Suspense fallback={<Loading />}>
        <WhyChooseUs />
      </Suspense>
    </>
  )
}

export default HomePageContent
