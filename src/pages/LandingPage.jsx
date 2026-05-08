import React, { useState, useEffect, useRef } from 'react';
import StreamingNavbar from '../components/layout/StreamingNavbar';
import StreamingSidebar from '../components/layout/StreamingSidebar';
import StreamingHero from '../components/sections/StreamingHero';
import PollScrollRow from '../components/ui/PollScrollRow';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const LandingPage = () => {
  const mainRef = useRef(null);

  const featuredPoll = {
    title: "Who will win the presidential election?",
    description: "The most anticipated political event of the year. Join thousands of voters in predicting the outcome of the upcoming elections.",
    heroImage: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?q=80&w=2000&auto=format&fit=crop",
    voteCount: "125.4k"
  };

  const pollCategories = [
    {
      title: "Trending Polls",
      polls: [
        { id: 1, title: "Best Movie of 2024?", creator: "CinemaLover", isTrending: true, thumbnail: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800" },
        { id: 2, title: "Next Tech Revolution?", creator: "TechGuru", isTrending: true, thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800" },
        { id: 3, title: "Favorite Programming Language?", creator: "DevDaily", isTrending: true, thumbnail: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=800" },
        { id: 4, title: "Remote vs Office?", creator: "WorkLife", isTrending: true, thumbnail: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=800" },
        { id: 5, title: "AI: Hero or Villain?", creator: "FutureMind", isTrending: true, thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800" },
        { id: 6, title: "Best Pizza Topping?", creator: "Foodie", isTrending: true, thumbnail: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800" },
      ]
    },
    {
      title: "New Polls",
      polls: [
        { id: 7, title: "iPhone 16 vs S24 Ultra?", creator: "GadgetBox", thumbnail: "https://images.unsplash.com/photo-1556656793-062ff9878273?q=80&w=800" },
        { id: 8, title: "Space X to Mars by 2030?", creator: "SpaceXFan", thumbnail: "https://images.unsplash.com/photo-1517976487492-5750f3195933?q=80&w=800" },
        { id: 9, title: "Electric Cars Future?", creator: "EcoDriver", thumbnail: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=800" },
        { id: 10, title: "Crypto: Buy or Sell?", creator: "CoinMaster", thumbnail: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?q=80&w=800" },
        { id: 11, title: "Best Coffee Chain?", creator: "CaffeineFix", thumbnail: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800" },
        { id: 12, title: "Marvel vs DC?", creator: "ComicNerd", thumbnail: "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?q=80&w=800" },
      ]
    },
    {
      title: "Popular Polls",
      polls: [
        { id: 13, title: "Messi vs Ronaldo?", creator: "SportsCenter", thumbnail: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=800" },
        { id: 14, title: "Best Vacation Spot?", creator: "TravelBee", thumbnail: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800" },
        { id: 15, title: "Night Owl vs Early Bird?", creator: "DailyLife", thumbnail: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800" },
        { id: 16, title: "Summer vs Winter?", creator: "SeasonPass", thumbnail: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=800" },
        { id: 17, title: "Android vs iOS?", creator: "PhoneArena", thumbnail: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800" },
        { id: 18, title: "Dogs vs Cats?", creator: "PetPals", thumbnail: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=800" },
      ]
    }
  ];

  useGSAP(() => {
    // Hero Animations
    gsap.to(".gsap-hero-content", {
      opacity: 1,
      visibility: "visible",
      duration: 0.1
    });

    gsap.from(".gsap-hero-content > *", {
      opacity: 0,
      y: 30,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out"
    });

    // Row Animations on Scroll
    const rows = gsap.utils.toArray(".gsap-row");
    rows.forEach((row) => {
      gsap.from(row, {
        scrollTrigger: {
          trigger: row,
          start: "top 85%",
          toggleActions: "play none none none"
        },
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power2.out"
      });
    });
  }, { scope: mainRef });

  return (
    <div className="bg-main min-vh-100 font-sans selection-bg-primary" style={{ backgroundColor: '#0B0F19', color: 'white' }} ref={mainRef}>
      <StreamingNavbar />

      <main className="pb-5">
        <div className="gsap-hero-content" style={{ opacity: 0, visibility: 'hidden' }}>
          <StreamingHero featuredPoll={featuredPoll} />
        </div>

        <div className="position-relative z-index-20" style={{ marginTop: '-100px' }}>
          {pollCategories.map((category, idx) => (
            <div key={idx} className="gsap-row">
              <PollScrollRow title={category.title} polls={category.polls} />
            </div>
          ))}
        </div>

        {/* Footer info */}
        <footer className="mt-5 px-4 px-lg-5 py-5 border-top border-secondary d-flex flex-column flex-md-row align-items-center justify-content-between gap-4 text-secondary">
          <div className="d-flex align-items-center gap-2">
            <div className="rounded d-flex align-items-center justify-content-center" style={{ width: '24px', height: '24px', backgroundColor: '#2F2FE4' }}>
              <span className="text-white fw-black small">P</span>
            </div>
            <span className="text-white fw-black fs-5">Pollify</span>
          </div>
          <p className="small m-0">© 2026 Pollify Streaming. Inspired by Netflix & MovieBox.</p>
          <div className="d-flex gap-4 small">
            <a href="#" className="text-secondary text-decoration-none hover-white">Privacy Policy</a>
            <a href="#" className="text-secondary text-decoration-none hover-white">Terms of Service</a>
            <a href="#" className="text-secondary text-decoration-none hover-white">Help Center</a>
          </div>
        </footer>
      </main>
    </div>
  );
};
;

export default LandingPage;
