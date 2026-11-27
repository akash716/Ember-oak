/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StorySection } from './components/StorySection';
import { SignatureDishes } from './components/SignatureDishes';
import { MenuSection } from './components/MenuSection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { ReservationSection } from './components/ReservationSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { AskEmberChatbot } from './components/AskEmberChatbot';
import { DishDetailModal } from './components/DishDetailModal';
import { MiddleTableDrawer } from './components/MiddleTableDrawer';
import { MenuItem } from './types/restaurant';

export default function App() {
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [savedDishes, setSavedDishes] = useState<MenuItem[]>([]);

  const handleOpenReservation = () => {
    const el = document.getElementById('reservations');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreMenu = () => {
    const el = document.getElementById('menu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleSaveDish = (dish: MenuItem) => {
    setSavedDishes((prev) => {
      const exists = prev.some((d) => d.id === dish.id);
      if (exists) {
        return prev.filter((d) => d.id !== dish.id);
      } else {
        return [...prev, dish];
      }
    });
  };

  const handleRemoveSavedDish = (dishId: string) => {
    setSavedDishes((prev) => prev.filter((d) => d.id !== dishId));
  };

  const handleClearSavedDishes = () => {
    setSavedDishes([]);
  };

  return (
    <div id="top" className="min-h-screen bg-[#171614] text-[#f2ece2] font-sans selection:bg-[#f28c5c]/30 selection:text-[#ffad82]">
      {/* Navigation */}
      <Navbar onOpenReservation={handleOpenReservation} />

      {/* Main Content Flow */}
      <main>
        {/* Hero Section */}
        <Hero
          onOpenReservation={handleOpenReservation}
          onExploreMenu={handleExploreMenu}
        />

        {/* Brand Story & 3-Beat Scrollytelling */}
        <StorySection />

        {/* Straight From the Hearth: Signature Dishes */}
        <SignatureDishes
          onSelectDish={setSelectedDish}
          onExploreFullMenu={handleExploreMenu}
        />

        {/* Seasonal Tabbed Menu */}
        <MenuSection
          onSelectDish={setSelectedDish}
          savedDishIds={savedDishes.map((d) => d.id)}
          onToggleSaveDish={handleToggleSaveDish}
        />

        {/* Gallery & Lightbox */}
        <GallerySection />

        {/* Kind Words / Guest Testimonials */}
        <ReviewsSection />

        {/* Reservation Suite */}
        <ReservationSection />

        {/* Location, Hours & Map Canvas */}
        <LocationSection />
      </main>

      {/* Footer */}
      <Footer onOpenReservation={handleOpenReservation} />

      {/* Interactive Concierge Chatbot */}
      <AskEmberChatbot />

      {/* Middle Table Shared Feast Drawer */}
      <MiddleTableDrawer
        savedDishes={savedDishes}
        onRemoveDish={handleRemoveSavedDish}
        onClear={handleClearSavedDishes}
        onGoToReservation={handleOpenReservation}
      />

      {/* Detailed Dish Modal (Pairing & Allergens) */}
      <DishDetailModal
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
        isSaved={selectedDish ? savedDishes.some((d) => d.id === selectedDish.id) : false}
        onToggleSave={handleToggleSaveDish}
      />
    </div>
  );
}
