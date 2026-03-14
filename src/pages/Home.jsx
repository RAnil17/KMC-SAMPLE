import React, { Suspense, lazy } from 'react';
import HeroSection from '../components/HeroSection';
import Navbar from '../components/Navbar';

// Lazy load components below the fold
const ShopByCategory = lazy(() => import('../components/ShopByCategory'));
const VideoReels = lazy(() => import('../components/VideoReels'));
const JewelryGallery = lazy(() => import('../components/JewelryGallery'));
const SignatureShowcase = lazy(() => import('../components/SignatureShowcase'));
const WeddingExperience = lazy(() => import('../components/WeddingExperience'));
const StorySection = lazy(() => import('../components/StorySection'));
const TrustSection = lazy(() => import('../components/TrustSection'));
const CustomerReviews = lazy(() => import('../components/CustomerReviews'));
const NewsletterSection = lazy(() => import('../components/NewsletterSection'));

// Simple Luxury Loader
const SectionLoader = () => (
  <div style={{ padding: '4rem 0', textAlign: 'center', opacity: 0.5 }}>
    <div style={{ 
      width: '30px', height: '30px', border: '2px solid var(--color-royal-gold)', 
      borderTopColor: 'transparent', borderRadius: '50%', margin: '0 auto',
      animation: 'spin 1s linear infinite'
    }} />
    <style>{`
      @keyframes spin { to { transform: rotate(360deg); } }
    `}</style>
  </div>
);

const Home = () => {
  return (
    <div className="home-page" style={{ overflow: 'hidden' }}>
      <Navbar />
      <HeroSection />
      
      <Suspense fallback={<SectionLoader />}>
        <ShopByCategory />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <JewelryGallery />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <VideoReels />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <SignatureShowcase />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <WeddingExperience />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <StorySection />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <TrustSection />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <CustomerReviews />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <NewsletterSection />
      </Suspense>
    </div>
  );
};

export default Home;
