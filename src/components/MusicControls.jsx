import React, { useState } from 'react';
import { Pause, Play, SlidersHorizontal, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

export default function MusicControls({
  audioEnabled,
  onToggleAudio,
  isMuted,
  onToggleMute,
  volume,
  onVolumeChange,
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] right-3 z-50 flex flex-col items-end gap-2 md:bottom-6 md:right-6">
      {expanded && (
        <div className="card-glass flex items-center gap-3 rounded-2xl px-4 py-3 text-xs text-[#F5E5BE] shadow-2xl">
          <span className="text-[11px] uppercase tracking-[0.14em] text-[#A7C7E7]">
            Volume
          </span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={isMuted ? 0 : volume}
            onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
            aria-label="Background music volume"
            className="h-1.5 w-24 cursor-pointer accent-[#D6AD60]"
          />
          <span className="w-8 text-right tabular-nums text-[#F5E5BE]/80">
            {isMuted ? '0%' : `${Math.round(volume * 100)}%`}
          </span>
        </div>
      )}

      <div className="card-glass flex items-center gap-1.5 rounded-full p-1.5 shadow-2xl">
        <button
          type="button"
          onClick={async () => {
            const playing = await onToggleAudio();
            if (playing) {
              audioEngine.playChime({ forceOnUserGesture: true });
            }
          }}
          className={`flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium tracking-wider transition-all ${
            audioEnabled
              ? 'bg-[#D6AD60] text-[#05070D] shadow-[0_0_20px_rgba(214,173,96,0.45)]'
              : 'text-[#F5E5BE] hover:bg-[#101A32]/80'
          }`}
          aria-label={audioEnabled ? 'Pause background music' : 'Play background music'}
        >
          {audioEnabled ? (
            <Pause className="h-3.5 w-3.5 fill-current" />
          ) : (
            <Play className="h-3.5 w-3.5 fill-current text-[#D6AD60]" />
          )}
          <span className="hidden sm:inline">
            {audioEnabled ? 'Pause Score' : 'Play Music'}
          </span>
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          className="flex h-8 w-8 items-center justify-center rounded-full text-[#F5E5BE] transition-colors hover:bg-[#101A32]/80 hover:text-[#D6AD60]"
          aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4 text-rose-300" />
          ) : (
            <Volume2 className="h-4 w-4 text-[#D6AD60]" />
          )}
        </button>

        <button
          type="button"
          onClick={() => audioEngine.playChime({ forceOnUserGesture: true })}
          className="flex h-8 w-8 items-center justify-center rounded-full text-[#F5E5BE]/85 transition-colors hover:bg-[#101A32]/80 hover:text-[#D6AD60]"
          aria-label="Play celebration chime"
          title="Play celebration chime"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#F5E5BE]" />
        </button>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="flex h-8 w-8 items-center justify-center rounded-full text-[#F5E5BE]/80 transition-colors hover:bg-[#101A32]/80 hover:text-[#D6AD60]"
          aria-label="Toggle volume slider"
          title="Volume"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
