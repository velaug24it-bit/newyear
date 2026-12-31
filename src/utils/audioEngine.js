/**
 * Audio engine powered by the supplied audio assets:
 * - /assets/new-year-2027/audio/as_it_was_ringtone_2.mp3 (background music)
 * - /assets/new-year-2027/audio/new-year-chime-original.wav (celebration chime)
 * Never auto-plays before explicit user interaction.
 */
const AMBIENT_SRC = '/assets/new-year-2027/audio/as_it_was_ringtone_2.mp3';
const CHIME_SRC = '/assets/new-year-2027/audio/new-year-chime-original.wav';

class MidnightAudioEngine {
  constructor() {
    this.ambientEl = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.volume = 0.55;
    this.chimeVolume = 0.75;
    this.listeners = new Set();
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    this.listeners.forEach((fn) =>
      fn({
        isPlaying: this.isPlaying,
        isMuted: this.isMuted,
        volume: this.volume,
      })
    );
  }

  ensureAmbientElement() {
    if (typeof window === 'undefined') return null;
    if (!this.ambientEl) {
      const audio = new Audio(AMBIENT_SRC);
      audio.loop = true;
      audio.preload = 'none';
      audio.volume = this.isMuted ? 0 : this.volume;
      audio.addEventListener('ended', () => {
        if (this.isPlaying) {
          audio.currentTime = 0;
          audio.play().catch(() => {});
        }
      });
      this.ambientEl = audio;
    }
    return this.ambientEl;
  }

  async startAmbientMusic() {
    const audio = this.ensureAmbientElement();
    if (!audio) return false;

    audio.muted = this.isMuted;
    audio.volume = this.isMuted ? 0 : this.volume;

    try {
      await audio.play();
      this.isPlaying = true;
      this.notify();
      return true;
    } catch {
      this.isPlaying = false;
      this.notify();
      return false;
    }
  }

  pauseAmbientMusic() {
    if (this.ambientEl) {
      this.ambientEl.pause();
    }
    this.isPlaying = false;
    this.notify();
  }

  async toggleMusic() {
    if (this.isPlaying) {
      this.pauseAmbientMusic();
      return false;
    }
    return await this.startAmbientMusic();
  }

  setMuted(muted) {
    this.isMuted = Boolean(muted);
    if (this.ambientEl) {
      this.ambientEl.muted = this.isMuted;
      this.ambientEl.volume = this.isMuted ? 0 : this.volume;
    }
    this.notify();
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, Number(val)));
    if (this.ambientEl) {
      this.ambientEl.volume = this.isMuted ? 0 : this.volume;
    }
    this.notify();
  }

  playChime({ forceOnUserGesture = false } = {}) {
    if (typeof window === 'undefined') return;
    if (this.isMuted) return;
    if (!this.isPlaying && !forceOnUserGesture) return;

    try {
      const chime = new Audio(CHIME_SRC);
      chime.volume = Math.min(1, this.volume * 0.9 + 0.15);
      chime.play().catch(() => {});
    } catch {
      // Audio playback blocked or unavailable
    }
  }

  playCelebrationBurst({ forceOnUserGesture = false } = {}) {
    if (typeof window === 'undefined') return;
    if (this.isMuted) return;
    if (!this.isPlaying && !forceOnUserGesture) return;

    this.playChime({ forceOnUserGesture });
  }
}

export const audioEngine = new MidnightAudioEngine();
