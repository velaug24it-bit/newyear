import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import StarParticles from './components/StarParticles';
import Hero from './components/Hero';
import Memories from './components/Memories';
import Gratitude from './components/Gratitude';
import Reflection from './components/Reflection';
import Countdown from './components/Countdown';
import Wishes from './components/Wishes';
import PromiseCard from './components/PromiseCard';
import GreetingGenerator from './components/GreetingGenerator';
import Sunrise from './components/Sunrise';
import Celebration from './components/Celebration';
import MusicControls from './components/MusicControls';
import MobileAppNav from './components/MobileAppNav';
import Footer from './components/Footer';
import SharedCardOverlay from './components/SharedCardOverlay';
import {
  ChapterDivider,
  CursorGoldenAura,
  ScrollProgressBeam,
  ShootingStarsLayer,
} from './components/CinematicEffects';
import { audioEngine } from './utils/audioEngine';
import { parseSharedCardFromLocation } from './utils/shareCard';

export default function App() {
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.55);
  const [sharedCard, setSharedCard] = useState(() =>
    parseSharedCardFromLocation()
  );

  useEffect(() => {
    const checkViewport = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkViewport();
    window.addEventListener('resize', checkViewport, { passive: true });

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMotionChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMotionChange);

    const onHashChange = () => {
      const parsed = parseSharedCardFromLocation();
      if (parsed) {
        setSharedCard(parsed);
      }
    };
    window.addEventListener('hashchange', onHashChange);

    const unsubscribe = audioEngine.subscribe((state) => {
      setAudioEnabled(state.isPlaying);
      setIsMuted(state.isMuted);
      setVolume(state.volume);
    });

    return () => {
      window.removeEventListener('resize', checkViewport);
      mq.removeEventListener('change', onMotionChange);
      window.removeEventListener('hashchange', onHashChange);
      unsubscribe();
    };
  }, []);

  const handleDismissSharedCard = () => {
    setSharedCard(null);
    if (window.location.hash.includes('promise=') || window.location.hash.includes('greeting=')) {
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${window.location.search}`
      );
    }
  };

  const handleToggleAudio = async () => {
    return await audioEngine.toggleMusic();
  };

  const handleEnableAudio = async () => {
    if (!audioEnabled) {
      await audioEngine.startAmbientMusic();
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    audioEngine.setMuted(nextMuted);
  };

  const handleVolumeChange = (nextVolume) => {
    if (nextVolume > 0 && isMuted) {
      audioEngine.setMuted(false);
    }
    audioEngine.setVolume(nextVolume);
  };

  return (
    <div className="relative min-h-[100dvh] bg-[#05070D] text-white overflow-x-clip">
      {/* Direct Shared Card View when opened via shared Promise or Greeting link */}
      <SharedCardOverlay
        sharedCard={sharedCard}
        onDismiss={handleDismissSharedCard}
      />

      {/* Persistent Celestial Starfield, Shooting Stars & Scroll Progress */}
      <ScrollProgressBeam />
      <StarParticles isMobile={isMobile} reducedMotion={reducedMotion} />
      <ShootingStarsLayer isMobile={isMobile} reducedMotion={reducedMotion} />
      <CursorGoldenAura isMobile={isMobile} reducedMotion={reducedMotion} />

      <Navbar />

      <main className="relative z-10">
        <Hero
          isMobile={isMobile}
          reducedMotion={reducedMotion}
          onEnterNewYear={() => audioEngine.playChime()}
        />

        <ChapterDivider label="Chapter I · 2026" />
        <Memories reducedMotion={reducedMotion} />

        <ChapterDivider label="Gratitude" />
        <Gratitude reducedMotion={reducedMotion} />

        <ChapterDivider label="Reflection" />
        <Reflection />

        <ChapterDivider label="Midnight" />
        <Countdown
          audioEnabled={audioEnabled && !isMuted}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
        />

        <ChapterDivider label="Wishes" />
        <Wishes />

        <ChapterDivider label="2027 Promise" />
        <PromiseCard />

        <ChapterDivider label="Greetings" />
        <GreetingGenerator />

        <ChapterDivider label="New Sunrise" />
        <Sunrise reducedMotion={reducedMotion} />

        <ChapterDivider label="Finale" />
        <Celebration
          isMobile={isMobile}
          reducedMotion={reducedMotion}
          audioEnabled={audioEnabled && !isMuted}
          onEnableAudio={handleEnableAudio}
        />
      </main>

      <Footer />

      <MobileAppNav />

      <MusicControls
        audioEnabled={audioEnabled}
        onToggleAudio={handleToggleAudio}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        volume={volume}
        onVolumeChange={handleVolumeChange}
      />
    </div>
  );
}
