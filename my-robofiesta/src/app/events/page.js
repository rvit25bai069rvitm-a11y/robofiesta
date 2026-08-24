"use client";

import { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import EventCard from '@/components/EventCard';
import CategoryFilter from '@/components/CategoryFilter';
import FloatingComedyWidget from '@/components/FloatingComedyWidget';
import AutoScrollController from '@/components/cinematic/AutoScrollController';
import { events } from '@/data/events';

function EventsPageContent() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const [selectedCategory, setSelectedCategory] = useState(null);

  const filteredEvents = useMemo(() => {
    let filtered = events;
    if (selectedCategory) {
      filtered = filtered.filter(event => event.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(event => 
        event.eventName.toLowerCase().includes(query) ||
        (event.venue && event.venue.toLowerCase().includes(query))
      );
    }
    return filtered;
  }, [selectedCategory, searchQuery]);

  // Helper function to parse date strings
  const parseEventDate = (dateString) => {
    const parts = dateString.trim().split(' ');
    const month = parts[parts.length - 2];
    const year = parts[parts.length - 1];
    const day = parts[0].split('-')[0];
    return new Date(`${day} ${month} ${year}`);
  };

  // Group events by date only when a category is selected
  const eventsByDate = useMemo(() => {
    if (!selectedCategory) {
      return null;
    }
    
    const grouped = {};
    filteredEvents.forEach(event => {
      const date = event.date;
      if (!grouped[date]) {
        grouped[date] = [];
      }
      grouped[date].push(event);
    });
    return Object.keys(grouped)
      .sort((a, b) => parseEventDate(a) - parseEventDate(b))
      .reduce((acc, date) => {
        acc[date] = grouped[date];
        return acc;
      }, {});
  }, [filteredEvents, selectedCategory]);

  return (
    <div className="min-h-screen text-white relative bg-[#05060A]">
      <AutoScrollController />
      <FloatingComedyWidget />
      
      <div className="absolute inset-0 -z-10">
        <div className="stars"></div>
        <div className="twinkling"></div>
        <div className="clouds"></div>
      </div>
      
      <div className="relative z-10">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full border border-red-500/40 mb-4 shadow-[0_0_15px_rgba(239,68,68,0.2)]">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              <span className="font-orbitron text-xs font-bold text-red-400 uppercase tracking-widest">
                ALL 20+ ARENAS CONCLUDED // 100% SOLD OUT ARCHIVE
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold font-orbitron text-white drop-shadow-[0_0_20px_rgba(0,255,240,0.4)]">
              Event Archive
            </h1>
            <p className="mt-2 text-white/70 font-oxanium max-w-xl mx-auto text-sm md:text-base">
              Relive every battleground, hackathon, esports showdown, and pro-nite milestone from RoboFiesta 2025.
            </p>
          </div>
          
          <CategoryFilter onCategoryChange={setSelectedCategory} />

          {filteredEvents.length > 0 ? (
            eventsByDate ? (
              <div className="space-y-16 mt-8">
                {Object.entries(eventsByDate).map(([date, dateEvents]) => (
                  <div key={date} className="relative">
                    <div className="relative mb-8">
                      <div className="flex items-center gap-4">
                        <h2 className="text-2xl md:text-3xl font-bold text-[var(--neon)] font-orbitron tracking-wide whitespace-nowrap">
                          {date}
                        </h2>
                        <div className="flex-grow h-[2px] bg-gradient-to-r from-[var(--neon)]/50 to-transparent"></div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {dateEvents.map((event, index) => (
                        <EventCard key={`${event.eventName}-${index}`} event={event} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
                {filteredEvents.map((event, index) => (
                  <EventCard key={`${event.eventName}-${index}`} event={event} />
                ))}
              </div>
            )
          ) : (
            <div className="text-center text-white/70 mt-8">
              <p className="text-lg mb-4 font-oxanium">No events found for the selected criteria.</p>
            </div>
          )}
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default function EventsPage() {
  return (
    <Suspense fallback={<div className="text-center p-20 font-orbitron text-white">Initializing Event Archive...</div>}>
      <EventsPageContent />
    </Suspense>
  );
}