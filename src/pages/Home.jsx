import React from 'react';
import HeroSection from '../components/HeroSection';
import ShopByCategory from '../components/ShopByCategory';
import VideoReels from '../components/VideoReels';
import JewelryGallery from '../components/JewelryGallery';
import SignatureShowcase from '../components/SignatureShowcase';
import WeddingExperience from '../components/WeddingExperience';
import StorySection from '../components/StorySection';
import TrustSection from '../components/TrustSection';
import CustomerReviews from '../components/CustomerReviews';
import NewsletterSection from '../components/NewsletterSection';

const Home = () => {
  return (
    <div className="home-page" style={{ overflow: 'hidden' }}>
      <HeroSection />
      
      {/* Category Discovery */}
      <ShopByCategory />
      
      {/* High-End Visual Gallery */}
      <JewelryGallery />
      
      {/* Cinematic Perspective */}
      <VideoReels />
      
      {/* Product Showcase */}
      <SignatureShowcase />
      
      {/* Storytelling & Experiences */}
      <WeddingExperience />
      <StorySection />
      
      {/* Brand Trust & Community */}
      <TrustSection />
      <CustomerReviews />
      
      <NewsletterSection />
    </div>
  );
};

export default Home;
